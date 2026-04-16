from django.urls import path
from .views import UsuarioViewSet, UsuarioAPIView
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

urlpatterns = [
    path('login/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    # Cadastro de Usuário (sem autenticação)
    path('cadastro/', UsuarioAPIView.as_view(), name='usuario-create'),

    # URL para listar todos os usuários e criar um novo (somente autenticado)
    path('usuarios/', UsuarioViewSet.as_view({
            'get': 'list',
            'post': 'create'}),
        name='usuario-list-create'),

    # URL para visualizar, atualizar ou excluir um usuário específico (somente autenticado)
    path('usuarios/<int:pk>/', UsuarioViewSet.as_view({
            'get': 'retrieve',
            'put': 'update',
            'patch': 'partial_update',
            'delete': 'destroy'}),
        name='usuario-detail'),
    
    # URL para obter os dados do usuário autenticado
    path('usuarios/me/', UsuarioViewSet.as_view({
            'get': 'me'}),
        name='usuario-me'),

]