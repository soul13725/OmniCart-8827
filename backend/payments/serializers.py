from django.utils import timezone
from rest_framework import serializers

from orders.models import Order

from .models import Payment


class PaymentSerializer(serializers.ModelSerializer):
    order_number = serializers.CharField(source="order.order_number", read_only=True)

    class Meta:
        model = Payment
        fields = [
            "id",
            "order",
            "order_number",
            "method",
            "status",
            "amount",
            "currency",
            "transaction_id",
            "provider_reference",
            "paid_at",
            "raw_response",
            "created_at",
        ]
        read_only_fields = ["id", "created_at", "paid_at"]


class PaymentStatusUpdateSerializer(serializers.Serializer):
    status = serializers.ChoiceField(choices=Payment.Status.choices)
    transaction_id = serializers.CharField(required=False, allow_blank=True)
    provider_reference = serializers.CharField(required=False, allow_blank=True)
    raw_response = serializers.JSONField(required=False)

    def save(self, **kwargs):
        payment = self.context["payment"]
        payment.status = self.validated_data["status"]
        payment.transaction_id = self.validated_data.get("transaction_id", payment.transaction_id)
        payment.provider_reference = self.validated_data.get("provider_reference", payment.provider_reference)
        payment.raw_response = self.validated_data.get("raw_response", payment.raw_response)
        if payment.status == Payment.Status.COMPLETED:
            payment.paid_at = timezone.now()
            payment.order.payment_status = Order.PaymentStatus.PAID
            payment.order.status = Order.Status.PAID
            payment.order.save(update_fields=["payment_status", "status", "updated_at"])
        payment.save()
        return payment
