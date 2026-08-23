from django.contrib import admin
from django.contrib.admin.options import ModelAdmin

from apps.order.models import Order, OrderItem

# Register your models here.


class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0


@admin.register(Order)
class OrderAdmin(ModelAdmin):
    model = Order
    list_display = ["user", "date", "display_items"]
    search_fields = ["user__email"]
    inlines = [OrderItemInline]

    @admin.display(description="Items")
    def display_items(self, order):
        return ", ".join(
            f"{order_item.quantity} {order_item.item}"
            for order_item in order.items.select_related("item").all()
        )
