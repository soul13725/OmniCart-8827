from rest_framework.routers import DefaultRouter

from .views import (
    AdminUserViewSet,
    AuthViewSet,
)

router = DefaultRouter()
router.register("", AuthViewSet, basename="auth")
router.register("users", AdminUserViewSet, basename="admin-users")

urlpatterns = router.urls
