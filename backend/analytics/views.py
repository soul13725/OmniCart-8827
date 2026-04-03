from django.db.models import Count, Sum
from rest_framework import permissions
from rest_framework.response import Response
from rest_framework.views import APIView

from accounts.models import User
from orders.models import Order
from products.models import Category, Product


class DashboardSummaryAPIView(APIView):
    permission_classes = [permissions.IsAdminUser]

    def get(self, request):
        delivered_orders = Order.objects.filter(status=Order.Status.DELIVERED)
        category_counts = Category.objects.annotate(product_count=Count("products")).values("name", "product_count")
        top_products = Product.objects.order_by("-best_seller", "-rating").values("name", "quantity_in_stock", "rating")[:5]
        data = {
            "users_count": User.objects.count(),
            "products_count": Product.objects.count(),
            "orders_count": Order.objects.count(),
            "revenue_total": delivered_orders.aggregate(total=Sum("total"))["total"] or 0,
            "category_counts": list(category_counts),
            "top_products": list(top_products),
        }
        return Response(data)
