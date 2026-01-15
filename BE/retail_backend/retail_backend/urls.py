from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),

    # Accounts API Routes
    path('api/accounts/', include('accounts.urls')),

    # You will later add:
    # path('api/inventory/', include('inventory.urls')),
    # path('api/sales/', include('sales.urls')),
    # path('api/crm/', include('crm.urls')),
    path('api/inventory/', include('inventory.urls')),
    path('api/sales/', include('sales.urls')),
    path('api/crm/', include('crm.urls')),
] 
