from typing import override

from django.db import models

# Create your models here.


class Category(models.Model):
    name = models.CharField(null=False, max_length=200)

    class Meta:
        ordering = ["name"]

    @override
    def __str__(self):
        return self.name


class Item(models.Model):
    name = models.CharField(null=False, max_length=50)
    brand = models.CharField(null=False, max_length=50)
    price = models.FloatField(null=False)
    selled = models.IntegerField(null=False)
    stock = models.IntegerField(null=False)
    image_url = models.CharField(null=False)

    categories = models.ManyToManyField(Category, related_name="items")

    class Meta:
        ordering = ["brand", "name"]

    @override
    def __str__(self):
        return self.name
