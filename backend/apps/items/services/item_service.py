from django.db.models import Q

from ..models import Category, Item


class ItemService:
    @staticmethod
    def get_all():
        return Item.objects.all()

    @staticmethod
    def get_all_available():
        return Item.objects.filter(stock__gt=0)

    @staticmethod
    def get_by_id(id):
        return Item.objects.get(pk=id)

    @staticmethod
    def search_name(name_or_brand):
        return Item.objects.filter(
            Q(name__icontains=name_or_brand) | Q(brand__icontains=name_or_brand)
        )

    @staticmethod
    def save(data):
        categories_data = data.pop("categories", [])
        item = Item.objects.create(**data)

        # Can't set the many-to-many attribute on creation
        ItemService.add_categories(item, categories_data)

        return item

    @staticmethod
    def add_categories(item, categories_data):
        if not categories_data:
            return

        categories = [
            Category.objects.get(name=category_data["name"])
            for category_data in categories_data
        ]

        item.categories.set(categories)
        return item

    @staticmethod
    def update(item, data):
        categories_data = data.pop("categories", [])

        for field, value in data.items():
            setattr(item, field, value)

        ItemService.add_categories(item, categories_data)
        item.save()
        return item

    @staticmethod
    def delete(id):
        item = Item.objects.get(pk=id)
        item.delete()
