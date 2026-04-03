from rest_framework import serializers

from .models import Category, Product, ProductImage, Review


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ["id", "name", "slug", "description", "image", "is_active", "display_order"]
        extra_kwargs = {"slug": {"required": False}}


class ProductImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductImage
        fields = ["id", "image", "alt_text", "sort_order"]


class ReviewSerializer(serializers.ModelSerializer):
    user_name = serializers.CharField(source="user.full_name", read_only=True)
    user_email = serializers.CharField(source="user.email", read_only=True)

    class Meta:
        model = Review
        fields = [
            "id",
            "product",
            "user",
            "user_name",
            "user_email",
            "rating",
            "title",
            "comment",
            "is_verified_purchase",
            "created_at",
        ]
        read_only_fields = ["id", "user", "user_name", "user_email", "is_verified_purchase", "created_at"]


class ProductSerializer(serializers.ModelSerializer):
    category = CategorySerializer(read_only=True)
    category_id = serializers.PrimaryKeyRelatedField(
        source="category", queryset=Category.objects.filter(is_active=True), write_only=True
    )
    gallery_images = ProductImageSerializer(many=True, read_only=True)
    reviews = ReviewSerializer(many=True, read_only=True)
    final_price = serializers.DecimalField(max_digits=10, decimal_places=2, read_only=True)
    gallery_uploads = serializers.ListField(
        child=serializers.ImageField(), write_only=True, required=False, allow_empty=True
    )

    class Meta:
        model = Product
        fields = [
            "id",
            "name",
            "slug",
            "description",
            "category",
            "category_id",
            "brand",
            "price",
            "discounted_price",
            "quantity_in_stock",
            "sku",
            "unit",
            "expiry_date",
            "product_image",
            "gallery_images",
            "gallery_uploads",
            "rating",
            "featured",
            "best_seller",
            "is_active",
            "final_price",
            "reviews",
            "created_at",
        ]
        read_only_fields = ["id", "rating", "final_price", "reviews", "created_at"]
        extra_kwargs = {"slug": {"required": False}}

    def create(self, validated_data):
        gallery_uploads = validated_data.pop("gallery_uploads", [])
        product = super().create(validated_data)
        for index, image in enumerate(gallery_uploads):
            ProductImage.objects.create(product=product, image=image, sort_order=index)
        return product

    def update(self, instance, validated_data):
        gallery_uploads = validated_data.pop("gallery_uploads", None)
        product = super().update(instance, validated_data)
        if gallery_uploads is not None:
            product.gallery_images.all().delete()
            for index, image in enumerate(gallery_uploads):
                ProductImage.objects.create(product=product, image=image, sort_order=index)
        return product


class ProductSummarySerializer(serializers.ModelSerializer):
    final_price = serializers.DecimalField(max_digits=10, decimal_places=2, read_only=True)
    category = serializers.CharField(source="category.name", read_only=True)

    class Meta:
        model = Product
        fields = [
            "id",
            "name",
            "slug",
            "category",
            "brand",
            "price",
            "discounted_price",
            "final_price",
            "quantity_in_stock",
            "product_image",
            "rating",
            "featured",
            "best_seller",
        ]
