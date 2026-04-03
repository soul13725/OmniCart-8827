from decimal import Decimal

from django.conf import settings
from django.db import models

from common.models import TimeStampedModel
from products.models import Product


class Cart(TimeStampedModel):
    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="cart")

    class Meta:
        ordering = ["-updated_at"]

    def __str__(self):
        return f"{self.user.email} cart"

    @property
    def subtotal(self):
        total = Decimal("0.00")
        for item in self.items.select_related("product"):
            total += item.line_total
        return total

    @property
    def total_items(self):
        return sum(item.quantity for item in self.items.all())


class CartItem(TimeStampedModel):
    cart = models.ForeignKey(Cart, on_delete=models.CASCADE, related_name="items")
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name="cart_items")
    quantity = models.PositiveIntegerField(default=1)

    class Meta:
        unique_together = ("cart", "product")
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.product.name} x {self.quantity}"

    @property
    def unit_price(self):
        return self.product.final_price

    @property
    def line_total(self):
        return self.quantity * self.unit_price
