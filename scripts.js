/*=========================================================
                    DISTOPIA
              SISTEMA GENERAL DE TIENDA
=========================================================*/


/*=========================================================
                    RECOMENDACIÓN
=========================================================*/

const recomendacion = document.getElementById("recomendacionFlotante");

let temporizador;

if(recomendacion){

    window.addEventListener("scroll", () => {

        if(window.scrollY > 600){

            recomendacion.classList.add("mostrar");

            clearTimeout(temporizador);

            temporizador = setTimeout(() => {

                recomendacion.classList.remove("mostrar");

            }, 5000);

        }

    });

}


/*=========================================================
                    VARIABLES CARRITO
=========================================================*/

let carrito = [];

try{

    carrito = JSON.parse(localStorage.getItem("carrito")) || [];

}catch(error){

    carrito = [];

    localStorage.removeItem("carrito");

}


/*=========================================================
                    ELEMENTOS HTML
=========================================================*/

const listaCarrito =
    document.getElementById("listaCarrito");

const contadorCarrito =
    document.getElementById("contadorCarrito");

const subtotalHTML =
    document.getElementById("subtotal");

const descuentoHTML =
    document.getElementById("descuento");

const envioHTML =
    document.getElementById("valorEnvio");

const totalHTML =
    document.getElementById("totalCompra");

const abrirCarrito =
    document.getElementById("abrirCarrito");

const cerrarCarrito =
    document.getElementById("cerrarCarrito");

const carritoLateral =
    document.getElementById("carrito");

const overlay =
    document.getElementById("overlayCarrito");


/*=========================================================
                    DESCUENTOS
=========================================================*/
let descuentoAplicado = 0;


/*=========================================================
                    ENVÍO GRATIS
=========================================================*/

let costoEnvio = 0;


/*=========================================================
                    ABRIR CARRITO
=========================================================*/

function abrirCarritoFuncion(){

    if(carritoLateral){

        carritoLateral.classList.add("activo");

    }

    if(overlay){

        overlay.classList.add("mostrar");

    }

}


if(abrirCarrito){

    abrirCarrito.addEventListener("click", abrirCarritoFuncion);

}


/*=========================================================
                    CERRAR CARRITO
=========================================================*/

function cerrarCarritoFuncion(){

    if(carritoLateral){

        carritoLateral.classList.remove("activo");

    }

    if(overlay){

        overlay.classList.remove("mostrar");

    }

}


if(cerrarCarrito){

    cerrarCarrito.addEventListener(
        "click",
        cerrarCarritoFuncion
    );

}


if(overlay){

    overlay.addEventListener(
        "click",
        cerrarCarritoFuncion
    );

}


/*=========================================================
                    GUARDAR CARRITO
=========================================================*/

function guardarCarrito(){

    localStorage.setItem(
        "carrito",
        JSON.stringify(carrito)
    );

}


/*=========================================================
                    CONTADOR
=========================================================*/

function actualizarContador(){

    const cantidadTotal = carrito.reduce(

        (total, producto) => {

            return total + Number(producto.cantidad || 0);

        },

        0

    );

    if(contadorCarrito){

        contadorCarrito.textContent =
            cantidadTotal;

    }

}


/*=========================================================
                    FORMATO PESOS
=========================================================*/

function formato(numero){

    return Number(numero || 0).toLocaleString(
        "es-CO",
        {
            style:"currency",
            currency:"COP",
            maximumFractionDigits:0
        }
    );

}


/*=========================================================
                    CALCULAR SUBTOTAL
=========================================================*/

function obtenerSubtotal(){

    return carrito.reduce(

        (total, producto) => {

            return total +
                Number(producto.precio || 0) *
                Number(producto.cantidad || 0);

        },

        0

    );

}


/*=========================================================
                    CALCULAR TOTAL
=========================================================*/

function calcularTotal(){

    const subtotal =
        obtenerSubtotal();

    const descuento =
        subtotal * descuentoAplicado;

    const total =
        Math.max(
            0,
            subtotal - descuento + costoEnvio
        );


    if(subtotalHTML){

        subtotalHTML.textContent =
            formato(subtotal);

    }


    if(descuentoHTML){

        descuentoHTML.textContent =
            formato(descuento);

    }


    if(envioHTML){

        envioHTML.textContent =
            "GRATIS";

    }


    if(totalHTML){

        totalHTML.textContent =
            formato(total);

    }

}


/*=========================================================
                    RENDER CARRITO
=========================================================*/

function renderCarrito(){

    if(!listaCarrito){

        actualizarContador();

        return;

    }


    listaCarrito.innerHTML = "";


    /*---------------------------------------
            CARRITO VACÍO
    ---------------------------------------*/

    if(carrito.length === 0){

        listaCarrito.innerHTML = `

            <div class="carrito-vacio">

                <h3>Tu carrito está vacío</h3>

                <p>
                    Agrega productos para comenzar
                    tu compra.
                </p>

            </div>

        `;


        if(subtotalHTML){

            subtotalHTML.textContent =
                formato(0);

        }


        if(descuentoHTML){

            descuentoHTML.textContent =
                formato(0);

        }


        if(envioHTML){

            envioHTML.textContent =
                "GRATIS";

        }


        if(totalHTML){

            totalHTML.textContent =
                formato(0);

        }


        actualizarContador();

        return;

    }


    /*---------------------------------------
            PRODUCTOS
    ---------------------------------------*/

    carrito.forEach(producto => {

        const cantidad =
            Number(producto.cantidad || 1);

        const precio =
            Number(producto.precio || 0);


        listaCarrito.insertAdjacentHTML(
            "beforeend",
            `

            <article
                class="item-carrito"
                data-id="${producto.id}"
            >

                <img
                    src="${producto.imagen}"
                    alt="${producto.nombre}"
                >

                <div class="info-item">

                    <h4>
                        ${producto.nombre}
                    </h4>

                    <small>
                        ${producto.color || "Negro"}
                        •
                        ${producto.talla || "M"}
                    </small>

                    <p>
                        ${formato(precio)}
                    </p>

                    <div class="cantidad">

                        <button
                            type="button"
                            class="restar"
                            data-id="${producto.id}"
                            aria-label="Disminuir cantidad"
                        >
                            −
                        </button>

                        <span>
                            ${cantidad}
                        </span>

                        <button
                            type="button"
                            class="sumar"
                            data-id="${producto.id}"
                            aria-label="Aumentar cantidad"
                        >
                            +
                        </button>

                    </div>

                </div>

                <button
                    type="button"
                    class="eliminar"
                    data-id="${producto.id}"
                    aria-label="Eliminar producto"
                >

                    <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                    >

                        <path
                            d="M3 6H21"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                        />

                        <path
                            d="M8 6V4H16V6"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                        />

                        <path
                            d="M19 6L18 20H6L5 6"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linejoin="round"
                        />

                    </svg>

                </button>

            </article>

            `
        );

    });


    calcularTotal();

    actualizarContador();

}


