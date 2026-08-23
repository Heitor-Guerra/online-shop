from rest_framework.decorators import (
    api_view,
    permission_classes,
)
from rest_framework.permissions import AllowAny, IsAdminUser
from rest_framework.response import Response
from rest_framework.status import (
    HTTP_200_OK,
    HTTP_201_CREATED,
    HTTP_400_BAD_REQUEST,
)

from apps.items.serializers import (
    CategorySerializer,
    ItemSerializer,
)
from apps.items.services.category_service import CategoryService
from apps.items.services.item_service import ItemService

# Create your views here.


@api_view(["POST"])
@permission_classes([IsAdminUser])
def create_item_view(request):
    serializer = ItemSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)

    try:
        item = serializer.save()
        return Response(
            {
                "message": "Item created successfully",
                "id": item.id,
            },
            status=HTTP_201_CREATED,
        )

    except Exception:
        return Response(
            {
                "message": "Could not create the item",
            },
            status=HTTP_400_BAD_REQUEST,
        )


@api_view(["GET"])
@permission_classes([AllowAny])
def get_item_view(request, id):
    item = ItemService.get_by_id(id)

    return Response(ItemSerializer(item).data, status=HTTP_200_OK)


@api_view(["GET"])
@permission_classes([AllowAny])
def get_all_items_view(request):
    items = ItemService.get_all()

    return Response(ItemSerializer(items, many=True).data, status=HTTP_200_OK)


@api_view(["GET"])
@permission_classes([AllowAny])
def get_all_available_items_view(request):
    items = ItemService.get_all_available()

    return Response(ItemSerializer(items, many=True).data, status=HTTP_200_OK)


@api_view(["GET"])
@permission_classes([AllowAny])
def get_search_items_view(request, name):
    items = ItemService.search_name(name)

    return Response(ItemSerializer(items, many=True).data, status=HTTP_200_OK)


@api_view(["PATCH"])
@permission_classes([IsAdminUser])
def update_item_view(request, id):
    item = ItemService.get_by_id(id)
    serializer = ItemSerializer(item, request.data, partial=True)
    serializer.is_valid(raise_exception=True)

    try:
        serializer.save()
        return Response(
            {
                "message": "Item updated successfully",
            },
            status=HTTP_200_OK,
        )

    except Exception:
        return Response(
            {
                "message": "Could not update the item",
            },
            status=HTTP_400_BAD_REQUEST,
        )


@api_view(["DELETE"])
@permission_classes([IsAdminUser])
def delete_item_view(request, id):
    try:
        ItemService.delete(id)
        return Response(
            {
                "message": "Item deleted successfully",
            },
            status=HTTP_200_OK,
        )

    except Exception:
        return Response(
            {
                "message": "Could not delete the item",
            },
            status=HTTP_400_BAD_REQUEST,
        )


# --------------------------- Category views ------------------------------ #


@api_view(["POST"])
@permission_classes([IsAdminUser])
def create_category_view(request):
    serializer = CategorySerializer(data=request.data)
    serializer.is_valid(raise_exception=True)

    try:
        category = serializer.save()
        return Response(
            {
                "message": "Category created successfully",
                "id": category.id,
            },
            status=HTTP_201_CREATED,
        )

    except Exception:
        return Response(
            {
                "message": "Could not create the category",
            },
            status=HTTP_400_BAD_REQUEST,
        )


@api_view(["GET"])
@permission_classes([AllowAny])
def get_search_category_view(request, id):
    category = CategoryService.get_by_id(id)
    items = category.items.all()

    return Response(ItemSerializer(items, many=True).data, status=HTTP_200_OK)


@api_view(["GET"])
@permission_classes([AllowAny])
def get_all_categories_view(request):
    categories = CategoryService.get_all()

    return Response(CategorySerializer(categories, many=True).data, status=HTTP_200_OK)


@api_view(["DELETE"])
@permission_classes([IsAdminUser])
def delete_category_view(request, id):
    try:
        CategoryService.delete(id)
        return Response(
            {
                "message": "Category deleted successfully",
            },
            status=HTTP_200_OK,
        )

    except Exception:
        return Response(
            {
                "message": "Could not delete the category",
            },
            status=HTTP_400_BAD_REQUEST,
        )
