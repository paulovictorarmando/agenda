from django.db import models
from django.contrib.auth.models import AbstractUser
# Create your models here.

class Usuario(AbstractUser):
    #username = models.CharField(max_length=150, unique=True)
    #is_staff = models.BooleanField(default=False)
    name = models.CharField(max_length=150, blank=False, null=False)
    email = models.EmailField(blank=False, null=False, unique=True)
    
    class Meta:
        ordering = ['-id']
