// ── 1. SELECCIÓN DE ELEMENTOS CON JQUERY ────────────────────────────────
const $buscador = $("#buscador");
const $filtros = $("#filtros");
const $resultado = $("#resultado");
const $formulario = $("#pedido form");

let categoriaActiva = "todos";
let textoBuscado = "";
let catalogoListo = false;
const estadoCatalogo = document.querySelector("#estado-catalogo");
const reintentarCatalogo = document.querySelector("#reintentar-catalogo");
const selectorProducto = document.querySelector("#producto");
const estadoPedido = document.querySelector("#estado-pedido");

// ── 2. FUNCIÓN REACTIVA DE FILTRADO CON JQUERY ($.grep) ─────────────────
function actualizar() {
  const visibles = $.grep(productos, function (p) {
    const coincideCategoria = (categoriaActiva === "todos" ||
      String(p.categoria).toLocaleLowerCase() === categoriaActiva);
    const coincideTexto = p.nombre.toLowerCase().indexOf(textoBuscado.toLowerCase()) !== -1;
    return coincideCategoria && coincideTexto;
  });

  if (typeof preferencias !== "undefined" && preferencias.orden === "precio") {
    visibles.sort((a, b) => a.precio - b.precio || a.nombre.localeCompare(b.nombre));
  } else {
    visibles.sort((a, b) => a.nombre.localeCompare(b.nombre));
  }

  render(visibles);

  // Mensaje accesible y contador con jQuery
  $resultado.text(`Mostrando ${visibles.length} de ${productos.length} productos`);
}

// ── 3. FUNCIÓN DE PEDIDO DIRECTO DESDE TARJETAS CON JQUERY ──────────────
function seleccionarProductoEnFormulario(nombreProducto) {
  const $select = $("#producto");
  let encontrado = false;

  // Recorrer las opciones con el método .each() de jQuery
  $select.find("option").each(function () {
    const textoOpcion = $(this).text().toLowerCase();
    const valOpcion = $(this).val().toLowerCase();
    const busqueda = nombreProducto.toLowerCase();

    if (textoOpcion.includes(busqueda) || busqueda.includes(textoOpcion) || valOpcion.includes(busqueda)) {
      $(this).prop("selected", true);
      encontrado = true;
      return false; // Break del bucle $.each
    }
  });

  // Si no estaba en el select estático, jQuery crea y agrega la opción dinámicamente
  if (!encontrado) {
    $("<option>")
      .val(nombreProducto)
      .text(nombreProducto)
      .prop("selected", true)
      .appendTo($select);
  }

  // Desplazamiento suave con animación jQuery hacia el formulario
  $("html, body").stop().animate({
    scrollTop: $("#pedido").offset().top - 20
  }, 500);

  // Efecto visual de resaltado temporal con jQuery
  $select
    .css({ outline: "3px solid var(--color-principal)", transition: "outline 0.3s ease" })
    .delay(1000)
    .queue(function (next) {
      $(this).css("outline", "");
      next();
    });
}

