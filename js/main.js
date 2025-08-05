const usuariosRegistrados = [];
let seguirRegistrando = true;

function registrarUsuario(evento) {
    evento.preventDefault();

    const nombre = document.getElementById('nombre').value;
    const apellido = document.getElementById('apellido').value;
    const correo = document.getElementById('correo').value;
    const contrasena = document.getElementById('contrasena').value;

    if (!nombre || !apellido || !correo || !contrasena) {
        alert('Por favor, completa todos los campos.');
        return;
    }

    const confirmacion = confirm(`¿Deseas registrar a ${nombre} ${apellido}?`);
    if (confirmacion) {
        const nuevoUsuario = { nombre, apellido, correo };
        usuariosRegistrados.push(nuevoUsuario);
        alert('¡Registro exitoso!');

        seguirRegistrando = confirm('¿Deseas registrar otro usuario?');
        if (seguirRegistrando) {
            document.querySelector("form").reset();
        } else {
            mostrarUsuariosRegistrados();
        }
    } else {
        alert('Registro cancelado.');
    }
}

function mostrarUsuariosRegistrados() {
    const contenedor = document.getElementById('usuarios');
    contenedor.innerHTML = '';

    for (let i = 0; i < usuariosRegistrados.length; i++) {
        const u = usuariosRegistrados[i];
        const li = document.createElement('li');
        li.textContent = `${i + 1}. ${u.nombre} ${u.apellido} - ${u.correo}`;
        contenedor.appendChild(li);
    }

    localStorage.setItem('usuarios', JSON.stringify(usuariosRegistrados));
}

document.querySelector('form').addEventListener('submit', registrarUsuario);

window.addEventListener('DOMContentLoaded', () => {
    const guardados = localStorage.getItem('usuarios');
    if (guardados) {
        const usuarios = JSON.parse(guardados);
        usuariosRegistrados.push(...usuarios);
        mostrarUsuariosRegistrados();
    }
});
