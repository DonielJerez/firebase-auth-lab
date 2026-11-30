
// ========================================
// IMPORTAR FIREBASE
// ========================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";


// ========================================
// CONFIGURACION DE FIREBASE
// ========================================

const firebaseConfig = {
    apiKey: "AIzaSyAf2_a_sjMOH2g9fdCMv-ilftjwNgjitsE",
    authDomain: "lab-auth-firebase-ae6f4.firebaseapp.com",
    projectId: "lab-auth-firebase-ae6f4",
    storageBucket: "lab-auth-firebase-ae6f4.firebasestorage.app",
    messagingSenderId: "477837472753",
    appId: "1:477837472753:web:bd8026fe5ae292ea1e0a50"
};


// ========================================
// INICIALIZAR FIREBASE
// ========================================

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

console.log("Firebase conectado correctamente");


// ========================================
// PARTE 6: REGISTRO DE USUARIOS
// ========================================

const formRegistro = document.getElementById("form-registro");

if (formRegistro) {

    formRegistro.addEventListener("submit", async (event) => {

        event.preventDefault();

        const email = document.getElementById("email-registro").value.trim();

        const password = document.getElementById("password-registro").value;

        try {

            const userCredential =
                await createUserWithEmailAndPassword(
                    auth,
                    email,
                    password
                );

            console.log(
                "Usuario registrado:",
                userCredential.user.email
            );

            alert("Usuario registrado correctamente");

            window.location.href = "index.html";

        } catch (error) {

            console.error(
                "Error al registrar usuario:",
                error
            );

            alert(
                "Error al registrar usuario: " + error.message
            );

        }

    });

}


// ========================================
// PARTE 7: INICIO DE SESION
// ========================================

const formLogin = document.getElementById("form-login");

if (formLogin) {

    formLogin.addEventListener("submit", async (event) => {

        event.preventDefault();

        const email = document.getElementById("email-login").value.trim();

        const password = document.getElementById("password-login").value;

        try {

            const userCredential =
                await signInWithEmailAndPassword(
                    auth,
                    email,
                    password
                );

            console.log(
                "Usuario autenticado:",
                userCredential.user.email
            );

            alert("Inicio de sesion exitoso");

            window.location.href = "dashboard.html";

        } catch (error) {

            console.error(
                "Error al iniciar sesion:",
                error
            );

            alert(
                "No se pudo iniciar sesion. Verifica el correo y la contrasena."
            );

        }

    });

}


// ========================================
// PARTE 8: GESTION DE SESION
// ========================================

const usuarioInfo = document.getElementById("usuario-info");

if (usuarioInfo) {

    onAuthStateChanged(auth, (user) => {

        if (user) {

            usuarioInfo.textContent =
                "Bienvenido: " + user.email;

        } else {

            window.location.replace("index.html");

        }

    });

}


// ========================================
// PARTE 9: CIERRE DE SESION
// ========================================

const btnLogout = document.getElementById("btn-logout");

if (btnLogout) {

    btnLogout.addEventListener("click", async () => {

        try {

            await signOut(auth);

            alert("Sesion cerrada correctamente");

            window.location.replace("index.html");

        } catch (error) {

            console.error(
                "Error al cerrar sesion:",
                error
            );

            alert("Error al cerrar sesion");

        }

    });

}
