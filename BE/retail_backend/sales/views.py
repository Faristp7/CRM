from django.http import JsonResponse

def index(request):
    return JsonResponse({"message": "Sales app working successfully!"})