/*=========================================================
                EVENTOS DEL CARRITO
        USAMOS DELEGACIÓN DE EVENTOS
=========================================================*/

if(listaCarrito){

    listaCarrito.addEventListener(
        "click",
        function(e){

            const boton =
                e.target.closest("button");

            if(!boton) return;


            const id =
                boton.dataset.id;

            if(!id) return;


            /*-------------------------------
                    SUMAR
            -------------------------------*/

            if(boton.classList.contains("sumar")){

                aumentar(id);

                return;

            }


            /*-------------------------------
                    RESTAR
            -------------------------------*/

            if(boton.classList.contains("restar")){

                disminuir(id);

                return;

            }


            /*-------------------------------
                    ELIMINAR
            -------------------------------*/

            if(boton.classList.contains("eliminar")){

                eliminar(id);

                return;

            }

        }
    );

}


/*=========================================================
                    AUMENTAR
=========================================================*/

function aumentar(id){

    const producto =
        carrito.find(
            item => String(item.id) === String(id)
        );


    if(!producto) return;


    producto.cantidad =
        Number(producto.cantidad || 0) + 1;


    guardarCarrito();

    renderCarrito();

}


/*=========================================================
                    DISMINUIR
=========================================================*/

function disminuir(id){

    const producto =
        carrito.find(
            item => String(item.id) === String(id)
        );


    if(!producto) return;


    producto.cantidad =
        Number(producto.cantidad || 0) - 1;


    if(producto.cantidad <= 0){

        carrito =
            carrito.filter(
                item =>
                    String(item.id) !== String(id)
            );

    }


    guardarCarrito();

    renderCarrito();

}


/*=========================================================
                    ELIMINAR
=========================================================*/

function eliminar(id){

    carrito =
        carrito.filter(
            item =>
                String(item.id) !== String(id)
        );


    guardarCarrito();

    renderCarrito();

}


/*=========================================================
                    VACIAR CARRITO
=========================================================*/

const vaciarCarrito =
    document.getElementById("vaciarCarrito");


if(vaciarCarrito){

    vaciarCarrito.addEventListener(
        "click",
        function(){

            carrito = [];

            descuentoAplicado = 0;

            localStorage.removeItem("carrito");

            localStorage.removeItem("descuento");

            renderCarrito();

        }
    );

}


/*=========================================================
                    CÓDIGOS DESCUENTO
=========================================================*/

const aplicarBtn =
    document.getElementById("aplicarDescuento");

const inputCodigo =
    document.getElementById("codigoDescuento");

const mensajeDescuento =
    document.getElementById("mensajeDescuento");


if(aplicarBtn){

    aplicarBtn.addEventListener(
        "click",
        function(){

            const codigo =
                inputCodigo
                    ? inputCodigo.value
                        .trim()
                        .toUpperCase()
                    : "";


            descuentoAplicado = 0;


            /*-------------------------------
                    DISTOPIA10
            -------------------------------*/

            if(codigo === "DISTOPIA10"){

                descuentoAplicado = 0.10;

                if(mensajeDescuento){

                    mensajeDescuento.textContent =
                        "✔ Descuento del 10% aplicado";

                    mensajeDescuento.style.color =
                        "#16a34a";

                }

            }


            /*-------------------------------
                    PREMIUM20
            -------------------------------*/

            else if(codigo === "PREMIUM20"){

                descuentoAplicado = 0.20;

                if(mensajeDescuento){

                    mensajeDescuento.textContent =
                        "✔ Descuento del 20% aplicado";

                    mensajeDescuento.style.color =
                        "#16a34a";

                }

            }


            /*-------------------------------
                    NEWDROP15
            -------------------------------*/

            else if(codigo === "NEWDROP15"){

                descuentoAplicado = 0.15;

                if(mensajeDescuento){

                    mensajeDescuento.textContent =
                        "✔ Descuento del 15% aplicado";

                    mensajeDescuento.style.color =
                        "#16a34a";

                }

            }


            /*-------------------------------
                    ENVIOFREE
            -------------------------------*/

            else if(codigo === "ENVIOFREE"){

                costoEnvio = 0;

                if(mensajeDescuento){

                    mensajeDescuento.textContent =
                        "✔ Envío gratis aplicado";

                    mensajeDescuento.style.color =
                        "#16a34a";

                }

            }


            /*-------------------------------
                    CÓDIGO INVÁLIDO
            -------------------------------*/

            else{

                if(mensajeDescuento){

                    mensajeDescuento.textContent =
                        codigo === ""
                        ? ""
                        : "✖ Código inválido";

                    mensajeDescuento.style.color =
                        "#b30000";

                }

            }


            localStorage.setItem(
                "descuento",
                descuentoAplicado
            );


            calcularTotal();

        }
    );

}

/*=========================================================
                BOTONES COMPRAR PRODUCTOS
=========================================================*/

/*
    Usamos delegación de eventos.

    Esto hace que los botones funcionen aunque
    el contenido de los productos cambie.
*/

document.addEventListener("click", function(e){

    const boton = e.target.closest(
        ".agregar-carrito, .btn-comprar"
    );

    if(!boton) return;

    e.preventDefault();
    e.stopPropagation();


    const productoHTML =
        boton.closest(".card-producto");


    if(!productoHTML){

        console.error(
            "No se encontró .card-producto"
        );

        return;

    }


    agregarProductoDesdeHTML(productoHTML);

});


