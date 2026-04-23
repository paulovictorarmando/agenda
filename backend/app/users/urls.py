from django.urls import path
from .views import UsuarioViewSet
from rest_framework.routers import DefaultRouter

router = DefaultRouter()

router.register('', UsuarioViewSet, basename='users')

urlpatterns = router.urls