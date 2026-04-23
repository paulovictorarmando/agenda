from django.db import models

# Create your models here.

class Contato(models.Model):
    id = models.AutoField(primary_key=True)
    nome = models.CharField(max_length=100, null=False, blank=False)
    email = models.EmailField(max_length=100, null=False, blank=False)
    telefone = models.CharField(max_length=20, null=False, blank=False)
    usuario = models.ForeignKey('users.Usuario', on_delete=models.CASCADE, related_name='contatos')