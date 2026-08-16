/* =========================================================
   DISTOPIA[co] CHATBOT
   CHATBOT + CATÁLOGO + OUTFIT
========================================================= */


/* =========================================================
   ELEMENTOS DEL CHAT
========================================================= */

const chatToggle = document.getElementById("chatToggle");
const chatWindow = document.getElementById("chatWindow");
const chatClose = document.getElementById("chatClose");

const chatMessages = document.getElementById("chatMessages");
const chatInput = document.getElementById("chatInput");
const sendMessage = document.getElementById("sendMessage");

const quickOptions = document.getElementById("quickOptions");


/* =========================================================
   ESTADO
========================================================= */

let outfitMode = false;

let outfitData = {
    occasion: "",
    style: "",
    color: "",
    garment: "",
    fit: "",
    budget: ""
};


/* =========================================================
   CATÁLOGO
========================================================= */

/*
   El chatbot primero intenta leer automáticamente
   los productos que existan en .card-producto.

   Si una página no tiene todos los productos,
   usamos este catálogo base con los productos
   encontrados en tus archivos.
*/

const catalogoBase = [

    {
        id: "1",
        nombre: "CAMISETA NEGRA BOXY - AURA DISTÓPICA",
        precio: 90000,
        color: "Negro",
        talla: "M",
        stock: 12,
        tipo: "camiseta"
    },

    {
        id: "2",
        nombre: "HOODIE BLANCO - WORLDWIDE LOS ANGELES",
        precio: 120000,
        color: "Blanco",
        talla: "L",
        stock: 8,
        tipo: "hoodie"
    },

    {
        id: "3",
        nombre: "CAMISETA NEGRA CARBÓN OVERSIZE",
        precio: 65000,
        color: "Negro",
        talla: "M",
        stock: 20,
        tipo: "camiseta"
    },

    {
        id: "4",
        nombre: "CAMISETA OFFWHITE - HATE AND LOVE",
        precio: 60000,
        color: "Off White",
        talla: "M",
        stock: 15,
        tipo: "camiseta"
    },

    {
        id: "5",
        nombre: "HOODIE MOLETOM",
        precio: 125000,
        color: "Azul",
        talla: "M",
        stock: 10,
        tipo: "hoodie"
    },

    {
        id: "6",
        nombre: "TOP FNOSVERSE NEGRO",
        precio: 80000,
        color: "Negro",
        talla: "M",
        stock: 10,
        tipo: "top"
    },

    {
        id: "7",
        nombre: "JEAN SHADOW GRUNGE",
        precio: 160000,
        color: "Negro",
        talla: "M",
        stock: 10,
        tipo: "jean"
    },

    {
        id: "8",
        nombre: "SHORT SKATER STAR",
        precio: 100000,
        color: "Negro",
        talla: "M",
        stock: 10,
        tipo: "short"
    },

    {
        id: "9",
        nombre: "OVERSIZE ANOTHER",
        precio: 80000,
        color: "Negro",
        talla: "M",
        stock: 10,
        tipo: "camiseta"
    },

    {
        id: "10",
        nombre: "HOODIE AKYNA TEXTURE",
        precio: 130000,
        color: "Negro",
        talla: "M",
        stock: 10,
        tipo: "hoodie"
    },

    {
        id: "11",
        nombre: "HOODIE NOWHERE",
        precio: 120000,
        color: "Negro",
        talla: "M",
        stock: 10,
        tipo: "hoodie"
    },

    {
        id: "12",
        nombre: "CAMISETA DANGER",
        precio: 80000,
        color: "Negro",
        talla: "M",
        stock: 10,
        tipo: "camiseta"
    }

];


/* =========================================================
   LEER PRODUCTOS DEL HTML
========================================================= */

