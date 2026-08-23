from ..models import Order, OrderItem


class OrderService:
    @staticmethod
    def get_all():
        return Order.objects.all()

    @staticmethod
    def get_by_id(id):
        return Order.objects.get(pk=id)

    @staticmethod
    def get_by_user(user):
        return Order.objects.filter(user_id=user.id)

    @staticmethod
    def save(data):
        items_data = data.pop("items", [])
        order = Order.objects.create(**data)

        for item_data in items_data:
            item = item_data.pop("item")
            OrderItem.objects.create(
                order=order, item=item, price_snapshot=item.price, **item_data
            )

        return order
