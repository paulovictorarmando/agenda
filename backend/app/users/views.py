from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.viewsets import ModelViewSet
from .models import Usuario
from .permissions import IsAdminOrSelf
from .serializers import UsuarioSerializer
from rest_framework.decorators import action

from rest_framework.permissions import IsAuthenticated, AllowAny

class UsuarioViewSet(ModelViewSet):
    queryset = Usuario.objects.all()
    serializer_class = UsuarioSerializer
    permission_classes = [IsAuthenticated, IsAdminOrSelf]

    @action(detail=False, methods=["get"])
    def me(self, request):
        serializer = self.get_serializer(request.user)
        return Response(serializer.data)
    
    def list(self, request, *args, **kwargs):
        if not request.user.is_staff:
            return Response(
                {"error": "forbiden"},
                status=status.HTTP_403_FORBIDDEN
            )

        return super().list(request, *args, **kwargs)

class UsuarioAPIView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = UsuarioSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)