from django.core.management.base import BaseCommand

from accounts.models import User
from products.models import Category

SMARTMART_CATEGORIES = [
    "Cold Drinks",
    "Chips & Snacks",
    "Groceries",
    "Fruits",
    "Vegetables",
    "Dairy Products",
    "Medicines",
    "Beauty Products",
    "Household Products",
    "Bakery",
]


class Command(BaseCommand):
    help = "Bootstraps SmartMart categories and a demo admin account."

    def handle(self, *args, **options):
        for index, category_name in enumerate(SMARTMART_CATEGORIES):
            Category.objects.get_or_create(
                name=category_name,
                defaults={
                    "description": f"SmartMart {category_name.lower()} aisle",
                    "display_order": index,
                },
            )

        if not User.objects.filter(email="admin@smartmart.local").exists():
            User.objects.create_superuser(
                email="admin@smartmart.local",
                password="Admin@12345",
                first_name="SmartMart",
                last_name="Admin",
            )
            self.stdout.write(self.style.SUCCESS("Created demo admin: admin@smartmart.local / Admin@12345"))
        else:
            self.stdout.write(self.style.SUCCESS("Demo admin already exists."))