// ── 4. EVENTOS DE BÚSQUEDA Y FILTRADO CON JQUERY ────────────────────────
$(function () {
  cargarCatalogo();

  const listaCarruselProductos = document.querySelector("#lista-productos");

  $("#producto-anterior").on("click", () => irAProducto(indiceProductoActivo - 1));
  $("#producto-siguiente").on("click", () => irAProducto(indiceProductoActivo + 1));

  $("#productos-dots").on("click", ".productos-carrusel-dot", function () {
    irAProducto(Number(this.dataset.indice));
  });

  listaCarruselProductos.addEventListener("scroll", actualizarIndicadorProductos, { passive: true });

  listaCarruselProductos.addEventListener("keydown", (event) => {
    if (event.target !== listaCarruselProductos) return;
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      const incremento = event.key === "ArrowRight" ? 1 : -1;
      irAProducto(indiceProductoActivo + incremento);
    }
  });

  let punteroCarruselActivo = null;
  let inicioArrastreCarrusel = 0;
  let scrollInicialCarrusel = 0;
  let arrastrandoCarrusel = false;
  let cancelarClickCarrusel = false;

  listaCarruselProductos.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (event.target instanceof Element &&
        event.target.closest("a, button, input, select, textarea, label, iframe")) return;

    punteroCarruselActivo = event.pointerId;
    inicioArrastreCarrusel = event.clientX;
    scrollInicialCarrusel = listaCarruselProductos.scrollLeft;
    arrastrandoCarrusel = false;
    listaCarruselProductos.setPointerCapture(event.pointerId);
  });

  listaCarruselProductos.addEventListener("pointermove", (event) => {
    if (event.pointerId !== punteroCarruselActivo) return;
    const desplazamiento = event.clientX - inicioArrastreCarrusel;
    if (Math.abs(desplazamiento) > 4) {
      arrastrandoCarrusel = true;
      listaCarruselProductos.classList.add("arrastrando");
      listaCarruselProductos.scrollLeft = scrollInicialCarrusel - desplazamiento;
      actualizarIndicadorProductos();
      if (event.cancelable) event.preventDefault();
    }
  });

  const finalizarArrastreCarrusel = (event) => {
    if (event.pointerId !== punteroCarruselActivo) return;
    punteroCarruselActivo = null;
    listaCarruselProductos.classList.remove("arrastrando");
    if (arrastrandoCarrusel) {
      cancelarClickCarrusel = true;
      window.setTimeout(() => {
        cancelarClickCarrusel = false;
      }, 0);
    }
  };

  listaCarruselProductos.addEventListener("pointerup", finalizarArrastreCarrusel);
  listaCarruselProductos.addEventListener("pointercancel", finalizarArrastreCarrusel);
  listaCarruselProductos.addEventListener("lostpointercapture", finalizarArrastreCarrusel);
  listaCarruselProductos.addEventListener("dragstart", (event) => event.preventDefault());
  listaCarruselProductos.addEventListener("click", (event) => {
    if (!cancelarClickCarrusel) return;
    event.preventDefault();
    event.stopPropagation();
    cancelarClickCarrusel = false;
  }, true);

  window.addEventListener("resize", () => irAProducto(indiceProductoActivo));

  $(".boton-desplegable, .boton-galeria").on("click", function () {
    const boton = this;
    const contenido = document.getElementById(boton.getAttribute("aria-controls"));

    if (!contenido) {
      console.error("No se encontró el contenido de la sección:", boton.getAttribute("aria-controls"));
      return;
    }

    const expandido = boton.getAttribute("aria-expanded") === "true";
    boton.setAttribute("aria-expanded", String(!expandido));
    contenido.hidden = expandido;
  });

  // Escuchar entrada en tiempo real en el buscador con .on("input")
  $buscador.on("input", function () {
    textoBuscado = $.trim($(this).val());
    actualizar();
  });

  $("#producto").on("change", function () {
    if (this.value !== "menu-personalizado") {
      $("#detalle-menu-contenedor").prop("hidden", true);
      $("#detalle-menu").val("");
    }
  });

  // Delegación de eventos ágil en la botonera de categorías
  $filtros.on("click", "button", function () {
    const $boton = $(this);
    categoriaActiva = $boton.data("categoria");

    // Alternar clases activas usando encadenamiento de jQuery
    $filtros.find("button").removeClass("activo");
    $boton.addClass("activo");

    actualizar();
  });

  // ── 5. PROCESAMIENTO Y VALIDACIÓN DEL FORMULARIO CON JQUERY ───────────
  $formulario.on("submit", function (event) {
    event.preventDefault();

    const formElement = this;
    if (!formElement.reportValidity()) {
      return;
    }

    // Validación de fecha no anterior a hoy con jQuery
    const $fecha = $("#fecha");
    const fechaElement = $fecha[0];
    if (fechaElement) {
      const hoy = new Date().toISOString().slice(0, 10);
      if ($fecha.val() < hoy) {
        fechaElement.setCustomValidity("La fecha de entrega no puede ser anterior a hoy.");
        fechaElement.reportValidity();

        // Escuchar una sola vez con .one() para limpiar el error
        $fecha.one("input", function () {
          fechaElement.setCustomValidity("");
        });
        return;
      }
    }

    // Serialización limpia de campos mediante jQuery .serializeArray()
    const arrayCampos = $(this).serializeArray();
    const datos = {};
    $.each(arrayCampos, function (_, campo) {
      datos[campo.name] = campo.value;
    });

    async function guardarPedido() {
      const botonEnviar = formElement.querySelector('[type="submit"]');
      try {
        if (!catalogoListo) {
          throw new Error("El menú todavía no está disponible. Inténtalo de nuevo en un momento.");
        }

        let lineasPedido;
        if (datos.producto === "menu-personalizado") {
          lineasPedido = [...productosDeMiMenu.entries()].map(([nombre, cantidad]) => {
            const producto = productos.find(item => item.nombre === nombre);
            if (!producto) throw new Error(`No se encontró "${nombre}" en el menú.`);
            return { producto_id: producto.id, cantidad };
          });
        } else {
          lineasPedido = [{
            producto_id: Number(datos.producto),
            cantidad: Number(datos.cantidad),
          }];
        }

        const pedido = {
          cliente_nombre: datos.nombre,
          cliente_telefono: datos.telefono || null,
          productos: lineasPedido,
          ubicacion: datos.ubicacion || "Sin especificar",
          fecha_hora_entrega: `${datos.fecha} ${datos.hora}:00`,
          terminos: datos.terminos === "on",
        };
        botonEnviar.disabled = true;
        const respuesta = await fetch("pedidos.php", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(pedido),
        });
        let resultado;
        try {
          resultado = await respuesta.json();
        } catch (error) {
          throw new Error(`Respuesta inválida del servidor (HTTP ${respuesta.status}).`);
        }
        if (!respuesta.ok || !resultado.ok) {
          throw new Error(resultado.error || `Error HTTP ${respuesta.status} al guardar el pedido.`);
        }

        const detalleMenu = datos.detalleMenu ? " Tu menú personalizado quedó registrado." : "";
        $(estadoPedido)
          .hide()
          .text(`¡Pedido registrado! Gracias ${datos.nombre || "cliente"}.${detalleMenu} Nos comunicaremos al teléfono indicado.`)
          .css({ color: "#2d6a4f", backgroundColor: "#d8f3dc", padding: "0.8rem", borderRadius: "4px" })
          .fadeIn(500);

        formElement.reset();
        $("#detalle-menu-contenedor").prop("hidden", true);
      } catch (error) {
        console.error("No se pudo guardar el pedido:", error);
        const mensaje = error instanceof Error ? error.message : "No se pudo guardar el pedido.";
        $(estadoPedido)
          .hide()
          .text(`❌ ${mensaje}`)
          .css({ color: "#9b2226", backgroundColor: "#f8d7da", padding: "0.8rem", borderRadius: "4px" })
          .fadeIn(500);
      } finally {
        botonEnviar.disabled = false;
      }
    }

    guardarPedido();
  });
});

