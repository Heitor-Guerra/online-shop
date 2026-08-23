from django.urls import path

from . import views

urlpatterns = [
    path("create", views.make_order_view, name="Make an Order"),
    path("list", views.users_orders_view, name="List users orders"),
]