/*=========================================================
            OBTENER PRODUCTO DESDE LA TARJETA
=========================================================*/

function agregarProductoDesdeHTML(productoHTML){

    const id =
        productoHTML.dataset.id;


    const nombre =
        productoHTML.dataset.nombre;


    const precio =
        Number(
            productoHTML.dataset.precio
        );


    const imagen =
        productoHTML.dataset.imagen;


    const talla =
        productoHTML.dataset.talla || "M";


    const color =
        productoHTML.dataset.color || "Negro";


    const stock =
        Number(
            productoHTML.dataset.stock || 999
        );


    console.log(
        "Producto seleccionado:",
        nombre
    );


    /*
        Verificamos que todos los datos
        realmente existan.
    */

    if(!id){

        console.error(
            "El producto no tiene data-id"
        );

        return;

    }


    if(!nombre){

        console.error(
            "El producto no tiene data-nombre"
        );

        return;

    }


    if(!precio){

        console.error(
            "El producto no tiene data-precio"
        );

        return;

    }


    /*=====================================================
                    BUSCAR PRODUCTO
    =====================================================*/

    const productoExistente =
        carrito.find(
            producto =>
                String(producto.id) ===
                String(id) &&

                producto.talla === talla &&

                producto.color === color
        );


    /*=====================================================
                SI YA EXISTE
    =====================================================*/

    if(productoExistente){

        /*
            Verificar stock
        */

        if(
            productoExistente.cantidad >=
            stock
        ){

            alert(
                "No hay más unidades disponibles de este producto."
            );

            return;

        }


        productoExistente.cantidad++;

    }


    /*=====================================================
                SI ES NUEVO
    =====================================================*/

    else{

        carrito.push({

            id: String(id),

            nombre: nombre,

            precio: precio,

            imagen: imagen,

            talla: talla,

            color: color,

            cantidad: 1,

            stock: stock

        });

    }


    /*=====================================================
                    GUARDAR
    =====================================================*/

    guardarCarrito();


    /*=====================================================
                    ACTUALIZAR
    =====================================================*/

    renderCarrito();


    actualizarContador();


    /*=====================================================
                ABRIR CARRITO
    =====================================================*/

    abrirCarritoFuncion();


    /*=====================================================
                    MENSAJE
    =====================================================*/

    if(toast){

        toast.classList.add(
            "activo"
        );


        setTimeout(
            function(){

                toast.classList.remove(
                    "activo"
                );

            },
            2500
        );

    }

}


/*=========================================================
                    MODAL PRODUCTO
=========================================================*/

const modal =
    document.getElementById("modalProducto");

const modalImagen =
    document.getElementById("modalImagen");

const modalNombre =
    document.getElementById("modalNombre");

const modalPrecio =
    document.getElementById("modalPrecio");

const cerrarModal =
    document.getElementById("cerrarModal");

const confirmarAgregar =
    document.getElementById("confirmarAgregar");

const toast =
    document.getElementById("toast");

const cantidadModalHTML =
    document.getElementById("cantidadModal");

const masCantidad =
    document.getElementById("masCantidad");

const menosCantidad =
    document.getElementById("menosCantidad");


let productoSeleccionado = null;

let cantidadModal = 1;

let tallaSeleccionada = "M";

let colorSeleccionado = "Negro";


/*=========================================================
                    ABRIR MODAL
=========================================================*/

function abrirModalProducto(card){

    if(!card) return;


    const nombre =
        card.dataset.nombre ||
        card.querySelector("h3")?.textContent.trim() ||
        "Producto";


    const precio =
        Number(card.dataset.precio) || 0;


    const imagen =
        card.dataset.imagen ||
        card.querySelector("img")?.src ||
        "";


    const id =
        card.dataset.id ||
        nombre;


    productoSeleccionado = {

        id: String(id),

        nombre: nombre,

        precio: precio,

        imagen: imagen,

        talla: "M",

        color: "Negro",

        cantidad: 1

    };


    cantidadModal = 1;

    tallaSeleccionada = "M";

    colorSeleccionado = "Negro";


    if(cantidadModalHTML){

        cantidadModalHTML.textContent = "1";

    }


    if(modalImagen){

        modalImagen.src = imagen;

    }


    if(modalNombre){

        modalNombre.textContent = nombre;

    }


    if(modalPrecio){

        modalPrecio.textContent =
            formato(precio);

    }


    if(modal){

        modal.classList.add("activo");

    }

}

/*=========================================================
                    CERRAR MODAL
=========================================================*/

if(cerrarModal){

    cerrarModal.addEventListener(
        "click",
        function(){

            if(modal){

                modal.classList.remove(
                    "activo"
                );

            }

        }
    );

}


if(modal){

    modal.addEventListener(
        "click",
        function(e){

            if(e.target === modal){

                modal.classList.remove(
                    "activo"
                );

            }

        }
    );

}


/*=========================================================
                    TALLAS
=========================================================*/

document.querySelectorAll(
    ".btn-talla"
).forEach(btn => {

    btn.addEventListener(
        "click",
        function(){

            document.querySelectorAll(
                ".btn-talla"
            ).forEach(item => {

                item.classList.remove(
                    "activo"
                );

            });


            this.classList.add(
                "activo"
            );


            tallaSeleccionada =
                this.textContent.trim();

        }
    );

});


/*=========================================================
                    COLORES
=========================================================*/

document.querySelectorAll(
    ".btn-color"
).forEach(btn => {

    btn.addEventListener(
        "click",
        function(){

            document.querySelectorAll(
                ".btn-color"
            ).forEach(item => {

                item.classList.remove(
                    "activo"
                );

            });


            this.classList.add(
                "activo"
            );


            if(
                this.classList.contains(
                    "blanco"
                )
            ){

                colorSeleccionado =
                    "Blanco";

            }

            else if(
                this.classList.contains(
                    "negro"
                )
            ){

                colorSeleccionado =
                    "Negro";

            }

            else{

                colorSeleccionado =
                    "Color seleccionado";

            }

        }
    );

});


