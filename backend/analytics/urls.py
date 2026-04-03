from django.urls import path

from .views import DashboardSummaryAPIView

urlpatterns = [
    path("dashboard/", DashboardSummaryAPIView.as_view(), name="dashboard-summary"),
]
