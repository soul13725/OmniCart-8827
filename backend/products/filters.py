import django_filters

from .models import Product


class ProductFilter(django_filters.FilterSet):
    category = django_filters.CharFilter(field_name="category__slug", lookup_expr="iexact")
    min_price = django_filters.NumberFilter(field_name="price", lookup_expr="gte")
    max_price = django_filters.NumberFilter(field_name="price", lookup_expr="lte")
    brand = django_filters.CharFilter(field_name="brand", lookup_expr="icontains")
    featured = django_filters.BooleanFilter(field_name="featured")
    best_seller = django_filters.BooleanFilter(field_name="best_seller")
    in_stock = django_filters.BooleanFilter(method="filter_in_stock")

    class Meta:
        model = Product
        fields = ["category", "brand", "featured", "best_seller", "in_stock"]

    def filter_in_stock(self, queryset, name, value):
        if value:
            return queryset.filter(quantity_in_stock__gt=0)
        return queryset
