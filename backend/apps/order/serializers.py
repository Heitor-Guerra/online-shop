from django.db import transaction
from rest_framework import serializers

from apps.items.services.item_service import ItemService
from apps.order.services.order_service import OrderService


class OrderItemSerializer(serializers.Serializer):
    price_snapshot = serializers.FloatField(read_only=True)

    item = serializers.PrimaryKeyRelatedField(queryset=ItemService.get_all())
    quantity = serializers.IntegerField(min_value=1)


class OrderSerializer(serializers.Serializer):
    id = serializers.IntegerField(read_only=True)
    date = serializers.DateTimeField(read_only=True)
    street = serializers.CharField()
    city = serializers.CharField()
    number = serializers.CharField()
    complement = serializers.CharField(required=False, allow_blank=True)
    postal_code = serializers.CharField()

    items = OrderItemSerializer(many=True)

    @transaction.atomic
    def create(self, validated_data):
        return OrderService.save(validated_data)
