from django.contrib.auth import authenticate, login, logout, password_validation
from django.core.exceptions import ValidationError

from ..models import User


class UserService:
    @staticmethod
    def get_all():
        return User.objects.all()

    @staticmethod
    def get_by_id(id):
        return User.objects.get(pk=id)

    @staticmethod
    def save(data):
        return User.objects.create_user(**data)

    @staticmethod
    def update(user, data):
        password = data.pop("password", None)

        for field, value in data.items():
            setattr(user, field, value)

        if password:
            try:
                password_validation.validate_password(password)
                user.set_password(password)
            except ValidationError as e:
                raise ValueError("Password validation error: " + str(e))

        user.save()
        return user

    @staticmethod
    def login(request, data):
        password = data["password"]
        email = data["email"]

        user = authenticate(request=request, email=email, password=password)

        if user is not None:
            login(request, user)

        if not user.is_active:
            return None

        return user

    @staticmethod
    def logout(request):
        logout(request)

    @staticmethod
    def change_password(data):
        new_password = data["password"]
        email = data["email"]

        try:
            password_validation.validate_password(new_password)
        except ValidationError as e:
            raise ValueError("Password validation error: " + str(e))
        user = User.objects.get(email=email)
        user.set_password(new_password)
        user.save()

    @staticmethod
    def delete(user):
        user.delete()
