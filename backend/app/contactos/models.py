from django.db import models

# Create your models here.

class Contato(models.Model):
    id = models.AutoField(primary_key=True)
    nome = models.CharField(max_length=100, null=False, blank=False, db_index=True)
    email = models.EmailField(max_length=100, null=False, blank=False, db_index=True)
    telefone = models.CharField(max_length=20, null=False, blank=False, db_index=True)
    usuario = models.ForeignKey('users.Usuario', on_delete=models.CASCADE, related_name='contatos')

    class Meta:
        ordering = ['-id']
        constraints = [
            models.UniqueConstraint(fields=['email', 'usuario'], name='unique_email_usuario'),
            models.UniqueConstraint(fields=['telefone', 'usuario'], name='unique_telefone_usuario'),
        ]