/*=========================================================
                CANTIDAD DEL MODAL
=========================================================*/

if(masCantidad){

    masCantidad.addEventListener(
        "click",
        function(){

            cantidadModal++;

            if(cantidadModalHTML){

                cantidadModalHTML.textContent =
                    cantidadModal;

            }

        }
    );

}


if(menosCantidad){

    menosCantidad.addEventListener(
        "click",
        function(){

            if(cantidadModal > 1){

                cantidadModal--;

            }


            if(cantidadModalHTML){

                cantidadModalHTML.textContent =
                    cantidadModal;

            }

        }
    );

}


/*=========================================================
                CONFIRMAR PRODUCTO
=========================================================*/

if(confirmarAgregar){

    confirmarAgregar.addEventListener(
        "click",
        function(){

            if(!productoSeleccionado){

                return;

            }


            productoSeleccionado.talla =
                tallaSeleccionada;

            productoSeleccionado.color =
                colorSeleccionado;

            productoSeleccionado.cantidad =
                cantidadModal;


            const existe =
                carrito.find(
                    producto =>
                        String(producto.id) ===
                        String(
                            productoSeleccionado.id
                        ) &&
                        producto.talla ===
                        productoSeleccionado.talla &&
                        producto.color ===
                        productoSeleccionado.color
                );


            if(existe){

                existe.cantidad +=
                    cantidadModal;

            }

            else{

                carrito.push(
                    productoSeleccionado
                );

            }


            guardarCarrito();

            renderCarrito();


            /*-----------------------------------
                    CERRAR MODAL
            -----------------------------------*/

            if(modal){

                modal.classList.remove(
                    "activo"
                );

            }


            /*-----------------------------------
                    ABRIR CARRITO
            -----------------------------------*/

            abrirCarritoFuncion();


            /*-----------------------------------
                    TOAST
            -----------------------------------*/

            if(toast){

                toast.classList.add(
                    "activo"
                );


                setTimeout(
                    function(){

                        toast.classList.remove(
                            "activo"
                        );

                    },
                    2500
                );

            }

        }
    );

}


/*=========================================================
                CONTINUAR COMPRA
=========================================================*/

const finalizar =
    document.getElementById(
        "finalizarCompra"
    );


if(finalizar){

    finalizar.addEventListener(
        "click",
        function(){

            if(carrito.length === 0){

                alert(
                    "Tu carrito está vacío."
                );

                return;

            }


            /* Guardamos información
               para checkout */

            localStorage.setItem(
                "carrito",
                JSON.stringify(carrito)
            );


            localStorage.setItem(
                "descuento",
                descuentoAplicado
            );


            localStorage.setItem(
                "envio",
                "0"
            );


            window.location.href =
                "checkout.html";

        }
    );

}


/*=========================================================
                    CARGA INICIAL
=========================================================*/

renderCarrito();

actualizarContador();

calcularTotal();






/* =========================================================
                ELEMENTOS
========================================================= */

const usuarioBtn =
    document.getElementById("usuarioBtn");

const modalUsuario =
    document.getElementById("modalUsuario");

const cerrarUsuario =
    document.getElementById("cerrarUsuario");

const formRegistro =
    document.getElementById("formRegistro");

const formLogin =
    document.getElementById("formLogin");

const registroUsuario =
    document.getElementById("registroUsuario");

const loginUsuario =
    document.getElementById("loginUsuario");

const cuentaUsuario =
    document.getElementById("cuentaUsuario");

const mostrarLogin =
    document.getElementById("mostrarLogin");

const mostrarRegistro =
    document.getElementById("mostrarRegistro");

const cerrarSesion =
    document.getElementById("cerrarSesion");

const mensajeRegistro =
    document.getElementById("mensajeRegistro");

const mensajeLogin =
    document.getElementById("mensajeLogin");

const nombreUsuario =
    document.getElementById("nombreUsuario");

const correoUsuario =
    document.getElementById("correoUsuario");


/* =========================================================
                ABRIR USUARIO
========================================================= */

if(usuarioBtn){

    usuarioBtn.addEventListener(
        "click",
        function(e){

            e.preventDefault();

            mostrarEstadoUsuario();

            if(modalUsuario){

                modalUsuario.classList.add(
                    "activo"
                );

            }

        }
    );

}


/* =========================================================
                CERRAR USUARIO
========================================================= */

if(cerrarUsuario){

    cerrarUsuario.addEventListener(
        "click",
        function(){

            if(modalUsuario){

                modalUsuario.classList.remove(
                    "activo"
                );

            }

        }
    );

}


/* =========================================================
            CERRAR AL HACER CLICK AFUERA
========================================================= */

if(modalUsuario){

    modalUsuario.addEventListener(
        "click",
        function(e){

            if(e.target === modalUsuario){

                modalUsuario.classList.remove(
                    "activo"
                );

            }

        }
    );

}


/* =========================================================
                MOSTRAR LOGIN
========================================================= */

if(mostrarLogin){

    mostrarLogin.addEventListener(
        "click",
        function(){

            registroUsuario.style.display =
                "none";

            loginUsuario.style.display =
                "block";

            mensajeLogin.textContent = "";

        }
    );

}


/* =========================================================
                MOSTRAR REGISTRO
========================================================= */

if(mostrarRegistro){

    mostrarRegistro.addEventListener(
        "click",
        function(){

            loginUsuario.style.display =
                "none";

            registroUsuario.style.display =
                "block";

            mensajeRegistro.textContent = "";

        }
    );

}


/* =========================================================
                    REGISTRO
========================================================= */

