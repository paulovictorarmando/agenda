from rest_framework.test import APITestCase
from rest_framework import status
from .models import Usuario
# Create your tests here.

class UsuarioTests(APITestCase):
    def test_criar_usuario_1(self):
        url = "/api/users/cadastro/"  # ou reverse("usuario-list-create")

        data = {
            "username": "testuser",
            "email": "testuser@example.com",
            "name": "Test User",
            "password": "testpassword123",
        }

        response = self.client.post(url, data, format="json")

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
    def test_criar_usuario_2(self):
        url = "/api/users/cadastro/"  # ou reverse("usuario-list-create")

        data = {
            "username": "testuser",
            "email": "testuser@example.com",
            "name": "Test User",
            "password": "testpassword123",
        }

        data2 = {
            "username": "testuser",
            "email": "testuser@example.com",
            "name": "Test User",
            "password": "testpassword123",
        }

        data3 = {
            "username": "testuser3",
            "email": "testuser3@example.com",
            "name": "Test User",
            "password": "",
        }
        response = self.client.post(url, data, format="json")
        response_2 = self.client.post(url, data2, format="json")
        response_3 = self.client.post(url, data3, format="json")

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)

        self.assertEqual(response_2.status_code, status.HTTP_400_BAD_REQUEST)

        self.assertEqual(response_3.status_code, status.HTTP_400_BAD_REQUEST)

    def test_login(self):
        url_cadastro = "/api/users/cadastro/"
        url_login = "/api/users/login/"

        data = {
            "username": "usertest",
            "email": "usertest@example.com",
            "password": "testpassword123",
            "name": "User Test"
        }
        self.client.post(url_cadastro, data, format="json")

        login_data = {
            "username": "usertest",
            "password": "testpassword123"
        }
        response = self.client.post(url_login, login_data, format="json")
        self.assertEqual(response.status_code, status.HTTP_200_OK)

        login_data = {
            "username": "usertest",
            "password": "testpassword124"
        }
        response = self.client.post(url_login, login_data, format="json")
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

        response = self.client.post(url_login, {}, format="json")
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_listar_usuarios(self):
        url_cadastro = "/api/users/cadastro/"
        url_login = "/api/users/login/"

        data1 = {
            "username": "usertest",
            "email": "usertest@example.com",
            "password": "testpassword123",
            "name": "User Test"
        }
        data2 = {
            "username": "usertest2",
            "email": "usertest2@example.com",
            "password": "testpassword123",
            "name": "User Test 2"
        }
        data3 = {
            "username": "usertest3",
            "email": "usertest3@example.com",
            "password": "testpassword123",
            "name": "User Test 3"
        }
        response1 = self.client.post(url_cadastro, data1, format="json")
        response2 = self.client.post(url_cadastro, data2, format="json")
        response3 = self.client.post(url_cadastro, data3, format="json")

        self.assertEqual(response1.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response2.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response3.status_code, status.HTTP_201_CREATED)

        login_data = {
            "username": "usertest",
            "password": "testpassword123"
        }
        response_login = self.client.post(url_login, login_data, format="json")
        self.assertEqual(response_login.status_code, status.HTTP_200_OK)
        access = response_login.data["access"]
        refresh = response_login.data["refresh"]
        #print(f'access: {access}')
        #print(f'refresh: {refresh}')

        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {access}')
        response_list = self.client.get("/api/users/usuarios/", format="json")
        response_me = self.client.get("/api/users/usuarios/me/", format="json")
        self.assertEqual(response_list.status_code, status.HTTP_403_FORBIDDEN)
        self.assertEqual(response_me.status_code, status.HTTP_200_OK)
        #print(response_me.data)
        response_id = self.client.get("/api/users/usuarios/3/", format="json")
        response_id_2 = self.client.get("/api/users/usuarios/1/", format="json")
        self.assertEqual(response_id.status_code, status.HTTP_403_FORBIDDEN)
        self.assertEqual(response_id_2.status_code, status.HTTP_200_OK)