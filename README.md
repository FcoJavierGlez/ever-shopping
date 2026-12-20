<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>


![Version](https://img.shields.io/badge/dynamic/json?url=https://raw.githubusercontent.com/FcoJavierGlez/ever-shopping/main/package.json&query=$.version&label=version&color=brightgreen)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![NestJS](https://img.shields.io/badge/NestJS-E0234E?logo=nestjs&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?logo=jsonwebtokens&logoColor=white)
![Nodemailer](https://img.shields.io/badge/Nodemailer-22A8E0?logo=minutemailer&logoColor=white)
![Swagger](https://img.shields.io/badge/Swagger-85EA2D?logo=swagger&logoColor=black)


# Ever-Shopping API
Ever-Shopping es la demo de un E-commerce API-REST realizado con NestJS, Docker, PostgreSQL, JWT, NodeMailer y documentado con Swagger.


## Author:
<ul>
  <li>
    <a href="https://fjgonzalez.dev/" target="_blank" rel="noopener noreferrer">
      Portfolio - FcoJavierGlez
    </a>
  </li>
  <li>
    <a href="https://www.linkedin.com/in/fjgonzalez-developer/" target="_blank" rel="noopener noreferrer">
      LinkdIn - FcoJavierGlez
    </a>
  </li>
</ul>


## Instalación:

1. Clonar el proyecto
2. Clonar el fichero ```.env.template``` y renombrarlo a ```.env```, a continuación cambiar sus variables de entorno
3. Realizar la instalación de dependencias: 
```
npm i
```
4. Instalar Docker Desktop
5. Crear el contenedor de docker y levantar la base de datos:
```
docker-compose up -d
```
6. Levantar el proyecto:
```
npm run start:dev
```

## Endpoints de la API

Para ver la documentación de los endpoints en el navegador hay que acceder a la ruta ```*/api/``` que, en caso de ejecutarse en local, por defecto es ```http://localhost:3000/api/```

### Lista de los endpoints

![Captura de pantalla](assets/images/endpoints_1.png)
![Captura de pantalla](assets/images/endpoints_2.png)
![Captura de pantalla](assets/images/endpoints_3.png)


### Ejemplo de datos recibidos o enviados por la API

![Captura de pantalla](assets/images/endpoints_4.png)
![Captura de pantalla](assets/images/endpoints_5.png)
![Captura de pantalla](assets/images/endpoints_6.png)