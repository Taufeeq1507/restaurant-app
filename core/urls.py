from django.urls import path, include
from core.views import get_menu
from .models import MenuItem
from .views import get_menu
urlpatterns = [
    path('api/menu/', get_menu),
]