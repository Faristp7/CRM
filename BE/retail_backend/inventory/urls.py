from django.urls import path
from .views import CategoryListCreateView, ProductListCreateView, UpdateStockView

urlpatterns = [
    path('categories/', CategoryListCreateView.as_view()),
    path('products/', ProductListCreateView.as_view()),
    path('stock/update/', UpdateStockView.as_view()),
]
