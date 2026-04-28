from .serializers import ContatoSerializer
from rest_framework.permissions import IsAuthenticated
from rest_framework.viewsets import ModelViewSet
from api.permissions import IsAdminOrSelf
from rest_framework.decorators import action
from rest_framework.response import Response
from django.db.models import Q
#from django
# Create your views here.

class ContatoViewSet(ModelViewSet):
    serializer_class = ContatoSerializer
    permission_classes = [IsAuthenticated, IsAdminOrSelf]

    def get_queryset(self):
        return self.request.user.contatos.all()
    
    def perform_create(self, serializer):
        serializer.save(usuario=self.request.user)
    @action(detail=False, methods=['get'])
    def search(self, request):

        query = request.query_params.get('q', '')
        contactos = request.user.contatos.all()
        if query:
            contactos = request.user.contatos.filter(
                Q(nome__icontains=query) |
                Q(email__icontains=query) |
                Q(telefone__icontains=query)
            )
        serializer = self.get_serializer(contactos, many=True)
        return Response(serializer.data)