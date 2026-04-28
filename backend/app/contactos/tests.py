from rest_framework.test import APITestCase
from rest_framework import status

class ContatoTests(APITestCase):
    def test_contato(self):
        url_register = "/api/users/register/"
        url_login = "/api/auth/login/"
        url_create = "/api/contactos/"

        user_register = {
            'name': 'Test User',
            'email': 'test@example.com',
            'username': 'testuser',
            'password': 'test123',
        }
        user_login = {
            'username': 'testuser',
            'password': 'test123',
        }
        res_register = self.client.post(url_register, user_register, format='json')
        self.assertEqual(res_register.status_code, status.HTTP_201_CREATED)
        res_login = self.client.post(url_login, user_login, format='json')
        self.assertEqual(res_login.status_code, status.HTTP_200_OK)
        token = res_login.data['access']
        contacto1 = {
            'nome': 'Contacto 1',
            'email': 'contacto1@example.com',
            'telefone': '123456789',
        }
        contacto2 = {
            'nome': 'Contacto 2',
            'email': 'contacto2@example.com',
            'telefone': '987654321',
        }
        contacto3 = {
            'nome': 'Contacto 3',
            'email': 'contacto3@example.com',
            'telefone': '555555555',
        }
        contacto4 = {
            'nome': 'Contacto 4',
            'email': 'contacto4@example.com',
            'telefone': '444444444',
        }
        self.client.credentials(HTTP_AUTHORIZATION='Bearer ' + token)
        res_create1 = self.client.post(url_create, contacto1, format='json')
        res_create2 = self.client.post(url_create, contacto2, format='json')
        res_create3 = self.client.post(url_create, contacto3, format='json')
        res_create4 = self.client.post(url_create, contacto4, format='json')
        self.assertEqual(res_create1.status_code, status.HTTP_201_CREATED)
        self.assertEqual(res_create2.status_code, status.HTTP_201_CREATED)
        self.assertEqual(res_create3.status_code, status.HTTP_201_CREATED)
        self.assertEqual(res_create4.status_code, status.HTTP_201_CREATED)
        res_list = self.client.get(url_create, format='json')
        self.assertEqual(res_list.status_code, status.HTTP_200_OK)
        self.assertEqual(len(res_list.data['results']), 4)