from ..models import Category


class CategoryService:
    @staticmethod
    def get_all():
        return Category.objects.all()

    @staticmethod
    def get_by_id(id):
        return Category.objects.get(pk=id)

    @staticmethod
    def save(data):
        return Category.objects.create(**data)

    @staticmethod
    def update(id, data):
        item = Category.objects.get(pk=id)
        for field, value in data.items():
            setattr(item, field, value)
        item.save()
        return item

    @staticmethod
    def delete(id):
        item = Category.objects.get(pk=id)
        item.delete()