if(formRegistro){

    formRegistro.addEventListener(
        "submit",
        function(e){

            e.preventDefault();


            const nombre =
                document
                .getElementById("registroNombre")
                .value
                .trim();


            const correo =
                document
                .getElementById("registroCorreo")
                .value
                .trim()
                .toLowerCase();


            const password =
                document
                .getElementById("registroPassword")
                .value;


            /* Validación */

            if(
                !nombre ||
                !correo ||
                !password
            ){

                mensajeRegistro.textContent =
                    "Completa todos los campos.";

                mensajeRegistro.style.color =
                    "#b30000";

                return;

            }


            /* Obtener usuarios */

            let usuarios = [];

            try{

                usuarios =
                    JSON.parse(
                        localStorage.getItem(
                            "usuariosDistopia"
                        )
                    ) || [];

            }catch(error){

                usuarios = [];

            }


            /* Comprobar correo */

            const usuarioExiste =
                usuarios.some(
                    usuario =>
                        usuario.correo === correo
                );


            if(usuarioExiste){

                mensajeRegistro.textContent =
                    "Este correo ya está registrado.";

                mensajeRegistro.style.color =
                    "#b30000";

                return;

            }


            /* Crear usuario */

            const nuevoUsuario = {

                id:
                    Date.now(),

                nombre:
                    nombre,

                correo:
                    correo,

                password:
                    password

            };


            usuarios.push(
                nuevoUsuario
            );


            /* Guardar usuarios */

            localStorage.setItem(
                "usuariosDistopia",
                JSON.stringify(
                    usuarios
                )
            );


            /* Iniciar sesión */

            localStorage.setItem(
                "usuarioActivoDistopia",
                JSON.stringify(
                    nuevoUsuario
                )
            );


            mensajeRegistro.textContent =
                "¡Cuenta creada correctamente!";

            mensajeRegistro.style.color =
                "#16803c";


            formRegistro.reset();


            /* Actualizar estado */

            setTimeout(
                function(){

                    mostrarEstadoUsuario();

                },
                700
            );

        }
    );

}


/* =========================================================
                    LOGIN
========================================================= */

if(formLogin){

    formLogin.addEventListener(
        "submit",
        function(e){

            e.preventDefault();


            const correo =
                document
                .getElementById("loginCorreo")
                .value
                .trim()
                .toLowerCase();


            const password =
                document
                .getElementById("loginPassword")
                .value;


            let usuarios = [];

            try{

                usuarios =
                    JSON.parse(
                        localStorage.getItem(
                            "usuariosDistopia"
                        )
                    ) || [];

            }catch(error){

                usuarios = [];

            }


            /* Buscar usuario */

            const usuarioEncontrado =
                usuarios.find(
                    usuario =>
                        usuario.correo === correo &&
                        usuario.password === password
                );


            if(!usuarioEncontrado){

                mensajeLogin.textContent =
                    "Correo o contraseña incorrectos.";

                mensajeLogin.style.color =
                    "#b30000";

                return;

            }


            /* Guardar sesión */

            localStorage.setItem(
                "usuarioActivoDistopia",
                JSON.stringify(
                    usuarioEncontrado
                )
            );


            mensajeLogin.textContent =
                "¡Inicio de sesión correcto!";

            mensajeLogin.style.color =
                "#16803c";


            formLogin.reset();


            setTimeout(
                function(){

                    mostrarEstadoUsuario();

                },
                500
            );

        }
    );

}


/* =========================================================
                MOSTRAR ESTADO
========================================================= */

function mostrarEstadoUsuario(){

    let usuarioActivo = null;


    try{

        usuarioActivo =
            JSON.parse(
                localStorage.getItem(
                    "usuarioActivoDistopia"
                )
            );

    }catch(error){

        usuarioActivo = null;

    }


    /* No hay sesión */

    if(!usuarioActivo){

        registroUsuario.style.display =
            "block";

        loginUsuario.style.display =
            "none";

        cuentaUsuario.style.display =
            "none";

        return;

    }


    /* Hay sesión */

    registroUsuario.style.display =
        "none";

    loginUsuario.style.display =
        "none";

    cuentaUsuario.style.display =
        "block";


    if(nombreUsuario){

        nombreUsuario.textContent =
            usuarioActivo.nombre;

    }


    if(correoUsuario){

        correoUsuario.textContent =
            usuarioActivo.correo;

    }

}


/* =========================================================
                    CERRAR SESIÓN
========================================================= */

if(cerrarSesion){

    cerrarSesion.addEventListener(
        "click",
        function(){

            localStorage.removeItem(
                "usuarioActivoDistopia"
            );


            mostrarEstadoUsuario();

        }
    );

}


/* =========================================================
                COMPROBAR SESIÓN
========================================================= */

mostrarEstadoUsuario();

/* =========================================================
                    BUSCADOR DISTOPIA
========================================================= */

const abrirBuscador = document.getElementById("abrirBuscador");
const buscadorPanel = document.getElementById("buscadorPanel");
const cerrarBusqueda = document.getElementById("cerrarBusqueda");
const buscador = document.getElementById("buscador");


/* =========================================================
                    ABRIR BUSCADOR
========================================================= */

if (abrirBuscador && buscadorPanel) {

    abrirBuscador.addEventListener("click", function(event) {

        event.preventDefault();

        buscadorPanel.classList.toggle("activo");

        if (buscadorPanel.classList.contains("activo")) {

            buscador.focus();

        }

    });

}


/* =========================================================
                    CERRAR BUSCADOR
========================================================= */

if (cerrarBusqueda) {

    cerrarBusqueda.addEventListener("click", function() {

        buscadorPanel.classList.remove("activo");

        buscador.value = "";

    });

}

/* =====================================================
                BUSCADOR GENERAL DISTOPIA
===================================================== */

