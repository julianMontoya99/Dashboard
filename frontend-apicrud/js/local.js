// Variables 

let nameUser = document.querySelector('#nombre-usuario');
let btnLogout = document.querySelector('#btnLogout');

document.addEventListener('DOMContentLoaded', ()=>{
    getUser();
});

//Funcion para poner el nombre
let getUser = () => {
    let user = JSON.parse(localStorage.getItem('usuario'));
    nameUser.textContent = user.usuario;
};

// Evento para el boton LogOut
btnLogout.addEventListener('click', ()=>{
    localStorage.removeItem('usuario');
    location.href = '../login.html';
});
