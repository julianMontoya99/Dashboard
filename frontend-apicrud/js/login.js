//Variables globales

let usuarioInput = document.querySelector('#usuario-input');
let contraInput = document.querySelector('#contra-input');
let btnLogin = document.querySelector('.btn-user');

//agregar evento al boton
btnLogin.addEventListener('click', ()=> {
    //alert(`usuario: ${usuarioInput.value} contraseña: ${contraInput.value}`)
    let datos = validForm();
    getLogin(datos)
});

//funcion para validar datos del formulario
let validForm = ()=>{
    if (usuarioInput.value && contraInput.value){
        usuario = {
            'usuario': usuarioInput.value,
            'contrasena': contraInput.value
        };
        console.log(usuario)
        return usuario;
    }else{
        alert('Obligatorio escribir usuario y contraseña')
        return;
    }
};

//funcion para realizar el login
let getLogin = async(data)=>{
    try {
        let url = 'http://localhost:84/backend-apiCrud/login';
        let respuesta = await fetch(url, {
            method: 'POST', 
            headers: {
                'Content-type': 'application/json'
            },
            body: JSON.stringify(data)
        });
        if (respuesta.status == 401){
            alert('Usuario y/o contraseña incorrecta')
            return;
        };

        let datos = await respuesta.json();
        console.log(datos);
        localStorage.setItem('usuario', JSON.stringify(datos));
        alert(`Bienvenido: ${datos.nombre}`);
        //Guardar datos en el localStorage
        localStorage.setItem('usuario', JSON.stringify(usuario));
        location.href = 'index.html';

    } catch (error) {
        console.log(error);
    }
};