if (buscador) {

    buscador.addEventListener("input", async function() {

        const texto =
            buscador.value
                .trim()
                .toLowerCase()
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "");


        const resultados =
            document.getElementById(
                "resultadosBusqueda"
            );


        if (!resultados) {
            return;
        }


        resultados.innerHTML = "";


        /* =============================================
                    SIN TEXTO
        ============================================= */

        if (texto === "") {

            resultados.classList.remove(
                "mostrar"
            );

            return;

        }


        /* =============================================
                PÁGINAS DONDE HAY PRODUCTOS
        ============================================= */

        const paginas = [
            "index.html",
            "nueva-coleccion.html",
            "mujeres.html",
            "hombres.html",
            "accesorios.html"
        ];


        const paginaActual =
            window.location.pathname
                .split("/")
                .pop();


        let productosEncontrados = [];


        /* =============================================
                BUSCAR EN CADA PÁGINA
        ============================================= */

        for (const pagina of paginas) {

            try {

                const respuesta =
                    await fetch(pagina);


                if (!respuesta.ok) {
                    continue;
                }


                const html =
                    await respuesta.text();


                const documento =
                    new DOMParser()
                        .parseFromString(
                            html,
                            "text/html"
                        );


                const productos =
                    documento.querySelectorAll(
                        ".card-producto"
                    );


                productos.forEach(
                    function(producto) {

                        /* -------------------------
                            NOMBRE
                        ------------------------- */

                        const titulo =
                            producto.querySelector(
                                ".info-producto h3"
                            );


                        const nombre =
                            producto.dataset.nombre ||
                            (
                                titulo
                                ? titulo.textContent
                                : ""
                            )
                            .trim();


                        /* -------------------------
                            CONTENIDO COMPLETO
                        ------------------------- */

                        const contenido =
                            producto.textContent
                                .toLowerCase()
                                .normalize("NFD")
                                .replace(
                                    /[\u0300-\u036f]/g,
                                    ""
                                );


                        const nombreNormalizado =
                            nombre
                                .toLowerCase()
                                .normalize("NFD")
                                .replace(
                                    /[\u0300-\u036f]/g,
                                    ""
                                );


                        /* -------------------------
                            COMPROBAR COINCIDENCIA
                        ------------------------- */

                        if (
                            nombreNormalizado
                                .includes(texto) ||

                            contenido
                                .includes(texto)
                        ) {

                            const precio =
                                producto.dataset.precio ||
                                (
                                    producto.querySelector(
                                        ".precio"
                                    )
                                    ? producto
                                        .querySelector(
                                            ".precio"
                                        )
                                        .textContent
                                        .replace(
                                            /[^\d]/g,
                                            ""
                                        )
                                    : "0"
                                );


                            const imagen =
                                producto.dataset.imagen ||
                                (
                                    producto.querySelector(
                                        ".img-principal"
                                    )
                                    ? producto
                                        .querySelector(
                                            ".img-principal"
                                        )
                                        .getAttribute(
                                            "src"
                                        )
                                    : ""
                                );


                            productosEncontrados.push({

                                nombre:
                                    nombre,

                                precio:
                                    precio,

                                imagen:
                                    imagen,

                                pagina:
                                    pagina,

                                paginaActual:
                                    pagina === paginaActual

                            });

                        }

                    }
                );

            }

            catch(error) {

                console.error(
                    "Error buscando en:",
                    pagina,
                    error
                );

            }

        }


        /* =============================================
                ELIMINAR DUPLICADOS
        ============================================= */

        productosEncontrados =
            productosEncontrados.filter(
                function(producto, indice, array) {

                    return indice ===
                        array.findIndex(
                            function(item) {

                                return (
                                    item.nombre
                                    .toLowerCase() ===
                                    producto.nombre
                                    .toLowerCase()
                                );

                            }
                        );

                }
            );


        /* =============================================
                MÁXIMO 8 RESULTADOS
        ============================================= */

        productosEncontrados =
            productosEncontrados.slice(
                0,
                8
            );


        /* =============================================
                MOSTRAR RESULTADOS
        ============================================= */

        if (
            productosEncontrados.length === 0
        ) {

            resultados.innerHTML = `

                <div class="sin-resultados">

                    No encontramos productos

                </div>

            `;

            resultados.classList.add(
                "mostrar"
            );

            return;

        }


        productosEncontrados.forEach(
            function(producto) {

                const resultado =
                    document.createElement(
                        "div"
                    );


                resultado.className =
                    "resultado-busqueda";


                resultado.innerHTML = `

                    <img
                        src="${producto.imagen}"
                        alt="${producto.nombre}"
                    >

                    <div class="resultado-info">

                        <strong>
                            ${producto.nombre}
                        </strong>

                        <span>
                            ${formato(producto.precio)}
                        </span>

                    </div>

                `;


                /* =====================================
                        AL HACER CLICK
                ===================================== */

                resultado.addEventListener(
                    "click",
                    function() {

                        /*
                            Si el producto está
                            en la página actual,
                            hacemos scroll.
                        */

                        if (
                            producto.paginaActual
                        ) {

                            const productoActual =
                                Array.from(
                                    document.querySelectorAll(
                                        ".card-producto"
                                    )
                                ).find(
                                    function(card) {

                                        const titulo =
                                            card.querySelector(
                                                ".info-producto h3"
                                            );


                                        const nombre =
                                            card.dataset.nombre ||
                                            (
                                                titulo
                                                ? titulo.textContent
                                                : ""
                                            )
                                            .trim();


                                        return (
                                            nombre
                                                .toLowerCase() ===
                                            producto.nombre
                                                .toLowerCase()
                                        );

                                    }
                                );


                            if (
                                productoActual
                            ) {

                                productoActual
                                    .scrollIntoView({
                                        behavior:
                                            "smooth",
                                        block:
                                            "center"
                                    });

                            }

                        }

                        /*
                            Si está en otra página,
                            navegamos hasta ella.
                        */

                        else {

                            window.location.href =
                                producto.pagina;

                        }


                        /* Cerrar buscador */

                        buscadorPanel
                            .classList
                            .remove(
                                "activo"
                            );


                        buscador.value = "";

                        resultados.innerHTML = "";

                        resultados.classList.remove(
                            "mostrar"
                        );

                    }
                );


                resultados.appendChild(
                    resultado
                );

            }
        );


        resultados.classList.add(
            "mostrar"
        );

    });

}

/* =========================================
   FEEDBACK AUTOMÁTICO
========================================= */

const feedback = document.querySelector(".feedback");

let feedbackTimer;

function iniciarFeedback() {

    clearTimeout(feedbackTimer);

    // Espera 5 segundos antes de aparecer
    feedbackTimer = setTimeout(() => {

        feedback.classList.add("feedback-visible");

        // Se queda visible durante 7 segundos
        feedbackTimer = setTimeout(() => {

            feedback.classList.remove("feedback-visible");

            // Espera 15 segundos antes de volver a aparecer
            feedbackTimer = setTimeout(() => {
                iniciarFeedback();
            }, 15000);

        }, 7000);

    }, 5000);
}

