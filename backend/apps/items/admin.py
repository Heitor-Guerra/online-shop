from django.contrib import admin
from django.contrib.admin.options import ModelAdmin

from .models import Category, Item

# Register your models here.


@admin.register(Category)
class CategoryAdmin(ModelAdmin):
    model = Category
    list_display = ["name"]
    search_fields = ["name"]


@admin.register(Item)
class ItemsAdmin(ModelAdmin):
    model = Item
    list_display = ["name", "brand", "selled", "stock"]
    search_fields = ["name", "brand"]
