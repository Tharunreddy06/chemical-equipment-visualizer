from django.db import models

class Dataset(models.Model):
    name = models.CharField(max_length=100)
    uploaded_at = models.DateTimeField(auto_now_add=True)
    summary = models.JSONField()

    
class UploadHistory(models.Model):
    filename = models.CharField(max_length=200)
    uploaded_at = models.DateTimeField(auto_now_add=True)

    avg_flowrate = models.FloatField(null=True)
    avg_pressure = models.FloatField(null=True)
    avg_temperature = models.FloatField(null=True)

    avg_efficiency = models.FloatField(null=True)
    avg_energy = models.FloatField(null=True)
    avg_running_hours = models.FloatField(null=True)

    def __str__(self):
        return self.filename