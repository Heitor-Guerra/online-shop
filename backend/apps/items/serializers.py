from django.db import transaction
from rest_framework import serializers

from apps.items.services.category_service import CategoryService
from apps.items.services.item_service import ItemService


class CategorySerializer(serializers.Serializer):
    id = serializers.PrimaryKeyRelatedField(read_only=True)
    name = serializers.CharField()

    def create(self, data):
        return CategoryService.save(data)

    def update(self, instance, data):
        return CategoryService.update(instance, data)


class ItemSerializer(serializers.Serializer):
    id = serializers.PrimaryKeyRelatedField(read_only=True)
    name = serializers.CharField()
    brand = serializers.CharField()
    price = serializers.FloatField()
    selled = serializers.IntegerField()
    stock = serializers.IntegerField()

    categories = CategorySerializer(many=True)

    @transaction.atomic
    def create(self, data):
        return ItemService.save(data)

    @transaction.atomic
    def update(self, instance, data):
        return ItemService.update(instance, data)


class CategorySearchSerializer(serializers.Serializer):
    id = serializers.PrimaryKeyRelatedField(read_only=True)
    name = serializers.CharField()
    items = ItemSerializer(many=True)
