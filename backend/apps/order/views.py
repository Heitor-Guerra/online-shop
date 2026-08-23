from rest_framework.authentication import BasicAuthentication, SessionAuthentication
from rest_framework.decorators import (
    api_view,
    authentication_classes,
    permission_classes,
)
from rest_framework.permissions import AllowAny, IsAdminUser
from rest_framework.response import Response
from rest_framework.status import (
    HTTP_200_OK,
    HTTP_201_CREATED,
    HTTP_400_BAD_REQUEST,
)

from apps.order.serializers import OrderSerializer
from apps.order.services.order_service import OrderService

# Create your views here.


@api_view(["POST"])
@authentication_classes([SessionAuthentication, BasicAuthentication])
@permission_classes([AllowAny])
def make_order_view(request):
    serializer = OrderSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)

    try:
        # Add a parameter to save carry it to validated_data on create
        order = serializer.save(user=request.user)
        return Response(
            {
                "message": "Order made successfully",
                "id": order.id,
            },
            status=HTTP_201_CREATED,
        )
    except Exception:
        return Response(
            {
                "message": "Could not make the order",
            },
            status=HTTP_400_BAD_REQUEST,
        )


@api_view(["GET"])
@authentication_classes([SessionAuthentication, BasicAuthentication])
@permission_classes([AllowAny])
def users_orders_view(request):
    orders = OrderService.get_by_user(request.user)
    return Response(OrderSerializer(orders, many=True).data, status=HTTP_200_OK)
