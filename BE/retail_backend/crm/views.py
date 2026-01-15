from django.http import JsonResponse

def index(request):
    return JsonResponse({"message": "CRM app working successfully!"})