iniciarFeedback();


/* =========================================
RECOMENDACIONES DE PRODUCTOS
DISTOPIA[co]
========================================= */

const productosRecomendados = [

    {
        id: "hoodie-rojo-dst",

        nombre: "HOODIE AKYNA TEXTURE",

        precio: 130000,

        imagen: "img/hoodie red DST.jpg",

        talla: "M",

        color: "Rojo",

        stock: 10
    },

    {
        id: "hoodie-azul-dst",

        nombre: "HOODIE AZUL DST",

        precio: 130000,

        imagen: "img/hoodie blue DST.jpg",

        talla: "M",

        color: "Azul",

        stock: 10
    }

];


/* =========================================
VARIABLE PRODUCTO ACTUAL
========================================= */

let productoActual = 0;


/* =========================================
ELEMENTOS DE LA RECOMENDACIÓN
========================================= */

const imagenRecomendacion =
    document.getElementById("imagenRecomendacion");

const nombreRecomendacion =
    document.getElementById("nombreRecomendacion");

const precioRecomendacion =
    document.getElementById("precioRecomendacion");

const botonAgregarRecomendacion =
    document.getElementById("agregarRecomendacion");

const botonAnterior =
    document.getElementById("anteriorProducto");

const botonSiguiente =
    document.getElementById("siguienteProducto");


/* =========================================
MOSTRAR PRODUCTO
========================================= */

function mostrarProducto(indice) {

    const producto =
        productosRecomendados[indice];

    if (!producto) return;


    /* Imagen */

    if (imagenRecomendacion) {

        imagenRecomendacion.style.opacity = "0";

        setTimeout(() => {

            imagenRecomendacion.src =
                producto.imagen;

            imagenRecomendacion.alt =
                producto.nombre;

            imagenRecomendacion.style.opacity = "1";

        }, 150);

    }


    /* Nombre */

    if (nombreRecomendacion) {

        nombreRecomendacion.textContent =
            producto.nombre;

    }


    /* Precio */

    if (precioRecomendacion) {

        precioRecomendacion.textContent =
            formato(producto.precio);

    }

}


/* =========================================
PRODUCTO SIGUIENTE
========================================= */

if (botonSiguiente) {

    botonSiguiente.addEventListener(
        "click",
        function() {

            productoActual++;

            if (
                productoActual >=
                productosRecomendados.length
            ) {

                productoActual = 0;

            }

            mostrarProducto(
                productoActual
            );

        }
    );

}


/* =========================================
PRODUCTO ANTERIOR
========================================= */

if (botonAnterior) {

    botonAnterior.addEventListener(
        "click",
        function() {

            productoActual--;

            if (productoActual < 0) {

                productoActual =
                    productosRecomendados.length - 1;

            }

            mostrarProducto(
                productoActual
            );

        }
    );

}


/* =========================================
AGREGAR RECOMENDACIÓN AL CARRITO
========================================= */

if (botonAgregarRecomendacion) {

    botonAgregarRecomendacion.addEventListener(
        "click",
        function() {

            const producto =
                productosRecomendados[
                    productoActual
                ];


            if (!producto) return;


            /* =================================
               BUSCAR SI YA EXISTE
            ================================= */

            const productoExistente =
                carrito.find(
                    item =>
                        String(item.id) ===
                        String(producto.id) &&

                        item.talla ===
                        producto.talla &&

                        item.color ===
                        producto.color
                );


            /* =================================
               SI YA ESTÁ EN EL CARRITO
            ================================= */

            if (productoExistente) {

                const cantidadActual =
                    Number(
                        productoExistente.cantidad || 0
                    );


                if (
                    cantidadActual >=
                    Number(producto.stock || 999)
                ) {

                    alert(
                        "No hay más unidades disponibles de este producto."
                    );

                    return;

                }


                productoExistente.cantidad =
                    cantidadActual + 1;

            }


            /* =================================
               SI ES UN PRODUCTO NUEVO
            ================================= */

            else {

                carrito.push({

                    id:
                        String(producto.id),

                    nombre:
                        producto.nombre,

                    precio:
                        Number(producto.precio),

                    imagen:
                        producto.imagen,

                    talla:
                        producto.talla,

                    color:
                        producto.color,

                    cantidad:
                        1,

                    stock:
                        Number(producto.stock || 999)

                });

            }


            /* =================================
               GUARDAR
            ================================= */

            guardarCarrito();


            /* =================================
               ACTUALIZAR CARRITO
            ================================= */

            renderCarrito();

            actualizarContador();


            /* =================================
               ABRIR CARRITO
            ================================= */

            abrirCarritoFuncion();


            /* =================================
               TOAST EXISTENTE
            ================================= */

            if (toast) {

                toast.classList.add(
                    "activo"
                );


                setTimeout(
                    function() {

                        toast.classList.remove(
                            "activo"
                        );

                    },
                    2500
                );

            }

        }
    );

}


/* =========================================
CARGAR PRIMER PRODUCTO
========================================= */

mostrarProducto(productoActual);



/* =====================================================
            CALIFICACIÓN CON ESTRELLAS
===================================================== */

const selectorEstrellas =
    document.getElementById("selectorEstrellas");

const botonesEstrellas =
    selectorEstrellas
        ? selectorEstrellas.querySelectorAll("button")
        : [];

const campoCalificacion =
    document.getElementById("calificacionComentario");

const textoCalificacion =
    document.getElementById("textoEstrellas");


let puntuacionSeleccionada = 0;


/* -----------------------------------------------------
                HACER CLIC EN ESTRELLA
----------------------------------------------------- */

