import pytest
from rest_framework.test import APIClient

from accounts.models import User
from cart.models import Cart
from products.models import Category, Product


@pytest.fixture
def api_client():
    return APIClient()


@pytest.fixture
def user(db):
    return User.objects.create_user(
        email="customer@smartmart.local",
        password="StrongPass123",
        first_name="Demo",
        last_name="Customer",
    )


@pytest.fixture
def admin_user(db):
    return User.objects.create_superuser(
        email="admin-test@smartmart.local",
        password="StrongPass123",
        first_name="Admin",
        last_name="User",
    )


@pytest.fixture
def auth_client(user):
    client = APIClient()
    client.force_authenticate(user=user)
    return client


@pytest.fixture
def admin_client(admin_user):
    client = APIClient()
    client.force_authenticate(user=admin_user)
    return client


@pytest.fixture
def category(db):
    return Category.objects.create(name="Groceries", slug="groceries", description="Daily groceries")


@pytest.fixture
def product(category):
    return Product.objects.create(
        category=category,
        name="Organic Toor Dal",
        slug="organic-toor-dal",
        description="Protein rich pantry staple",
        brand="Farm Basket",
        price="120.00",
        discounted_price="105.00",
        quantity_in_stock=25,
        sku="SKU-001",
        unit="packet",
        featured=True,
    )


@pytest.fixture
def cart(user):
    return Cart.objects.create(user=user)
