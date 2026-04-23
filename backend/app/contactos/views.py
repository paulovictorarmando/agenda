from .serializers import ContatoSerializer
from rest_framework.permissions import IsAuthenticated
from rest_framework.viewsets import ModelViewSet
from api.permissions import IsAdminOrSelf
# Create your views here.

class ContatoViewSet(ModelViewSet):
    serializer_class = ContatoSerializer
    permission_classes = [IsAuthenticated, IsAdminOrSelf]

    def get_queryset(self):
        return self.request.user.contatos.all()
    
    def perform_create(self, serializer):
        serializer.save(usuario=self.request.user)
