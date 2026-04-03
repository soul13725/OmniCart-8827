import pytest

from cart.models import CartItem
from orders.models import Order

pytestmark = pytest.mark.django_db


def test_add_to_cart(auth_client, cart, product):
    response = auth_client.post(
        "/api/v1/cart/",
        {"product_id": product.id, "quantity": 2},
        format="json",
    )

    assert response.status_code == 201
    assert response.data["total_items"] == 2
    assert CartItem.objects.filter(cart=cart, product=product).exists()


def test_checkout_creates_order(auth_client, cart, product):
    CartItem.objects.create(cart=cart, product=product, quantity=2)

    response = auth_client.post(
        "/api/v1/orders/",
        {
            "shipping_address": {
                "full_name": "Demo Customer",
                "phone_number": "9999999999",
                "address_line_1": "221B Baker Street",
                "address_line_2": "Near Market",
                "city": "Bengaluru",
                "state": "Karnataka",
                "postal_code": "560001",
                "country": "India",
            },
            "billing_address": {
                "full_name": "Demo Customer",
                "phone_number": "9999999999",
                "address_line_1": "221B Baker Street",
                "address_line_2": "Near Market",
                "city": "Bengaluru",
                "state": "Karnataka",
                "postal_code": "560001",
                "country": "India",
            },
            "payment_method": "cash_on_delivery",
            "notes": "Deliver quickly",
        },
        format="json",
    )

    assert response.status_code == 201
    assert Order.objects.count() == 1
    assert response.data["items"][0]["product_name"] == product.name
