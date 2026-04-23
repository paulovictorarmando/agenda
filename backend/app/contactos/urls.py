from .views import ContatoViewSet
from rest_framework.routers import DefaultRouter
router = DefaultRouter()
router.register('', ContatoViewSet, basename='contactos')
urlpatterns = router.urls