botonesEstrellas.forEach(function(boton) {

    boton.addEventListener("click", function(e) {

        e.preventDefault();

        puntuacionSeleccionada =
            parseInt(boton.getAttribute("data-rating"));

        campoCalificacion.value =
            puntuacionSeleccionada;


        /* Pintar estrellas */

        botonesEstrellas.forEach(function(estrella) {

            const valor =
                parseInt(
                    estrella.getAttribute("data-rating")
                );

            if (valor <= puntuacionSeleccionada) {

                estrella.classList.add("activa");

            } else {

                estrella.classList.remove("activa");

            }

        });


        /* Texto */

        textoCalificacion.textContent =
            puntuacionSeleccionada +
            " de 5 estrellas";

    });

});

/* =====================================================
                AJUSTES DE TEXTO
===================================================== */

const btnAjustesTexto =
    document.getElementById("btnAjustesTexto");

const panelAjustesTexto =
    document.getElementById("panelAjustesTexto");

const cerrarAjustes =
    document.getElementById("cerrarAjustes");


/* =====================================================
                ABRIR / CERRAR PANEL
===================================================== */

if (btnAjustesTexto && panelAjustesTexto) {

    btnAjustesTexto.addEventListener(
        "click",
        function () {

            panelAjustesTexto.classList.toggle(
                "abierto"
            );

        }
    );

}


/* =====================================================
                CERRAR CON X
===================================================== */

if (cerrarAjustes && panelAjustesTexto) {

    cerrarAjustes.addEventListener(
        "click",
        function () {

            panelAjustesTexto.classList.remove(
                "abierto"
            );

        }
    );

}

/* =====================================================
                TAMAÑO DEL TEXTO
===================================================== */

const textoMenos =
    document.getElementById("textoMenos");

const textoMas =
    document.getElementById("textoMas");

const tamanoActual =
    document.getElementById("tamanoActual");

const restablecerTexto =
    document.getElementById("restablecerTexto");


/* Tamaño inicial */

let escalaTexto = 1;


/* =====================================================
                ACTUALIZAR TAMAÑO
===================================================== */

function actualizarTamanoTexto() {

    document.documentElement.style.fontSize =
        (16 * escalaTexto) + "px";


    /* Actualizar indicador */

    if (tamanoActual) {

        if (escalaTexto === 1) {

            tamanoActual.textContent = "A";

        }

        else if (escalaTexto > 1) {

            tamanoActual.textContent = "A+";

        }

        else {

            tamanoActual.textContent = "A−";

        }

    }

}


/* =====================================================
                AUMENTAR
===================================================== */

if (textoMas) {

    textoMas.addEventListener(
        "click",
        function () {

            if (escalaTexto < 1.4) {

                escalaTexto += 0.1;

                actualizarTamanoTexto();

            }

        }
    );

}


/* =====================================================
                DISMINUIR
===================================================== */

if (textoMenos) {

    textoMenos.addEventListener(
        "click",
        function () {

            if (escalaTexto > 0.8) {

                escalaTexto -= 0.1;

                actualizarTamanoTexto();

            }

        }
    );

}


/* =====================================================
                RESTABLECER
===================================================== */

if (restablecerTexto) {

    restablecerTexto.addEventListener(
        "click",
        function () {

            escalaTexto = 1;

            actualizarTamanoTexto();

        }
    );

}

/* =====================================================
                CAMBIAR ESPACIADO
===================================================== */

function actualizarEspaciado() {

    const valorEspaciado =
        1.5 + (nivelEspaciado * 0.2);


    document.body.style.lineHeight =
        valorEspaciado;

}


/* =====================================================
                AUMENTAR ESPACIADO
===================================================== */

if (espaciadoMas) {

    espaciadoMas.addEventListener(
        "click",
        function () {

            if (nivelEspaciado < 4) {

                nivelEspaciado++;

                actualizarEspaciado();

            }

        }
    );

}


/* =====================================================
                DISMINUIR ESPACIADO
===================================================== */

if (espaciadoMenos) {

    espaciadoMenos.addEventListener(
        "click",
        function () {

            if (nivelEspaciado > -3) {

                nivelEspaciado--;

                actualizarEspaciado();

            }

        }
    );

}


/* =====================================================
                RESTABLECER TODO
===================================================== */

if (restablecerTexto) {

    restablecerTexto.addEventListener(
        "click",
        function () {

            escalaTexto = 1;

            nivelEspaciado = 0;

            actualizarTamanoTexto();

            actualizarEspaciado();

        }
    );

}

/* =====================================================
                AUDIO AMBIENTE DISTOPIA
===================================================== */

document.addEventListener("DOMContentLoaded", function(){

    const botonAudio =
        document.getElementById("btnAudio");

    const audioAmbiente =
        document.getElementById("audioAmbiente");

    const iconoAudio =
        document.getElementById("iconoAudio");


    /* ================================================
                    COMPROBAR ELEMENTOS
    ================================================ */

    if(!botonAudio){

        console.error(
            "DISTOPIA: No se encontró #btnAudio"
        );

        return;

    }

    if(!audioAmbiente){

        console.error(
            "DISTOPIA: No se encontró #audioAmbiente"
        );

        return;

    }


    /* ================================================
                    VOLUMEN
    ================================================ */

    audioAmbiente.volume = 0.25;

function sonidoApagado(){

    iconoAudio.src = "iconos/sonido off.png";

    botonAudio.setAttribute(
        "aria-label",
        "Activar sonido"
    );

}


function sonidoEncendido(){

    iconoAudio.src = "iconos/sonido on.png";

    botonAudio.setAttribute(
        "aria-label",
        "Desactivar sonido"
    );

}

    /* ================================================
                    ESTADO INICIAL
    ================================================ */

    sonidoApagado();


    /* ================================================
                    CLICK
    ================================================ */

    botonAudio.addEventListener(
        "click",
        function(){

            if(audioAmbiente.paused){

                audioAmbiente.play()
                .then(function(){

                    sonidoEncendido();

                    console.log(
                        "DISTOPIA: sonido activado"
                    );

                })
                .catch(function(error){

                    console.error(
                        "DISTOPIA: error al reproducir:",
                        error
                    );

                });

            }

            else{

                audioAmbiente.pause();

                sonidoApagado();

                console.log(
                    "DISTOPIA: sonido pausado"
                );

            }

        }
    );

});