function leerCatalogoHTML() {

    const tarjetas = document.querySelectorAll(".card-producto");

    const productosHTML = [];

    tarjetas.forEach((card) => {

        const nombre =
            card.dataset.nombre ||
            card.querySelector("h3")?.textContent?.trim() ||
            "";

        const precio =
            Number(card.dataset.precio) ||
            extraerPrecio(
                card.querySelector(".precio")?.textContent
            );

        const color =
            card.dataset.color ||
            "";

        const talla =
            card.dataset.talla ||
            "";

        const stock =
            Number(card.dataset.stock) || 0;

        const imagen =
            card.dataset.imagen ||
            card.querySelector("img")?.getAttribute("src") ||
            "";

        const id =
            card.dataset.id ||
            "";

        if (nombre) {

            productosHTML.push({

                id: id,

                nombre: nombre
                    .replace(/\s+/g, " ")
                    .trim(),

                precio: precio,

                color: color,

                talla: talla,

                stock: stock,

                imagen: imagen,

                tipo: detectarTipo(nombre)

            });

        }

    });

    return productosHTML;
}


/* =========================================================
   EXTRAER PRECIO
========================================================= */

function extraerPrecio(texto) {

    if (!texto) return 0;

    const numeros =
        texto
            .replace(/[^\d]/g, "");

    return Number(numeros) || 0;
}


/* =========================================================
   DETECTAR TIPO DE PRODUCTO
========================================================= */

function detectarTipo(nombre) {

    const texto = normalizar(nombre);

    if (
        texto.includes("hoodie")
    ) {
        return "hoodie";
    }

    if (
        texto.includes("jean") ||
        texto.includes("pantalon") ||
        texto.includes("cargo")
    ) {
        return "pantalon";
    }

    if (
        texto.includes("short")
    ) {
        return "short";
    }

    if (
        texto.includes("top")
    ) {
        return "top";
    }

    if (
        texto.includes("camiseta") ||
        texto.includes("tee") ||
        texto.includes("oversize")
    ) {
        return "camiseta";
    }

    if (
        texto.includes("chaqueta") ||
        texto.includes("jacket")
    ) {
        return "chaqueta";
    }

    return "prenda";
}


/* =========================================================
   OBTENER CATÁLOGO COMPLETO
========================================================= */

function obtenerCatalogo() {

    const productosHTML = leerCatalogoHTML();

    /*
       Si existen productos en el HTML,
       los usamos primero.
    */

    if (productosHTML.length > 0) {

        const mapa = new Map();

        catalogoBase.forEach(producto => {

            mapa.set(
                normalizar(producto.nombre),
                producto
            );

        });

        productosHTML.forEach(producto => {

            mapa.set(
                normalizar(producto.nombre),
                producto
            );

        });

        return Array.from(mapa.values());
    }

    return catalogoBase;
}


/* =========================================================
   FORMATO DE DINERO
========================================================= */

function formatoPrecio(precio) {

    return new Intl.NumberFormat(
        "es-CO",
        {
            style: "currency",
            currency: "COP",
            maximumFractionDigits: 0
        }
    ).format(precio);

}


/* =========================================================
   NORMALIZAR TEXTO
========================================================= */