// ── 6. VALIDACIONES COMPLEMENTARIAS CON EXPRESIONES REGULARES ───────────
const PATRONES = {
  telefono: /^[0-9]{7,8}$/,
  correo: /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i,
  ci: /^[0-9]{5,10}(-[0-9A-Za-z]{1,3})?$/,
};

console.log("Validación de teléfono local:", PATRONES.telefono.test("63050938"));

async function cargarCatalogo() {
  estadoCatalogo.textContent = "Cargando productos...";
  estadoCatalogo.className = "cargando";
  reintentarCatalogo.hidden = true;
  selectorProducto.disabled = true;
  $("#lista-productos").empty();

  try {
    const respuesta = await fetch("productos.php", { headers: { Accept: "application/json" } });
    if (!respuesta.ok) throw new Error(`productos.php respondió HTTP ${respuesta.status}.`);

    const datos = await respuesta.json();
    const validos = Array.isArray(datos) && datos.every(producto =>
      producto &&
      typeof producto.id === "number" &&
      Number.isInteger(producto.id) &&
      producto.id > 0 &&
      typeof producto.nombre === "string" &&
      typeof producto.precio === "number" &&
      Number.isFinite(producto.precio) &&
      typeof producto.categoria === "string" &&
      typeof producto.unidad === "string" &&
      typeof producto.stock === "number" &&
      Number.isInteger(producto.stock) &&
      producto.stock >= 0 &&
      typeof producto.disponible === "boolean"
    );
    if (!validos) throw new Error("productos.php devolvió productos con tipos o estructura inválidos.");

    productos.splice(0, productos.length, ...datos);
    catalogoListo = true;
    actualizar();
    actualizarSelectorProductos();
    if (typeof renderMenuCliente === "function") renderMenuCliente();

    if (productos.length === 0) {
      estadoCatalogo.textContent = "No hay productos para mostrar.";
      estadoCatalogo.className = "vacio";
    } else {
      estadoCatalogo.textContent = `Catálogo cargado: ${productos.length} productos.`;
      estadoCatalogo.className = "ok";
    }
  } catch (error) {
    console.error("No se pudo cargar el catálogo desde productos.php:", error);
    catalogoListo = false;
    productos.splice(0, productos.length);
    actualizar();
    if (typeof renderMenuCliente === "function") renderMenuCliente();
    selectorProducto.replaceChildren(new Option("No se pudo cargar el menú", ""));
    selectorProducto.disabled = true;
    estadoCatalogo.textContent = "No pudimos cargar el menú. Comprueba la conexión e inténtalo de nuevo.";
    estadoCatalogo.className = "error";
    reintentarCatalogo.hidden = false;
  }
}

function actualizarSelectorProductos() {
  selectorProducto.replaceChildren(new Option("Elige un producto", ""));
  productos.forEach(producto => {
    const opcion = new Option(producto.nombre, String(producto.id));
    opcion.disabled = !producto.disponible || producto.stock <= 0;
    selectorProducto.add(opcion);
  });
  selectorProducto.disabled = productos.length === 0;
}

reintentarCatalogo.addEventListener("click", cargarCatalogo);
