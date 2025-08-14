//Variables globales

let nameInput = document.querySelector('#productos-select');
let priceInput = document.querySelector('#precio-pro');
let stockInput = document.querySelector('#stock-pro');
let descripcionInput = document.querySelector('#des-pro');
let imagenInput = document.querySelector('#imagen-pro');
let btnCreate = document.querySelector('.btn-create');
let productUpdate;
let nameUser = document.querySelector('#nombre-usuario');
let btnLogout = document.querySelector('#btnLogout');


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

//Agregar un evento al boton del formulario
btnCreate.addEventListener('click', ()=>{
    /*  alert(`producto: ${nameInput.value}`) */
    let dataProduct = getDataProduct();
    sendDataProduct(dataProduct);
});

//Evento al navegador para comprobar si recargo la página
document.addEventListener('DOMContentLoaded',()=> {
    getUser();
    productUpdate = JSON.parse(localStorage.getItem('productEdit'));
    if (productUpdate != null){
        updateDataProduct();
    }
} );

//Funcion para validar el formulario y obtener los datos del formulario
let getDataProduct = ()=>{
    //validar formulario
    let product;
    if (nameInput.value && priceInput.value && stockInput.value && descripcionInput.value && imagenInput.src) {
        product = {
            nombre: nameInput.value,
            descripcion: descripcionInput.value,
            precio: priceInput.value,
            stock: stockInput.value,
            imagen: imagenInput.src
        }
        precioInput.value = '';
        descripcionInput = '';
        stockInput.value = '';
        imagenInput.value = 'https://m.media-amazon.com/images/I/61XV8PihCwL._SY250_.jpg';
        console.log(product);
    }else{
        alert('Todos los campos son obligatorios')
    }

    return product;
}

let sendDataProduct = async(data) => {
    let url = 'http://localhost:84/backend-apiCrud/productos';
    try {
        let respuesta = await fetch(url, {
            method: 'POST',
            headers:{
                'Content-type': 'application/json'
            },
            body: JSON.stringify(data)
        });
        if (respuesta.status === 406){
            alert('Los datos enviados no son admitidos');
        }else{
            let mensaje = await respuesta.json();
            alert(mensaje.message);
            location.href = '../listado-pro.html'
        }
    } catch (error) {
        console.log(error);
    }
}

//funcion para editar el producto
let updateDataProduct = ()=>{
    //agregar datos a editar en los campos del formulario
    nameInput.value = productUpdate.nombre;
    precioInput.value = productUpdate.precio;
    stockInput.value = productUpdate.stock;
    descripcionInput.value = productUpdate.descripcion;
    imagenInput.src = productUpdate.imagen;
    let product;

    //Alternar el boton crear y editar
    let btnEdit = document.querySelector('.btn-update');
    btnCreate.classList.toggle('d-none');
    btnEdit.classList.toggle('d-none');

    //agregar evento al boton editar
    btnEdit.addEventListener('click', ()=>{
        //alert('probando')
        product = {
            id: productUpdate.id,
            nombre: nameInput.value,
            descripcion: descripcionInput.value,
            precio: priceInput.value,
            stock: stockInput.value,
            imagen: imagenInput.src
        };
        //Borrar info de localStorage
        localStorage.removeItem('productEdit');
        //Pasar los datos del producto a la funcion
        sendUpdateProduct(product);
    });

};

//funcion para realizar la peticion al servidor 
let sendUpdateProduct = async (pro)=>{
    let url = 'http://localhost:84/backend-apiCrud/productos';
    try {
        let respuesta = await fetch(url, {
            method: 'PUT',
            headers:{
                'Content-type': 'application/json'
            },
            body: JSON.stringify(pro)
        });
        if (respuesta.status === 406){
            alert('Los datos enviados no son admitidos');
        }else{
            let mensaje = await respuesta.json();
            alert(mensaje.message);
            location.href = '../listado-pro.html'
        }
    } catch (error) {
        console.log(error);
    }
};
