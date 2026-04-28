
test:
	python manage.py test

run:
	python manage.py runserver

up:
	uvicorn app.asgi:application --reload


migrate:
	python manage.py makemigrations
	python manage.py migrate

prod:
	uvicorn app.asgi:application --workers 4