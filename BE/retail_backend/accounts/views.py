from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status, permissions
from django.contrib.auth import authenticate
from django.conf import settings
from rest_framework.permissions import IsAuthenticated

import jwt
from .models import User
from .serializers import UserSerializer


# Register API
class RegisterView(APIView):
    def post(self, request):
        serializer = UserSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()  # create_user is called automatically in serializer
            return Response({"message": "User created successfully"}, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# Login API (JWT Authentication)
class LoginView(APIView):
    def post(self, request):
        email = request.data.get("email")
        password = request.data.get("password")
        

        user = authenticate(username=email, password=password)

        if user is None:
            return Response({"error": "Invalid Email or Password"}, status=status.HTTP_401_UNAUTHORIZED)

        payload = {
            "user_id": user.id,
            "email": user.email,
            "role": user.role
        }

        token = jwt.encode(payload, settings.SECRET_KEY, algorithm="HS256")

        return Response({"token": token, "role": user.role}, status=status.HTTP_200_OK)


# List Users (Only Admin / Manager)
class UserListView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        if request.user.role not in ["admin", "manager"]:
            return Response({"error": "You are not allowed"}, status=status.HTTP_403_FORBIDDEN)

        users = User.objects.all()
        serializer = UserSerializer(users, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)
