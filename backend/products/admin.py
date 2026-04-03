from django.contrib import admin

from .models import Category, Product, ProductImage, Review


class ProductImageInline(admin.TabularInline):
    model = ProductImage
    extra = 1


class ReviewInline(admin.TabularInline):
    model = Review
    extra = 0
    readonly_fields = ["user", "rating", "title", "comment", "is_verified_purchase"]
    can_delete = False


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ["name", "slug", "is_active", "display_order"]
    prepopulated_fields = {"slug": ("name",)}
    search_fields = ["name", "description"]


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = [
        "name",
        "category",
        "brand",
        "price",
        "discounted_price",
        "quantity_in_stock",
        "featured",
        "best_seller",
        "is_active",
    ]
    list_filter = ["category", "featured", "best_seller", "is_active"]
    search_fields = ["name", "brand", "sku"]
    prepopulated_fields = {"slug": ("name",)}
    inlines = [ProductImageInline, ReviewInline]


@admin.register(Review)
class ReviewAdmin(admin.ModelAdmin):
    list_display = ["product", "user", "rating", "is_verified_purchase", "created_at"]
    search_fields = ["product__name", "user__email", "title"]
