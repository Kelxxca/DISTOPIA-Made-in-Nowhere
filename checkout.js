/*=========================================================
                    DISTOPIA
                  CHECKOUT.JS
=========================================================*/


/*=========================================================
                    CARGAR CARRITO
=========================================================*/

let carrito = [];

try {

    carrito =
        JSON.parse(
            localStorage.getItem("carrito")
        ) || [];

} catch(error) {

    console.error(
        "Error cargando el carrito:",
        error
    );

    carrito = [];

}


/*=========================================================
                    DESCUENTO
=========================================================*/

/*
    El descuento solamente existe si el cliente
    lo aplicó anteriormente desde el carrito.
*/

let descuentoAplicado =
    Number(
        localStorage.getItem("descuento")
    ) || 0;


/*=========================================================
                    ENVÍO GRATIS
=========================================================*/

const costoEnvio = 0;


/*=========================================================
                    ELEMENTOS
=========================================================*/

const productosHTML =
    document.getElementById(
        "checkoutProductos"
    );

const subtotalHTML =
    document.getElementById(
        "checkoutSubtotal"
    );

const descuentoHTML =
    document.getElementById(
        "checkoutDescuento"
    );

const totalHTML =
    document.getElementById(
        "checkoutTotal"
    );


const mensajeCheckout =
    document.getElementById(
        "mensajeCheckout"
    );

const realizarPedido =
    document.getElementById(
        "realizarPedido"
    );

const aceptarTerminos =
    document.getElementById(
        "aceptarTerminos"
    );


const pedidoModal =
    document.getElementById(
        "pedidoModal"
    );

const numeroPedido =
    document.getElementById(
        "numeroPedido"
    );


/*=========================================================
                    FORMATO PESOS
=========================================================*/

