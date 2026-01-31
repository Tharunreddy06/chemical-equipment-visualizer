from django.urls import path
from .views import UploadCSV, history

urlpatterns = [
    path("upload/", UploadCSV.as_view(), name="upload"),
    path("history/", history, name="history"),
]
