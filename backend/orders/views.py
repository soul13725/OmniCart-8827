from rest_framework import permissions, status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from .models import Order
from .serializers import OrderCreateSerializer, OrderSerializer


class OrderViewSet(viewsets.ModelViewSet):
    queryset = Order.objects.prefetch_related("items").all()
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = OrderSerializer
    search_fields = ["order_number", "status", "payment_status"]
    ordering_fields = ["placed_at", "total", "status"]

    def get_queryset(self):
        queryset = self.queryset
        if not self.request.user.is_staff:
            queryset = queryset.filter(user=self.request.user)
        return queryset

    def get_serializer_class(self):
        if self.action == "create":
            return OrderCreateSerializer
        return OrderSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        order = serializer.save()
        return Response(OrderSerializer(order).data, status=status.HTTP_201_CREATED)

    @action(detail=True, methods=["post"], permission_classes=[permissions.IsAdminUser])
    def mark_delivered(self, request, pk=None):
        order = self.get_object()
        order.status = Order.Status.DELIVERED
        order.save(update_fields=["status", "updated_at"])
        return Response(OrderSerializer(order).data)
