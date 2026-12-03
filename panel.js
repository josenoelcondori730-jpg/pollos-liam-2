const formularioLogin = document.querySelector("#form-login");
const panelPrivado = document.querySelector("#panel-privado");
const estadoPanel = document.querySelector("#estado-panel");
const botonReintentarResumen = document.querySelector("#reintentar-resumen");
const estadoPedidos = document.querySelector("#estado-pedidos");
const listaPedidos = document.querySelector("#lista-pedidos");
const botonReintentarPedidos = document.querySelector("#reintentar-pedidos");

async function leerJson(respuesta) {
  let datos;
  try {
    datos = await respuesta.json();
  } catch (error) {
    throw new Error(`El servidor envió una respuesta inválida (HTTP ${respuesta.status}).`);
  }
  if (!respuesta.ok) {
    const fallo = new Error(datos.error || `Error HTTP ${respuesta.status}.`);
    fallo.status = respuesta.status;
    throw fallo;
  }
  return datos;
}

function mostrarLogin() {
  formularioLogin.hidden = false;
  panelPrivado.hidden = true;
}

async function cargarResumen() {
  estadoPanel.textContent = "Cargando los indicadores de hoy...";
  estadoPanel.className = "cargando";
  botonReintentarResumen.hidden = true;
  try {
    const respuesta = await fetch("resumen.php", { headers: { Accept: "application/json" } });
    const datos = await leerJson(respuesta);
    document.querySelector("#total-pedidos").textContent = datos.pedidos;
    document.querySelector("#pedidos-pendientes").textContent = datos.pendientes;
    document.querySelector("#pedidos-entregados").textContent = datos.entregados;
    document.querySelector("#total-estimado").textContent =
      `Bs ${Number(datos.total_estimado).toFixed(2)}`;
    document.querySelector("#fecha-resumen").textContent = `Fecha: ${datos.fecha}`;
    estadoPanel.textContent = "";
    estadoPanel.className = "";
  } catch (error) {
    console.error("No se pudo cargar el resumen del panel:", error);
    estadoPanel.textContent = "No pudimos cargar los indicadores. Comprueba la conexión e inténtalo otra vez.";
    estadoPanel.className = "error";
    botonReintentarResumen.hidden = false;
    if (error.status === 401) {
      mostrarLogin();
      estadoPanel.textContent = "Tu sesión terminó. Inicia sesión de nuevo.";
    }
  }
}

async function cargarPedidos() {
  estadoPedidos.textContent = "Cargando los pedidos recientes...";
  estadoPedidos.className = "cargando";
  botonReintentarPedidos.hidden = true;
  listaPedidos.replaceChildren();

  try {
    const respuesta = await fetch("pedidos.php?accion=recientes", {
      headers: { Accept: "application/json" },
    });
    const pedidos = await leerJson(respuesta);
    if (!Array.isArray(pedidos)) throw new Error("pedidos.php devolvió una lista inválida.");

    pedidos.forEach(pedido => {
      const fila = document.createElement("tr");
      [
        pedido.id,
        pedido.cliente_nombre,
        pedido.cliente_telefono || "—",
        pedido.producto,
        pedido.cantidad,
        pedido.ubicacion,
        pedido.fecha_hora_entrega,
        pedido.entregado ? "Entregado" : "Pendiente",
      ].forEach(valor => {
        const celda = document.createElement("td");
        celda.textContent = String(valor);
        fila.append(celda);
      });
      listaPedidos.append(fila);
    });

    estadoPedidos.textContent = pedidos.length === 0
      ? "Todavía no hay pedidos registrados."
      : `Mostrando los ${pedidos.length} pedidos más recientes.`;
    estadoPedidos.className = pedidos.length === 0 ? "vacio" : "ok";
  } catch (error) {
    console.error("No se pudieron cargar los pedidos recientes:", error);
    if (error.status === 401) {
      mostrarLogin();
      estadoPanel.textContent = "Tu sesión terminó. Inicia sesión de nuevo.";
      estadoPanel.className = "error";
      return;
    }
    estadoPedidos.textContent = "No pudimos cargar los pedidos. Comprueba la conexión e inténtalo otra vez.";
    estadoPedidos.className = "error";
    botonReintentarPedidos.hidden = false;
  }
}

async function cargarDatosPanel() {
  await Promise.all([cargarResumen(), cargarPedidos()]);
}

async function comprobarSesion() {
  estadoPanel.textContent = "Comprobando sesión...";
  estadoPanel.className = "cargando";
  try {
    const respuesta = await fetch("login.php", { headers: { Accept: "application/json" } });
    const datos = await leerJson(respuesta);
    if (!datos.autenticado) {
      mostrarLogin();
      estadoPanel.textContent = "";
      estadoPanel.className = "";
      return;
    }
    formularioLogin.hidden = true;
    panelPrivado.hidden = false;
    document.querySelector("#saludo-usuario").textContent = `Hola, ${datos.usuario.nombre}.`;
    await cargarDatosPanel();
  } catch (error) {
    console.error("No se pudo comprobar la sesión:", error);
    mostrarLogin();
    estadoPanel.textContent = "No pudimos comprobar la sesión. Intenta recargar la página.";
    estadoPanel.className = "error";
  }
}

formularioLogin.addEventListener("submit", async event => {
  event.preventDefault();
  if (!formularioLogin.reportValidity()) return;
  const boton = formularioLogin.querySelector('[type="submit"]');
  boton.disabled = true;
  estadoPanel.textContent = "Iniciando sesión...";
  estadoPanel.className = "cargando";
  try {
    const respuesta = await fetch("login.php", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        usuario: document.querySelector("#usuario").value,
        contrasena: document.querySelector("#contrasena").value,
      }),
    });
    const datos = await leerJson(respuesta);
    formularioLogin.reset();
    formularioLogin.hidden = true;
    panelPrivado.hidden = false;
    document.querySelector("#saludo-usuario").textContent = `Hola, ${datos.usuario.nombre}.`;
    await cargarDatosPanel();
  } catch (error) {
    console.error("No se pudo iniciar sesión:", error);
    estadoPanel.textContent = error.status === 401
      ? "Usuario o contraseña incorrectos."
      : "No pudimos iniciar sesión. Inténtalo de nuevo más tarde.";
    estadoPanel.className = "error";
  } finally {
    boton.disabled = false;
  }
});

document.querySelector("#cerrar-sesion").addEventListener("click", async () => {
  try {
    const respuesta = await fetch("login.php", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ accion: "cerrar-sesion" }),
    });
    await leerJson(respuesta);
    mostrarLogin();
    estadoPanel.textContent = "Sesión cerrada.";
    estadoPanel.className = "";
  } catch (error) {
    console.error("No se pudo cerrar la sesión:", error);
    estadoPanel.textContent = "No pudimos cerrar la sesión. Inténtalo otra vez.";
    estadoPanel.className = "error";
  }
});

botonReintentarResumen.addEventListener("click", cargarResumen);
botonReintentarPedidos.addEventListener("click", cargarPedidos);
comprobarSesion();