function formato(numero){

    return Number(
        numero || 0
    ).toLocaleString(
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

function calcularSubtotal(){

    return carrito.reduce(

        function(total, producto){

            return total +

                Number(
                    producto.precio || 0
                ) *

                Number(
                    producto.cantidad || 0
                );

        },

        0

    );

}


/*=========================================================
                CALCULAR DESCUENTO
=========================================================*/

function calcularDescuento(){

    const subtotal =
        calcularSubtotal();


    return subtotal *
        descuentoAplicado;

}


/*=========================================================
                    CALCULAR TOTAL
=========================================================*/

function calcularTotal(){

    const subtotal =
        calcularSubtotal();


    const descuento =
        calcularDescuento();


    return Math.max(

        0,

        subtotal -
        descuento +
        costoEnvio

    );

}


/*=========================================================
                MOSTRAR PRODUCTOS
=========================================================*/

function renderCheckout(){

    if(!productosHTML){

        return;

    }


    productosHTML.innerHTML = "";


    /*-----------------------------------------------
                    CARRITO VACÍO
    ------------------------------------------------*/

    if(carrito.length === 0){

        productosHTML.innerHTML = `

            <div class="checkout-vacio">

                <p>
                    Tu carrito está vacío.
                </p>

                <a
                    href="index.html"
                >
                    VOLVER A LA TIENDA
                </a>

            </div>

        `;


        actualizarResumen();

        return;

    }


    /*-----------------------------------------------
                    PRODUCTOS
    ------------------------------------------------*/

    carrito.forEach(

        function(producto){

            const cantidad =
                Number(
                    producto.cantidad || 1
                );


            const precio =
                Number(
                    producto.precio || 0
                );


            const totalProducto =
                precio * cantidad;


            productosHTML.insertAdjacentHTML(

                "beforeend",

                `

                <div
                    class="checkout-producto"
                >

                    <img
                        src="${producto.imagen}"
                        alt="${producto.nombre}"
                    >

                    <div
                        class="checkout-producto-info"
                    >

                        <strong>
                            ${producto.nombre}
                        </strong>

                        <span>
                            Talla:
                            ${producto.talla || "M"}
                            ·
                            Color:
                            ${producto.color || "Negro"}
                            ·
                            Cantidad:
                            ${cantidad}
                        </span>

                    </div>

                    <div
                        class="checkout-producto-precio"
                    >

                        ${formato(
                            totalProducto
                        )}

                    </div>

                </div>

                `

            );

        }

    );


    actualizarResumen();

}


/*=========================================================
                ACTUALIZAR RESUMEN
=========================================================*/

function actualizarResumen(){

    const subtotal =
        calcularSubtotal();


    const descuento =
        calcularDescuento();


    const total =
        calcularTotal();


    if(subtotalHTML){

        subtotalHTML.textContent =
            formato(subtotal);

    }


    if(descuentoHTML){

        if(descuento > 0){

            descuentoHTML.textContent =
                "-" + formato(descuento);

        }

        else{

            descuentoHTML.textContent =
                formato(0);

        }

    }


    if(totalHTML){

        totalHTML.textContent =
            formato(total);

    }

}


/*=========================================================
                MÉTODOS DE PAGO
=========================================================*/

const metodosPago =
    document.querySelectorAll(
        'input[name="metodoPago"]'
    );


const datosTarjeta =
    document.getElementById(
        "datosTarjeta"
    );


function actualizarMetodoPago(){

    const metodoSeleccionado =
        document.querySelector(
            'input[name="metodoPago"]:checked'
        );


    if(!metodoSeleccionado){

        return;

    }


    const metodo =
        metodoSeleccionado.value;


    /*-----------------------------------------------
                    TARJETA
    ------------------------------------------------*/

    if(metodo === "tarjeta"){

        if(datosTarjeta){

            datosTarjeta.style.display =
                "block";

        }

        activarCamposTarjeta(true);

    }


    /*-----------------------------------------------
                    OTROS MÉTODOS
    ------------------------------------------------*/

    else{

        if(datosTarjeta){

            datosTarjeta.style.display =
                "none";

        }

        activarCamposTarjeta(false);

    }

}


metodosPago.forEach(

    function(input){

        input.addEventListener(
            "change",
            actualizarMetodoPago
        );

    }

);


/*=========================================================
                CAMPOS TARJETA
=========================================================*/

function activarCamposTarjeta(activo){

    const camposTarjeta = [

        "numeroTarjeta",

        "fechaTarjeta",

        "cvv",

        "titular"

    ];


    camposTarjeta.forEach(

        function(id){

            const campo =
                document.getElementById(id);


            if(!campo){

                return;

            }


            campo.required =
                activo;

        }

    );

}


/*=========================================================
            FORMATEAR NÚMERO DE TARJETA
=========================================================*/

const numeroTarjeta =
    document.getElementById(
        "numeroTarjeta"
    );


if(numeroTarjeta){

    numeroTarjeta.addEventListener(

        "input",

        function(){

            let valor =
                this.value.replace(
                    /\D/g,
                    ""
                );


            valor =
                valor.substring(
                    0,
                    16
                );


            let resultado = "";


            for(
                let i = 0;
                i < valor.length;
                i++
            ){

                if(
                    i > 0 &&
                    i % 4 === 0
                ){

                    resultado += " ";

                }


                resultado +=
                    valor[i];

            }


            this.value =
                resultado;

        }

    );

}


/*=========================================================
            FORMATEAR FECHA TARJETA
=========================================================*/

const fechaTarjeta =
    document.getElementById(
        "fechaTarjeta"
    );


if(fechaTarjeta){

    fechaTarjeta.addEventListener(

        "input",

        function(){

            let valor =
                this.value.replace(
                    /\D/g,
                    ""
                );


            valor =
                valor.substring(
                    0,
                    4
                );


            if(valor.length >= 3){

                valor =
                    valor.substring(
                        0,
                        2
                    )
                    +
                    "/"
                    +
                    valor.substring(
                        2
                    );

            }


            this.value =
                valor;

        }

    );

}


/*=========================================================
                SOLO NÚMEROS CVV
=========================================================*/

const cvv =
    document.getElementById(
        "cvv"
    );


if(cvv){

    cvv.addEventListener(

        "input",

        function(){

            this.value =
                this.value
                    .replace(
                        /\D/g,
                        ""
                    )
                    .substring(
                        0,
                        4
                    );

        }

    );

}


/*=========================================================
                VALIDAR DATOS PERSONALES
=========================================================*/

function validarDatosPersonales(){

    const campos = [

        "nombre",

        "apellido",

        "correo",

        "telefono",

        "departamento",

        "ciudad",

        "direccion",

        "barrio"

    ];


    for(
        const id of campos
    ){

        const campo =
            document.getElementById(id);


        if(!campo){

            continue;

        }


        if(
            campo.value.trim() === ""
        ){

            campo.focus();


            mostrarMensaje(

                "Completa todos los datos de entrega."

            );


            return false;

        }

    }


    /*-----------------------------------------------
                    VALIDAR CORREO
    ------------------------------------------------*/

    const correo =
        document.getElementById(
            "correo"
        );


    const correoValido =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if(
        correo &&
        !correoValido.test(
            correo.value.trim()
        )
    ){

        correo.focus();


        mostrarMensaje(
            "Introduce un correo electrónico válido."
        );


        return false;

    }


    return true;

}


/*=========================================================
                VALIDAR MÉTODO DE PAGO
=========================================================*/

function validarMetodoPago(){

    const metodo =
        document.querySelector(
            'input[name="metodoPago"]:checked'
        );


    if(!metodo){

        mostrarMensaje(
            "Selecciona un método de pago."
        );


        return false;

    }


    /*-----------------------------------------------
                    TARJETA
    ------------------------------------------------*/

    if(
        metodo.value ===
        "tarjeta"
    ){

        const numero =
            document.getElementById(
                "numeroTarjeta"
            );

        const fecha =
            document.getElementById(
                "fechaTarjeta"
            );

        const cvvCampo =
            document.getElementById(
                "cvv"
            );

        const titular =
            document.getElementById(
                "titular"
            );


        if(
            !numero ||
            numero.value
                .replace(
                    /\D/g,
                    ""
                )
                .length < 16
        ){

            if(numero){

                numero.focus();

            }


            mostrarMensaje(
                "Introduce un número de tarjeta válido."
            );


            return false;

        }


        if(
            !fecha ||
            !/^\d{2}\/\d{2}$/.test(
                fecha.value
            )
        ){

            if(fecha){

                fecha.focus();

            }


            mostrarMensaje(
                "Introduce una fecha de vencimiento válida."
            );


            return false;

        }


        if(
            !cvvCampo ||
            cvvCampo.value.length < 3
        ){

            if(cvvCampo){

                cvvCampo.focus();

            }


            mostrarMensaje(
                "Introduce un CVV válido."
            );


            return false;

        }


        if(
            !titular ||
            titular.value.trim() === ""
        ){

            if(titular){

                titular.focus();

            }


            mostrarMensaje(
                "Introduce el nombre del titular."
            );


            return false;

        }

    }


    return true;

}


/*=========================================================
                MOSTRAR MENSAJE
=========================================================*/

function mostrarMensaje(mensaje){

    if(!mensajeCheckout){

        alert(mensaje);

        return;

    }


    mensajeCheckout.textContent =
        mensaje;


    mensajeCheckout.scrollIntoView({

        behavior:"smooth",

        block:"center"

    });

}


/*=========================================================
                GENERAR PEDIDO
=========================================================*/

function generarNumeroPedido(){

    const fecha =
        new Date();


    const año =
        fecha.getFullYear();


    const numero =
        Math.floor(
            100000 +
            Math.random() *
            900000
        );


    return (
        "DST-" +
        año +
        "-" +
        numero
    );

}


/*=========================================================
                CONFIRMAR PEDIDO
=========================================================*/

if(realizarPedido){

    realizarPedido.addEventListener(

        "click",

        function(){

            /*---------------------------------------
                    VERIFICAR CARRITO
            ---------------------------------------*/

            if(
                carrito.length === 0
            ){

                mostrarMensaje(
                    "Tu carrito está vacío."
                );


                return;

            }


            /*---------------------------------------
                    DATOS PERSONALES
            ---------------------------------------*/

            if(
                !validarDatosPersonales()
            ){

                return;

            }


            /*---------------------------------------
                    MÉTODO DE PAGO
            ---------------------------------------*/

            if(
                !validarMetodoPago()
            ){

                return;

            }


            /*---------------------------------------
                    TÉRMINOS
            ---------------------------------------*/

            if(
                !aceptarTerminos ||
                !aceptarTerminos.checked
            ){

                mostrarMensaje(
                    "Debes aceptar los términos y condiciones."
                );


                if(aceptarTerminos){

                    aceptarTerminos.focus();

                }


                return;

            }


            /*---------------------------------------
                    LIMPIAR MENSAJE
            ---------------------------------------*/

            if(mensajeCheckout){

                mensajeCheckout.textContent =
                    "";

            }


            /*---------------------------------------
                    GENERAR PEDIDO
            ---------------------------------------*/

            const pedido =
                generarNumeroPedido();


            if(numeroPedido){

                numeroPedido.textContent =
                    pedido;

            }


            /*---------------------------------------
                    GUARDAR DATOS DEL PEDIDO
            ---------------------------------------*/

            const metodo =
                document.querySelector(
                    'input[name="metodoPago"]:checked'
                );


            const datosPedido = {

                numero:pedido,

                fecha:
                    new Date().toISOString(),

                cliente:{

                    nombre:
                        document.getElementById(
                            "nombre"
                        )?.value.trim(),

                    apellido:
                        document.getElementById(
                            "apellido"
                        )?.value.trim(),

                    correo:
                        document.getElementById(
                            "correo"
                        )?.value.trim(),

                    telefono:
                        document.getElementById(
                            "telefono"
                        )?.value.trim(),

                    departamento:
                        document.getElementById(
                            "departamento"
                        )?.value,

                    ciudad:
                        document.getElementById(
                            "ciudad"
                        )?.value.trim(),

                    direccion:
                        document.getElementById(
                            "direccion"
                        )?.value.trim(),

                    barrio:
                        document.getElementById(
                            "barrio"
                        )?.value.trim()

                },

                metodoPago:
                    metodo
                        ? metodo.value
                        : "",

                productos:
                    carrito,

                subtotal:
                    calcularSubtotal(),

                descuento:
                    calcularDescuento(),

                envio:
                    0,

                total:
                    calcularTotal()

            };


            localStorage.setItem(

                "ultimoPedido",

                JSON.stringify(
                    datosPedido
                )

            );


            /*---------------------------------------
                    MOSTRAR CONFIRMACIÓN
            ---------------------------------------*/

            if(pedidoModal){

                pedidoModal.classList.add(
                    "activo"
                );

            }


            /*---------------------------------------
                    VACIAR CARRITO
            ---------------------------------------*/

            localStorage.removeItem(
                "carrito"
            );

            localStorage.removeItem(
                "descuento"
            );

        }

    );

}


/*=========================================================
                    INICIALIZAR
=========================================================*/

renderCheckout();

actualizarMetodoPago();