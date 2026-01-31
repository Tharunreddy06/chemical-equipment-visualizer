from rest_framework.parsers import MultiPartParser, FormParser

from rest_framework.views import APIView
from rest_framework.response import Response
from django.http import JsonResponse

from .models import Dataset, UploadHistory
from .utils import analyze_csv


class UploadCSV(APIView):
    parser_classes = [MultiPartParser, FormParser]

    def post(self, request):
        file = request.FILES.get('file')
        if not file:
            return Response({"error": "No file uploaded"}, status=400)

        summary = analyze_csv(file)

        Dataset.objects.create(
            name=file.name,
            summary=summary
        )

        UploadHistory.objects.create(
            filename=file.name,
            avg_flowrate=summary.get("avg_flowrate"),
            avg_pressure=summary.get("avg_pressure"),
            avg_temperature=summary.get("avg_temperature"),
            avg_efficiency=summary.get("avg_efficiency"),
            avg_energy=summary.get("avg_energy"),
            avg_running_hours=summary.get("avg_running_hours"),
        )

        if UploadHistory.objects.count() > 5:
            UploadHistory.objects.order_by('uploaded_at').first().delete()

        return Response(summary)



def history(request):
    records = list(
        UploadHistory.objects
        .order_by('-uploaded_at')[:5]
        .values()
    )
    return JsonResponse(records, safe=False)
