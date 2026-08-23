from django.urls import path

from . import views

urlpatterns = [
    path("create", views.create_item_view, name="Create an Item"),
    path("all", views.get_all_items_view, name="Get all Items"),
    path("available", views.get_all_available_items_view, name="Get available Items"),
    path(
        "search/<str:name>",
        views.get_search_items_view,
        name="Search an Item by its name or brand",
    ),
    path("<int:id>", views.get_item_view, name="Get an Item by its Id"),
    path(
        "update/<int:id>",
        views.update_item_view,
        name="Update the attributes of an Item",
    ),
    path("delete/<int:id>", views.delete_item_view, name="Deletes an item"),
    # Category Paths
    path("category/create", views.create_category_view, name="Create a category"),
    path("category/all", views.get_all_categories_view, name="Get all categories"),
    path(
        "category/<int:id>",
        views.get_search_category_view,
        name="Get a category by its Id",
    ),
    path(
        "category/delete/<int:id>",
        views.delete_category_view,
        name="Deletes a category",
    ),
]
