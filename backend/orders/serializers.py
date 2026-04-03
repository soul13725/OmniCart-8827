from decimal import Decimal

from django.db import transaction
from django.utils import timezone
from rest_framework import serializers

from cart.models import Cart
from payments.models import Payment

from .models import Order, OrderItem


class OrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = ["id", "product", "product_name", "sku", "quantity", "unit_price", "total_price"]


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)

    class Meta:
        model = Order
        fields = [
            "id",
            "order_number",
            "status",
            "payment_status",
            "subtotal",
            "tax",
            "shipping_fee",
            "total",
            "shipping_address",
            "billing_address",
            "notes",
            "placed_at",
            "items",
        ]


class OrderCreateSerializer(serializers.Serializer):
    shipping_address = serializers.DictField()
    billing_address = serializers.DictField(required=False)
    notes = serializers.CharField(required=False, allow_blank=True)
    payment_method = serializers.ChoiceField(choices=Payment.Method.choices)

    def create(self, validated_data):
        user = self.context["request"].user
        cart = Cart.objects.prefetch_related("items__product").filter(user=user).first()
        if not cart or not cart.items.exists():
            raise serializers.ValidationError({"cart": "Your cart is empty."})

        billing_address = validated_data.get("billing_address") or validated_data["shipping_address"]
        subtotal = sum((item.line_total for item in cart.items.all()), Decimal("0.00"))
        tax = (Decimal("0.05") * subtotal).quantize(Decimal("0.01"))
        shipping_fee = Decimal("0.00") if subtotal >= Decimal("500.00") else Decimal("49.00")
        total = subtotal + tax + shipping_fee
        order_number = timezone.now().strftime("SM%Y%m%d%H%M%S")

        with transaction.atomic():
            order = Order.objects.create(
                user=user,
                order_number=order_number,
                subtotal=subtotal,
                tax=tax,
                shipping_fee=shipping_fee,
                total=total,
                shipping_address=validated_data["shipping_address"],
                billing_address=billing_address,
                notes=validated_data.get("notes", ""),
                payment_status=Order.PaymentStatus.PENDING,
            )
            for item in cart.items.select_related("product"):
                product = item.product
                if item.quantity > product.quantity_in_stock:
                    raise serializers.ValidationError(
                        {"stock": f"Insufficient stock for {product.name}. Only {product.quantity_in_stock} left."}
                    )
                OrderItem.objects.create(
                    order=order,
                    product=product,
                    product_name=product.name,
                    sku=product.sku,
                    quantity=item.quantity,
                    unit_price=product.final_price,
                    total_price=item.line_total,
                )
                product.quantity_in_stock -= item.quantity
                product.save(update_fields=["quantity_in_stock", "updated_at"])
            Payment.objects.create(
                order=order,
                user=user,
                amount=total,
                method=validated_data["payment_method"],
                status=Payment.Status.PENDING,
            )
            cart.items.all().delete()
        return order
