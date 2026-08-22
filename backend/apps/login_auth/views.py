from django.contrib.auth import authenticate, login, logout, password_validation
from django.core.exceptions import ValidationError
from rest_framework.authentication import BasicAuthentication, SessionAuthentication
from rest_framework.decorators import (
    api_view,
    authentication_classes,
    permission_classes,
)
from rest_framework.permissions import AllowAny, IsAdminUser, IsAuthenticated
from rest_framework.response import Response
from rest_framework.status import (
    HTTP_200_OK,
    HTTP_201_CREATED,
    HTTP_400_BAD_REQUEST,
    HTTP_403_FORBIDDEN,
)

from .models import User
from .serializers import (
    UserEditAdminSerializer,
    UserLoginSerializer,
    UserReturnSerializer,
    UserSerializer,
)

# Create your views here.


@api_view(["POST"])
@permission_classes([AllowAny])
def create_user_view(request):
    try:
        # If I do not pass a model to the serializer, it tries to create on save
        serializer = UserSerializer(data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)

        user = serializer.save()

        return Response(
            {
                "message": "User created successfully",
                "id": user.id,
            },
            status=HTTP_201_CREATED,
        )

    except Exception as e:
        return Response({"error": str(e)}, status=400)


@api_view(["POST"])
@permission_classes([AllowAny])
def login_view(request):
    try:
        serializer = UserLoginSerializer(data=request.data, partial=False)
        serializer.is_valid(raise_exception=True)

        data = serializer.validated_data

        password = data["password"]
        email = data["email"]

        user = authenticate(request=request, email=email, password=password)

        if not user.is_active:
            return Response(
                {
                    "message": "This account is inactive.",
                },
                status=HTTP_403_FORBIDDEN,
            )

        if user is not None:
            login(request, user)
            return Response(
                {
                    "message": "User authenticated successfully",
                    "id": user.id,
                },
                status=HTTP_200_OK,
            )
        else:
            return Response(
                {
                    "message": "User does not exist",
                },
                status=HTTP_403_FORBIDDEN,
            )

    except Exception as e:
        return Response({"error": str(e)}, status=400)


@api_view(["GET"])
@permission_classes([AllowAny])
def logout_view(request):
    logout(request)
    return Response(
        {
            "message": "successfully logged out",
        },
        status=HTTP_200_OK,
    )


@api_view(["PATCH"])
@authentication_classes([SessionAuthentication, BasicAuthentication])
@permission_classes([IsAdminUser])
def edit_user_admin_view(request, user_id):

    # If I do not pass a model to the serializer, it tries to update on save
    user = User.objects.get(pk=user_id)
    serializer = UserEditAdminSerializer(user, data=request.data, partial=True)
    serializer.is_valid(raise_exception=True)

    serializer.save()
    return Response(UserReturnSerializer(serializer.data).data, status=HTTP_200_OK)


@api_view(["PATCH"])
@authentication_classes([SessionAuthentication, BasicAuthentication])
@permission_classes([IsAuthenticated])
def edit_user_view(request):
    serializer = UserSerializer(request.user, data=request.data, partial=True)
    serializer.is_valid(raise_exception=True)

    serializer.save()
    return Response(UserReturnSerializer(serializer.data).data, status=HTTP_200_OK)


@api_view(["PATCH"])
@permission_classes([AllowAny])
def change_password_view(request):
    serializer = UserLoginSerializer(data=request.data, partial=False)
    serializer.is_valid(raise_exception=True)

    data = serializer.validated_data

    new_password = data["password"]
    email = data["email"]

    try:
        password_validation.validate_password(new_password)
    except ValidationError as e:
        raise ValueError("Password validation error: " + str(e))
    user = User.objects.get(email=email)
    user.set_password(new_password)
    user.save()
    return Response(
        {
            "message": "successfully changed password",
        },
        status=HTTP_200_OK,
    )


@api_view(["GET"])
@authentication_classes([SessionAuthentication, BasicAuthentication])
@permission_classes([IsAuthenticated])
def get_logged_user_view(request):
    user = request.user

    return Response(UserReturnSerializer(user).data, status=HTTP_200_OK)
