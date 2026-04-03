import pytest

from products.models import Product

pytestmark = pytest.mark.django_db


def test_register_user(api_client):
    response = api_client.post(
        "/api/v1/auth/register/",
        {
            "email": "newuser@smartmart.local",
            "first_name": "New",
            "last_name": "User",
            "phone_number": "9999999999",
            "password": "StrongPass123",
        },
        format="json",
    )

    assert response.status_code == 201
    assert response.data["email"] == "newuser@smartmart.local"


def test_login_user(api_client, user):
    response = api_client.post(
        "/api/v1/auth/login/",
        {"email": user.email, "password": "StrongPass123"},
        format="json",
    )

    assert response.status_code == 200
    assert "access" in response.data
    assert response.data["user"]["email"] == user.email


def test_product_list_search(api_client, product):
    Product.objects.create(
        category=product.category,
        name="Salted Chips",
        slug="salted-chips",
        description="Crunchy snack pack",
        brand="Snacky",
        price="30.00",
        quantity_in_stock=20,
        sku="SKU-002",
        unit="packet",
    )

    response = api_client.get("/api/v1/products/items/?search=dal")

    assert response.status_code == 200
    assert response.data["count"] == 1
    assert response.data["results"][0]["slug"] == "organic-toor-dal"
