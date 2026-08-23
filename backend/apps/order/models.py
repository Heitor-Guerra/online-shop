from django.db import models

from apps.items.models import Item
from apps.login_auth.models import User

# Create your models here.


class AddressFields(models.Model):
    street = models.CharField(max_length=200)
    city = models.CharField(max_length=100)
    number = models.CharField(max_length=100)
    complement = models.CharField(max_length=200, blank=True)
    postal_code = models.CharField(max_length=20)

    class Meta:
        abstract = True


class Order(AddressFields):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    date = models.DateTimeField(auto_now_add=True)


class OrderItem(models.Model):
    item = models.ForeignKey(Item, on_delete=models.CASCADE, related_name="order_items")
    quantity = models.IntegerField(null=False)
    price_snapshot = models.FloatField(null=False)
    order = models.ForeignKey(
        Order,
        on_delete=models.CASCADE,
        related_name="items",
    )
