// DOM
document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("loginsection").style.display = "none";
  document.getElementById("registrosection").style.display = "none";

  document.getElementById("btnlogin").addEventListener("click", mostrarlogin);
  document
    .getElementById("btnregistro")
    .addEventListener("click", mostrarresgistro);
});

function mostrarlogin() {
  document.getElementById("loginsection").style.display = "block";
  document.getElementById("registrosection").style.display = "none";
}

function mostrarresgistro() {
  document.getElementById("loginsection").style.display = "none";
  document.getElementById("registrosection").style.display = "block";

  document.getElementById("form").addEventListener("submit", function (event) {
    event.preventDefault();
    register();
  });
  document
    .getElementById("formlogin")
    .addEventListener("submit", function (event) {
      event.preventDefault();
      login();
    });

  // ARRAY DE USUARIOS
  let usuarios = [];

  function register() {
    const user = document.getElementById("username").value.trim();
    const pass = document.getElementById("contraseña").value.trim();

    if (!user || !pass) {
      document.getElementById("confirm").innerHTML =
        "Por favor complete todos los campos";
      return;
    }

    if (usuarios.find((usuario) => usuario.name === user)) {
      document.getElementById("confirm").innerHTML = "El usuario ya existe";
      return;
    }

    usuarios.push({ name: user, password: pass });
    document.getElementById("confirm").innerHTML = "Usuario creado";

    document.getElementById("username").value = "";
    document.getElementById("contraseña").value = "";
  }

  function login() {
    const user = document.getElementById("userlogin").value;
    const pass = document.getElementById("passlogin").value;
    const buscar = usuarios.find((usuario) => usuario.name === user);

    if (buscar && buscar.password === pass) {
      document.getElementById("errorjs").innerHTML = `Bienvenido ${user}`;
    } else {
      document.getElementById("errorjs").innerHTML =
        "Usuario o contraseña incorrectos";
    }
  }
}
