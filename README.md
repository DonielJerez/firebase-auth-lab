# 🔐 Laboratorio 1: Autenticación con Firebase

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)
![Authentication](https://img.shields.io/badge/Firebase%20Authentication-Enabled-orange?style=for-the-badge)

---

## 📖 Descripción del Proyecto

Este proyecto corresponde al **Laboratorio 1: Autenticación con Firebase**, desarrollado como parte de las actividades prácticas de la asignatura Desarrollo Web 1.

La aplicación implementa un sistema básico de autenticación utilizando **Firebase Authentication**, permitiendo:

- Registro de usuarios mediante correo electrónico y contraseña.
- Inicio de sesión.
- Gestión de sesiones.
- Protección de páginas privadas.
- Cierre de sesión.

El objetivo principal es comprender el funcionamiento de una plataforma **Backend as a Service (BaaS)** y la integración de servicios de autenticación en aplicaciones web utilizando HTML, CSS y JavaScript.

---

## 👨‍🎓 Información del Estudiante

| Campo | Información |
|---|---|
| Nombre(s) | Doniel Redani |
| Apellido(s) | Jeréz Mejía |
| Correo Electrónico | donielredani486@gmail.com |
| Asignatura | Desarrollo Web 1 |
| Docente | Vladimir Mate |
| Fecha de Entrega | 29 de noviembre de 2026 |

---

## 🎯 Objetivos del Laboratorio

- Comprender el concepto de Backend as a Service (BaaS).
- Integrar Firebase en una aplicación web.
- Implementar autenticación mediante correo electrónico y contraseña.
- Gestionar sesiones de usuario.
- Proteger recursos y páginas privadas.

---

## 🛠️ Tecnologías Utilizadas

- HTML5
- CSS3
- JavaScript (ES Modules)
- Firebase Authentication
- Visual Studio Code
- Live Server

---

## 📁 Estructura del Proyecto

    firebase-auth-lab/
    │
    ├── index.html
    ├── registro.html
    ├── dashboard.html
    ├── README.md
    │
    ├── css/
    │   └── styles.css
    │
    ├── js/
    │   └── app.js
    │
    └── img/
        ├── registro.png
        ├── login.png
        └── dashboard.png

---

## 🚀 Funcionalidades Implementadas

- [x] Registro de usuarios.
- [x] Inicio de sesión.
- [x] Gestión de sesión.
- [x] Protección de páginas privadas.
- [x] Cierre de sesión.

Todas las funcionalidades fueron probadas y funcionan correctamente.

---

## 🔄 Flujo de la Aplicación

    Registro
        ↓
    Inicio de Sesión
        ↓
    Dashboard
        ↓
    Cerrar Sesión

El usuario primero crea una cuenta utilizando su correo electrónico y una contraseña.

Después puede iniciar sesión y acceder al dashboard, donde se muestra la información del usuario autenticado.

Si un usuario intenta acceder al dashboard sin haber iniciado sesión, será redirigido a la página de inicio.

Finalmente, el usuario puede cerrar sesión y regresar al formulario de inicio de sesión.

---

## 🔥 Configuración de Firebase

El proyecto utiliza Firebase Authentication mediante el proveedor:

**Correo electrónico / Contraseña**

La configuración específica del proyecto se encuentra definida en:

`js/app.js`

Firebase permite registrar usuarios, validar sus credenciales y administrar sus sesiones sin necesidad de desarrollar un backend propio.

---

## 📸 Capturas de Pantalla

### Registro de Usuario

![Registro de usuario](img/registro.png)

### Inicio de Sesión

![Inicio de sesión](img/inicio.png)

### Dashboard

![Dashboard](img/dashboard.png)

---

## 📚 Conceptos Aprendidos

- **Firebase:** plataforma que proporciona servicios para el desarrollo de aplicaciones.
- **Firebase Authentication:** servicio que permite registrar y autenticar usuarios.
- **Backend as a Service (BaaS):** modelo que permite utilizar servicios de backend sin desarrollarlos desde cero.
- **Autenticación de usuarios:** proceso para verificar la identidad de una persona mediante sus credenciales.
- **Gestión de sesiones:** permite mantener identificado al usuario mientras utiliza la aplicación.
- **Protección de rutas:** restringe el acceso a páginas privadas cuando no existe una sesión activa.
- **Integración de APIs:** permite conectar una aplicación web con servicios externos.

---

## ✍️ Observaciones

Durante el desarrollo del laboratorio se presentaron pequeños inconvenientes relacionados con la sintaxis de JavaScript y la importación de algunas funciones de Firebase Authentication.

Estos problemas se solucionaron revisando el código y corrigiendo los nombres de las funciones y la obtención de los valores de los formularios.

La práctica permitió comprender cómo conectar una aplicación web con Firebase, registrar usuarios, validar credenciales y mantener sesiones activas.

Finalmente, se comprobó el funcionamiento del registro, inicio de sesión, acceso al dashboard y cierre de sesión.

---

## 📄 Licencia

Proyecto desarrollado con fines académicos para prácticas de laboratorio de la asignatura Desarrollo Web 1.