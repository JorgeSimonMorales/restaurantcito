// =========================
// CARRITO AVANZADO
// =========================

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// Actualizar contador del navbar
function actualizarContador() {
    const contador = document.getElementById("contador-carrito");
    const totalItems = carrito.reduce((acc, item) => acc + item.cantidad, 0);
    contador.textContent = totalItems;
}

// Guardar en localStorage
function guardarCarrito() {
    localStorage.setItem("carrito", JSON.stringify(carrito));
    actualizarContador();
}

// Agregar producto
document.querySelectorAll(".agregar-carrito").forEach(boton => {
    boton.addEventListener("click", () => {
        const nombre = boton.dataset.producto;
        const precio = Number(boton.dataset.precio);

        const existente = carrito.find(item => item.nombre === nombre);

        if (existente) {
            existente.cantidad++;
        } else {
            carrito.push({
                nombre,
                precio,
                cantidad: 1
            });
        }

        guardarCarrito();
        alert(`✅ ${nombre} agregado al carrito`);
    });
});

// Inicializar contador al cargar
actualizarContador();


// =========================
// MODO OSCURO
// =========================

const toggleDark = document.getElementById("toggle-dark");

// Cargar preferencia guardada
if (localStorage.getItem("modoOscuro") === "true") {
    document.body.classList.add("dark-mode");
    toggleDark.checked = true;
}

// Cambiar modo
toggleDark.addEventListener("change", () => {
    document.body.classList.toggle("dark-mode");

    const activo = document.body.classList.contains("dark-mode");
    localStorage.setItem("modoOscuro", activo);
});