function normalizar(texto) {

    return String(texto || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();

}


/* =========================================================
   BUSCAR PALABRAS
========================================================= */

function contiene(texto, palabras) {

    return palabras.some(
        palabra => texto.includes(normalizar(palabra))
    );

}


/* =========================================================
   ESCAPAR HTML
========================================================= */

function escapeHTML(texto) {

    return String(texto || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}


/* =========================================================
   ABRIR CHAT
========================================================= */

if (chatToggle) {

    chatToggle.addEventListener("click", () => {

        if (!chatWindow) return;

        chatWindow.classList.toggle("active");

        if (
            chatWindow.classList.contains("active")
        ) {

            if (
                chatMessages &&
                chatMessages.children.length === 0
            ) {

                showWelcome();

            }

            setTimeout(() => {

                if (chatInput) {
                    chatInput.focus();
                }

            }, 300);

        }

    });

}


/* =========================================================
   CERRAR CHAT
========================================================= */

if (chatClose) {

    chatClose.addEventListener("click", () => {

        if (chatWindow) {
            chatWindow.classList.remove("active");
        }

    });

}


/* =========================================================
   BIENVENIDA
========================================================= */

function showWelcome() {

    setTimeout(() => {

        addBotMessage(`

            <strong>Habla manx 👀, bienvenido a DISTOPIA[co].</strong>

            <br><br>

            Dime qué estás buscando.

            <br><br>

            Puedo ayudarte a:

            <br><br>

            👕 Buscar prendas<br>
            🔎 Buscar por nombre<br>
            🎨 Buscar por color<br>
            💸 Buscar por precio<br>
            📏 Consultar tallas<br>
            📦 Revisar disponibilidad<br>
            🔥 Armar outfits<br>
            🖤 Recomendar estilos

            <br><br>

            Incluso puedes preguntarme directamente:

            <br><br>

            <em>
            "¿Qué camisetas negras tienen?"
            </em>

        `);

    }, 400);

}


/* =========================================================
   ENVIAR MENSAJE
========================================================= */

function sendUserMessage(message) {

    if (
        !message ||
        !message.trim()
    ) {
        return;
    }

    addUserMessage(message);

    if (chatInput) {
        chatInput.value = "";
    }

    showTyping();

    setTimeout(() => {

        removeTyping();

        const response =
            generateResponse(message);

        addBotMessage(response);

    }, 500 + Math.random() * 500);

}


/* =========================================================
   ENTER
========================================================= */

if (chatInput) {

    chatInput.addEventListener(
        "keydown",
        (event) => {

            if (
                event.key === "Enter"
            ) {

                event.preventDefault();

                sendUserMessage(
                    chatInput.value
                );

            }

        }
    );

}


/* =========================================================
   BOTÓN ENVIAR
========================================================= */

if (sendMessage) {

    sendMessage.addEventListener(
        "click",
        () => {

            if (chatInput) {

                sendUserMessage(
                    chatInput.value
                );

            }

        }
    );

}


/* =========================================================
   OPCIONES RÁPIDAS
========================================================= */

if (quickOptions) {

    quickOptions.addEventListener(
        "click",
        (event) => {

            if (
                !event.target.matches("button")
            ) {
                return;
            }

            const message =
                event.target.dataset.message;

            if (message) {

                sendUserMessage(message);

            }

        }
    );

}


/* =========================================================
   MENSAJE USUARIO
========================================================= */

function addUserMessage(message) {

    if (!chatMessages) return;

    const div =
        document.createElement("div");

    div.className =
        "message user-message";

    div.textContent =
        message;

    chatMessages.appendChild(div);

    scrollToBottom();

}


/* =========================================================
   MENSAJE BOT
========================================================= */

function addBotMessage(message) {

    if (!chatMessages) return;

    const div =
        document.createElement("div");

    div.className =
        "message bot-message";

    div.innerHTML =
        message;

    chatMessages.appendChild(div);

    scrollToBottom();

}


/* =========================================================
   ESCRIBIENDO
========================================================= */

function showTyping() {

    if (!chatMessages) return;

    removeTyping();

    const typing =
        document.createElement("div");

    typing.className =
        "typing";

    typing.id =
        "typing";

    typing.innerHTML = `
        <span></span>
        <span></span>
        <span></span>
    `;

    chatMessages.appendChild(typing);

    scrollToBottom();

}


/* =========================================================
   QUITAR ESCRIBIENDO
========================================================= */

function removeTyping() {

    const typing =
        document.getElementById("typing");

    if (typing) {
        typing.remove();
    }

}


/* =========================================================
   SCROLL
========================================================= */

function scrollToBottom() {

    if (!chatMessages) return;

    chatMessages.scrollTop =
        chatMessages.scrollHeight;

}


/* =========================================================
   INICIAR OUTFIT
========================================================= */

function iniciarOutfit() {

    outfitMode = true;

    outfitData = {

        occasion: "",
        style: "",
        color: "",
        garment: "",
        fit: "",
        budget: ""

    };

}


/* =========================================================
   GENERADOR PRINCIPAL
========================================================= */

function generateResponse(message) {

    const text =
        normalizar(message);


    /* =====================================================
       SI ESTÁ EN MODO OUTFIT
    ===================================================== */

    if (outfitMode) {

        return continuarOutfit(text);

    }


    /* =====================================================
       SALUDOS
    ===================================================== */

    if (
        contiene(text, [
            "hola",
            "buenas",
            "hey qué?",
            "habla",
            "hello",
            "que mas",
            "que hubo"
        ])
    ) {

        return `

            <strong>Aro 👀</strong>

            <br><br>

            ¿Cómo es la vuelta?

            <br><br>

            Puedo ayudarte a buscar productos,
            consultar precios o armarte un outfit
            con las prendas de DISTOPIA[co].

        `;

    }


    /* =====================================================
       LISTAR TODO EL CATÁLOGO
    ===================================================== */

    if (
        contiene(text, [
            "que tienen",
            "que venden",
            "que productos tienen",
            "productos",
            "catalogo",
            "catalogo",
            "prendas disponibles",
            "ropa disponible"
        ])
    ) {

        return mostrarCatalogo();

    }


    /* =====================================================
       OUTFIT
    ===================================================== */

    if (
        contiene(text, [
            "outfit",
            "armar outfit",
            "armame un outfit",
            "armar un outfit",
            "combinar ropa",
            "que me pongo",
            "que ponerme",
            "como me visto"
        ])
    ) {

        iniciarOutfit();

        return `

            <strong>🔥 Vamos a armar tu outfit.</strong>

            <br><br>

            Pero esta vez voy a utilizar
            productos reales de DISTOPIA[co].

            <br><br>

            Primero dime:

            <br><br>

            🏙️ ¿Para qué ocasión?

            <br><br>

            Por ejemplo:

            <br>

            • Parchar con los vales<br>
            • Noche<br>
            • Fiesta<br>
            • Pa´ la U<br>
            • Foticos<br>
            • Casual

        `;

    }


    /* =====================================================
       BUSCAR POR NOMBRE
    ===================================================== */

    const productos =
        obtenerCatalogo();

    const coincidenciasNombre =
        productos.filter(producto => {

            const nombre =
                normalizar(producto.nombre);

            const palabras =
                text
                    .split(/\s+/)
                    .filter(palabra =>
                        palabra.length >= 4
                    );

            return palabras.some(
                palabra =>
                    nombre.includes(palabra)
            );

        });


    if (
        coincidenciasNombre.length > 0 &&
        (
            text.includes("cuanto") ||
            text.includes("precio") ||
            text.includes("vale") ||
            text.includes("tienen") ||
            text.includes("disponible") ||
            text.includes("stock") ||
            text.includes("hay")
        )
    ) {

        return mostrarProductos(
            coincidenciasNombre
        );

    }


    /* =====================================================
       CAMISETAS
    ===================================================== */

    if (
        contiene(text, [
            "camisetas",
            "camiseta",
            "tees",
            "tee"
        ])
    ) {

        const camisetas =
            productos.filter(
                producto =>
                    producto.tipo === "camiseta"
            );

        return mostrarProductos(
            camisetas,
            "👕 Estas son las camisetas disponibles:"
        );

    }


    /* =====================================================
       HOODIES
    ===================================================== */

    if (
        contiene(text, [
            "hoodies",
            "hoodie",
            "buzos"
        ])
    ) {

        const hoodies =
            productos.filter(
                producto =>
                    producto.tipo === "hoodie"
            );

        return mostrarProductos(
            hoodies,
            "🧥 Estos son los hoodies disponibles:"
        );

    }


    /* =====================================================
       JEANS / PANTALONES
    ===================================================== */

    if (
        contiene(text, [
            "jeans",
            "jean",
            "pantalones",
            "pantalon",
            "cargo"
        ])
    ) {

        const pantalones =
            productos.filter(
                producto =>
                    producto.tipo === "pantalon" ||
                    producto.tipo === "jean"
            );

        return mostrarProductos(
            pantalones,
            "👖 Estos son los pantalones disponibles:"
        );

    }


    /* =====================================================
       SHORTS
    ===================================================== */

    if (
        contiene(text, [
            "short",
            "shorts"
        ])
    ) {

        const shorts =
            productos.filter(
                producto =>
                    producto.tipo === "short"
            );

        return mostrarProductos(
            shorts,
            "🩳 Estos son los shorts disponibles:"
        );

    }


    /* =====================================================
       COLOR NEGRO
    ===================================================== */

    if (
        contiene(text, [
            "negro",
            "negras",
            "negros",
            "black"
        ])
    ) {

        const negros =
            productos.filter(
                producto =>
                    normalizar(
                        producto.color
                    ).includes("negro")
            );

        if (negros.length > 0) {

            return mostrarProductos(
                negros,
                "🖤 Estas son las prendas negras disponibles:"
            );

        }

    }


    /* =====================================================
       COLOR BLANCO
    ===================================================== */

    if (
        contiene(text, [
            "blanco",
            "blanca",
            "blancos"
        ])
    ) {

        const blancos =
            productos.filter(
                producto =>
                    normalizar(
                        producto.color
                    ).includes("blanco")
            );

        if (blancos.length > 0) {

            return mostrarProductos(
                blancos,
                "🤍 Estas son las prendas blancas disponibles:"
            );

        }

    }


    /* =====================================================
       COLOR AZUL
    ===================================================== */

    if (
        contiene(text, [
            "azul",
            "azules"
        ])
    ) {

        const azules =
            productos.filter(
                producto =>
                    normalizar(
                        producto.color
                    ).includes("azul")
            );

        if (azules.length > 0) {

            return mostrarProductos(
                azules,
                "💙 Estas son las prendas azules disponibles:"
            );

        }

    }


    /* =====================================================
       BARATO
    ===================================================== */

    if (
        contiene(text, [
            "barato",
            "barata",
            "economico",
            "economica",
            "menos de",
            "lo mas barato",
            "más barato"
        ])
    ) {

        const baratos =
            [...productos]
                .sort(
                    (a, b) =>
                        a.precio - b.precio
                )
                .slice(0, 5);

        return mostrarProductos(
            baratos,
            "💸 Estas son algunas de las opciones más económicas:"
        );

    }


    /* =====================================================
       PRECIO
    ===================================================== */

    if (
        contiene(text, [
            "precio",
            "precios",
            "cuanto cuesta",
            "cuánto cuesta",
            "cuanto vale",
            "cuánto vale",
            "cuesta"
        ])
    ) {

        return `

            💸 Claro.

            <br><br>

            Dime el nombre de la prenda
            que quieres consultar.

            <br><br>

            Por ejemplo:

            <br>

            <em>"¿Cuánto cuesta la CAMISETA DANGER?"</em>

        `;

    }


    /* =====================================================
       TALLAS
    ===================================================== */

    if (
        contiene(text, [
            "talla",
            "tallas",
            "medida",
            "medidas"
        ])
    ) {

        return `

            <strong>📏 Sobre las tallas:</strong>

            <br><br>

            Puedo decirte las tallas que aparecen
            disponibles en el catálogo.

            <br><br>

            Dime el nombre de la prenda.

            <br><br>

            Por ejemplo:

            <br>

            <em>"¿Qué talla tiene el JEAN SHADOW GRUNGE?"</em>

        `;

    }


    /* =====================================================
       STOCK
    ===================================================== */

    if (
        contiene(text, [
            "stock",
            "disponible",
            "disponibilidad",
            "queda",
            "quedan"
        ])
    ) {

        return `

            📦 Sí, puedo revisar la disponibilidad.

            <br><br>

            Dime qué producto quieres consultar.

            <br><br>

            Por ejemplo:

            <br>

            <em>"¿Hay stock del HOODIE NOWHERE?"</em>

        `;

    }


    /* =====================================================
       RECOMENDACIONES
    ===================================================== */

    if (
        contiene(text, [
            "recomiendame",
            "recomiendame algo",
            "recomendacion",
            "recomendaciones",
            "recomienda",
            "que me recomiendas",
            "sorprendeme"
        ])
    ) {

        return `

            <strong>🔥 Te recomiendo empezar por estas:</strong>

            <br><br>

            👕 <strong>CAMISETA NEGRA CARBÓN OVERSIZE</strong>
            — $65.000

            <br><br>

            🖤 <strong>TOP FNOSVERSE NEGRO</strong>
            — $80.000

            <br><br>

            🧥 <strong>HOODIE AKYNA TEXTURE</strong>
            — $130.000

            <br><br>

            👖 <strong>JEAN SHADOW GRUNGE</strong>
            — $160.000

            <br><br>

            Si me dices cuanto es lo que tienes,
            te puedo recomendar una opción más específica.

        `;

    }


    /* =====================================================
       PRESUPUESTO
    ===================================================== */

    if (
        contiene(text, [
            "presupuesto",
            "tengo $",
            "tengo ",
            "puedo gastar",
            "quiero gastar"
        ])
    ) {

        const cantidad =
            extraerCantidad(text);

        if (cantidad > 0) {

            const opciones =
                productos
                    .filter(
                        producto =>
                            producto.precio <= cantidad
                    )
                    .sort(
                        (a, b) =>
                            b.precio - a.precio
                    )
                    .slice(0, 5);

            if (opciones.length > 0) {

                return mostrarProductos(
                    opciones,
                    `💸 Con un presupuesto de ${formatoPrecio(cantidad)}, estas son algunas opciones:`
                );

            }

            return `

                💸 Con ${formatoPrecio(cantidad)}
                no encontré una prenda dentro de ese límite.

                <br><br>

                Si quieres, dime un presupuesto
                un poco mayor y buscamos otra opción.

            `;

        }

        return `

            💸 Dime cuánto quieres gastar.

            <br><br>

            Por ejemplo:

            <br>

            <em>"Tengo 100000"</em>

        `;

    }


    /* =====================================================
       ENVÍOS
    ===================================================== */

    if (
        contiene(text, [
            "envio",
            "envíos",
            "entrega",
            "domicilio",
            "delivery"
        ])
    ) {

        return `

            <strong>📦 Sobre los envíos:</strong>

            <br><br>

            Para darte información específica
            necesito saber a qué ciudad va el pedido.

            <br><br>

            <strong>¿A qué ciudad hacemos el envío?</strong>

        `;

    }


    /* =====================================================
       CAMBIOS
    ===================================================== */

    if (
        contiene(text, [
            "cambio",
            "cambiar",
            "devolver",
            "devolucion"
        ])
    ) {

        return `

            <strong>🔄 Epa.</strong>

            <br><br>

            Cuéntame qué ocurrió con tu compra
            y te orientaré sobre el proceso de cambio
            o devolución.

        `;

    }


    /* =====================================================
       PEDIDOS
    ===================================================== */

    if (
        contiene(text, [
            "pedido",
            "orden",
            "mi compra"
        ])
    ) {

        return `

            🛒 Eso va.

            <br><br>

            ¿Qué necesitas consultar?

            <br><br>

            📦 Estado del pedido<br>
            🚚 Envío<br>
            🔄 Cambio<br>
            ❌ Problema con la compra

        `;

    }


    /* =====================================================
       GRACIAS
    ===================================================== */

    if (
        contiene(text, [
            "gracias",
            "muchas gracias",
            "graciass"
        ])
    ) {

        return `

            De nadaaa 😎.

            <br><br>

            Pa' eso estamos.

        `;

    }


    /* =====================================================
       DESPEDIDA
    ===================================================== */

    if (
        contiene(text, [
            "chao",
            "adios",
            "nos pillamos",
            "nospirín en tabletas"
        ])
    ) {

        return `

            Nos pillamos 👋.

            <br><br>

            Cuando quieras volver a buscar algo,
            aquí estamos en DISTOPIA[co].

        `;

    }


    /* =====================================================
       RESPUESTA GENERAL
    ===================================================== */

    return `

        <strong>Joa 👀</strong>

        <br><br>

        No estoy seguro de haber entendido
        exactamente lo que buscas.

        <br><br>

        Prueba con algo como:

        <br><br>

        👕 <em>"¿Qué camisetas tienen?"</em><br>
        🖤 <em>"¿Qué prendas negras tienen?"</em><br>
        💸 <em>"¿Qué puedo comprar con 100000?"</em><br>
        🧥 <em>"¿Qué hoodies tienen?"</em><br>
        🔥 <em>"Ármame un outfit"</em><br>
        👖 <em>"¿Cuánto cuesta el JEAN SHADOW GRUNGE?"</em>

    `;

}


/* =========================================================
   MOSTRAR CATÁLOGO
========================================================= */

function mostrarCatalogo() {

    const productos =
        obtenerCatalogo();

    if (
        productos.length === 0
    ) {

        return `

            😕 No encontré productos
            disponibles en esta página.

        `;

    }

    let html = `

        <strong>🛍️ Productos de DISTOPIA[co]</strong>

        <br><br>

    `;

    productos.forEach(
        (producto) => {

            html += `

                👕 <strong>
                    ${escapeHTML(producto.nombre)}
                </strong>

                <br>

                💰 ${formatoPrecio(producto.precio)}

                <br><br>

            `;

        }
    );

    return html;

}


/* =========================================================
   MOSTRAR PRODUCTOS
========================================================= */

function mostrarProductos(
    productos,
    titulo = "🛍️ Encontré estas opciones:"
) {

    if (
        !productos ||
        productos.length === 0
    ) {

        return `

            😕 No encontré productos
            que coincidan con lo que buscas.

            <br><br>

            Prueba buscando por:

            <br>

            • nombre<br>
            • color<br>
            • tipo de prenda<br>
            • presupuesto

        `;

    }


    let html = `
        <strong>${titulo}</strong>
        <br><br>
    `;


    productos
        .slice(0, 8)
        .forEach(
            (producto) => {

                const stockTexto =
                    producto.stock > 0
                        ? `📦 ${producto.stock} disponibles`
                        : `❌ Agotado`;


                html += `

                    <div style="
                        margin-bottom:14px;
                        padding-bottom:10px;
                        border-bottom:1px solid rgba(255,255,255,.15);
                    ">

                        <strong>
                            ${escapeHTML(producto.nombre)}
                        </strong>

                        <br>

                        💰 ${formatoPrecio(producto.precio)}

                        <br>

                        🎨 ${escapeHTML(producto.color || "No especificado")}

                        <br>

                        📏 Talla:
                        ${escapeHTML(producto.talla || "No especificada")}

                        <br>

                        ${stockTexto}

                    </div>

                `;

            }
        );


    return html;

}


/* =========================================================
   EXTRAER CANTIDAD
========================================================= */

function extraerCantidad(texto) {

    const limpio =
        texto
            .replace(/\./g, "")
            .replace(/,/g, "");

    const coincidencias =
        limpio.match(
            /\d{4,7}/g
        );

    if (
        !coincidencias ||
        coincidencias.length === 0
    ) {
        return 0;
    }

    return Number(
        coincidencias[0]
    );

}


/* =========================================================
   CONTINUAR OUTFIT
========================================================= */

function continuarOutfit(text) {


    /* =====================================================
       OCASIÓN
    ===================================================== */

    if (!outfitData.occasion) {

        outfitData.occasion =
            text;

        return `

            🔥 Perfecto.

            <br><br>

            Ahora dime qué estilo buscas:

            <br><br>

            🖤 <strong>Oscuro</strong><br>
            🔥 <strong>Streetwear</strong><br>
            ✨ <strong>Casual</strong><br>
            🧊 <strong>Minimalista</strong><br>
            👀 <strong>Atrevido</strong>

        `;

    }


    /* =====================================================
       ESTILO
    ===================================================== */

    if (!outfitData.style) {

        if (
            contiene(text, [
                "streetwear",
                "urbano"
            ])
        ) {

            outfitData.style =
                "streetwear";

        } else if (
            contiene(text, [
                "oscuro",
                "dark",
                "negro"
            ])
        ) {

            outfitData.style =
                "oscuro";

        } else if (
            contiene(text, [
                "casual"
            ])
        ) {

            outfitData.style =
                "casual";

        } else if (
            contiene(text, [
                "minimalista",
                "minimal"
            ])
        ) {

            outfitData.style =
                "minimalista";

        } else {

            outfitData.style =
                text;

        }


        return `

            🔥 Biennn.

            <br><br>

            Ahora dime qué color quieres
            que domine el outfit.

            <br><br>

            🖤 Negro<br>
            🤍 Blanco<br>
            💙 Azul<br>
            🎨 Otro color<br>
            👀 Me da igual

        `;

    }


    /* =====================================================
       COLOR
    ===================================================== */

    if (!outfitData.color) {

        if (
            contiene(text, [
                "me da igual",
                "cualquiera",
                "sorprendeme"
            ])
        ) {

            outfitData.color =
                "cualquiera";

        } else {

            outfitData.color =
                text;

        }


        return `

            R con R 👀.

            <br><br>

            ¿Hay alguna prenda de DISTOPIA[co]
            que quieras usar sí o sí?

            <br><br>

            Por ejemplo:

            <br>

            <em>
            "Quiero usar el JEAN SHADOW GRUNGE"
            </em>

            <br><br>

            Si no tienes ninguna en mente,
            dime <strong>"ninguna"</strong>.

        `;

    }


    /* =====================================================
       PRENDA
    ===================================================== */

    if (!outfitData.garment) {

        outfitData.garment =
            text;

        return buildOutfit();

    }


    return buildOutfit();

}


/* =========================================================
   CREAR OUTFIT REAL
========================================================= */

function buildOutfit() {

    const productos =
        obtenerCatalogo();


    let camisetas =
        productos.filter(
            producto =>
                producto.tipo === "camiseta"
        );


    let hoodies =
        productos.filter(
            producto =>
                producto.tipo === "hoodie"
        );


    let pantalones =
        productos.filter(
            producto =>
                producto.tipo === "pantalon" ||
                producto.tipo === "jean"
        );


    let shorts =
        productos.filter(
            producto =>
                producto.tipo === "short"
        );


    /* =====================================================
       FILTRAR POR COLOR
    ===================================================== */

    const color =
        normalizar(
            outfitData.color
        );


    if (
        color &&
        color !== "cualquiera"
    ) {

        const camisetasColor =
            camisetas.filter(
                producto =>
                    normalizar(
                        producto.color
                    ).includes(color)
            );

        if (
            camisetasColor.length > 0
        ) {

            camisetas =
                camisetasColor;

        }


        const hoodiesColor =
            hoodies.filter(
                producto =>
                    normalizar(
                        producto.color
                    ).includes(color)
            );

        if (
            hoodiesColor.length > 0
        ) {

            hoodies =
                hoodiesColor;

        }


        const pantalonesColor =
            pantalones.filter(
                producto =>
                    normalizar(
                        producto.color
                    ).includes(color)
            );

        if (
            pantalonesColor.length > 0
        ) {

            pantalones =
                pantalonesColor;

        }

    }


    /* =====================================================
       ELEGIR PRENDAS
    ===================================================== */

    let parteSuperior =
        camisetas[0] ||
        hoodies[0];


    let parteInferior =
        pantalones[0] ||
        shorts[0];


    /*
       Si el usuario escribió un producto específico,
       buscamos ese producto.
    */

    const buscada =
        productos.find(
            producto =>
                normalizar(
                    producto.nombre
                ).includes(
                    normalizar(
                        outfitData.garment
                    )
                )
        );


    if (buscada) {

        parteSuperior =
            buscada;

    }


    /* =====================================================
       RESULTADO
    ===================================================== */

    let html = `

        <strong>🔥 OUTFIT DISTOPIA[co]</strong>

        <br><br>

        Te armé una combinación usando
        productos reales del catálogo:

        <br><br>

    `;


    if (parteSuperior) {

        html += `

            👕 <strong>
                ${escapeHTML(parteSuperior.nombre)}
            </strong>

            <br>

            💰 ${formatoPrecio(
                parteSuperior.precio
            )}

            <br><br>

        `;

    }


    if (parteInferior) {

        html += `

            👖 <strong>
                ${escapeHTML(parteInferior.nombre)}
            </strong>

            <br>

            💰 ${formatoPrecio(
                parteInferior.precio
            )}

            <br><br>

        `;

    }


    /* =====================================================
       SI SOLO HAY PARTE SUPERIOR
    ===================================================== */

    if (
        parteSuperior &&
        !parteInferior
    ) {

        html += `

            👟 Para completar el look,
            puedes utilizar unos zapas neutros
            que ya tengas.

            <br><br>

        `;

    }


    /* =====================================================
       TOTAL
    ===================================================== */

    let total = 0;


    if (parteSuperior) {

        total +=
            parteSuperior.precio;

    }


    if (parteInferior) {

        total +=
            parteInferior.precio;

    }


    if (total > 0) {

        html += `

            💰 <strong>
                Total aproximado:
                ${formatoPrecio(total)}
            </strong>

            <br><br>

        `;

    }


    html += `

        🖤 <strong>Estilo:</strong>
        ${escapeHTML(outfitData.style)}

        <br>

        🎨 <strong>Color:</strong>
        ${escapeHTML(outfitData.color)}

        <br><br>

        Si quieres, podemos hacer otro outfit
        con una combinación diferente 👀.

    `;


    outfitMode =
        false;


    return html;

}

