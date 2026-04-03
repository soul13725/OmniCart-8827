from django.db.models import Avg
from rest_framework import permissions, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from common.permissions import IsAdminOrReadOnly
from orders.models import OrderItem

from .filters import ProductFilter
from .models import Category, Product, Review
from .serializers import CategorySerializer, ProductSerializer, ProductSummarySerializer, ReviewSerializer


class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    lookup_field = "slug"
    permission_classes = [IsAdminOrReadOnly]
    search_fields = ["name", "description"]
    ordering_fields = ["display_order", "name", "created_at"]

    def get_queryset(self):
        queryset = Category.objects.all()
        if not self.request.user.is_staff:
            queryset = queryset.filter(is_active=True)
        return queryset


class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.select_related("category").prefetch_related("gallery_images", "reviews__user")
    serializer_class = ProductSerializer
    lookup_field = "slug"
    permission_classes = [IsAdminOrReadOnly]
    filterset_class = ProductFilter
    search_fields = ["name", "description", "brand", "sku"]
    ordering_fields = ["created_at", "price", "rating", "quantity_in_stock"]

    def get_queryset(self):
        queryset = self.queryset
        if not self.request.user.is_staff:
            queryset = queryset.filter(is_active=True)
        return queryset

    def list(self, request, *args, **kwargs):
        queryset = self.filter_queryset(self.get_queryset())
        page = self.paginate_queryset(queryset)
        serializer = ProductSummarySerializer(page or queryset, many=True, context={"request": request})
        if page is not None:
            return self.get_paginated_response(serializer.data)
        return Response(serializer.data)

    @action(detail=False, methods=["get"], permission_classes=[permissions.AllowAny])
    def search(self, request):
        return self.list(request)

    @action(detail=False, methods=["get"], permission_classes=[permissions.AllowAny])
    def featured(self, request):
        products = self.get_queryset().filter(featured=True)[:12]
        serializer = ProductSummarySerializer(products, many=True, context={"request": request})
        return Response(serializer.data)

    @action(detail=False, methods=["get"], permission_classes=[permissions.AllowAny])
    def trending(self, request):
        products = self.get_queryset().order_by("-best_seller", "-rating", "-created_at")[:12]
        serializer = ProductSummarySerializer(products, many=True, context={"request": request})
        return Response(serializer.data)

    @action(detail=False, methods=["get"], permission_classes=[permissions.AllowAny])
    def recommendations(self, request):
        products = self.get_queryset().order_by("-rating", "-featured")[:12]
        serializer = ProductSummarySerializer(products, many=True, context={"request": request})
        return Response(serializer.data)


class ReviewViewSet(viewsets.ModelViewSet):
    serializer_class = ReviewSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    queryset = Review.objects.select_related("user", "product")
    ordering_fields = ["created_at", "rating"]

    def get_queryset(self):
        queryset = self.queryset
        product_slug = self.request.query_params.get("product")
        if product_slug:
            queryset = queryset.filter(product__slug=product_slug)
        return queryset

    def perform_create(self, serializer):
        is_verified_purchase = OrderItem.objects.filter(
            order__user=self.request.user,
            order__status__in=["paid", "shipped", "delivered"],
            product=serializer.validated_data["product"],
        ).exists()
        review = serializer.save(user=self.request.user, is_verified_purchase=is_verified_purchase)
        rating = review.product.reviews.aggregate(avg=Avg("rating"))["avg"] or 0
        review.product.rating = round(rating, 2)
        review.product.save(update_fields=["rating", "updated_at"])
