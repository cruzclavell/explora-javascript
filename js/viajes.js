// Pega aquí la dirección de TU recurso "viajes" en MockAPI
const URL_API = "https://6b1c10e911ecea21e8b7dc3b.mockapi.io/api/v1/viajes";

// Guarda el id del viaje que se está editando (null = viaje nuevo)
let idEditando = null;


// ---------- 1. GET: leer y mostrar todos los viajes ----------
async function cargarViajes() {
  // a. Tomar #lista-viajes y #mensaje-lista con getElementById
  // b. fetch(URL_API) y convertir la respuesta con .json()
  // c. Vaciar la lista y recorrer los viajes con for...of
  // d. Por cada viaje, agregar un <article class="viaje"> con sus datos
  //    y los botones Editar y Eliminar (onclick con el id del viaje)
  // e. Mostrar cuántos viajes hay, o un mensaje si falla (try/catch)

  const lista = document.getElementById("mensaje-lista");
  const mensaje = document.getElementById("lista-viajes");
  mensaje.innerHTML = '<svg width="40" height="40" viewBox="0 0 50 50"><circle cx="25" cy="25" r="20" fill="none" stroke="#0b6e4f" stroke-width="5" stroke-dasharray="90 150"><animateTransform attributeName="transform" type="rotate" from="0 25 25" to="360 25 25" dur="1s" repeatCount="indefinite"/></circle></svg>';

  try {
    const respuesta = await fetch(URL_API);
    const viajes = await respuesta.json();

    lista.innerHTML = "";
    let totalPersonas = 0;
    for (const viaje of viajes) {
      totalPersonas += Number(viaje.personas) || 0;
      lista.innerHTML += `<article class="viaje">
              <h3>${viaje.region}</h3>
              <p><strong>${viaje.nombre}</strong> · ${viaje.correo}</p>
              <p>Llegada: ${viaje.llegada} · ${viaje.personas} persona(s)</p>
              <p>${viaje.comentarios}</p>
              <div class="viaje-botones">
              <button class="boton" onclick="editarViaje('${viaje.id}')">Editar</button>
              <button class="boton boton-claro" onclick="eliminarViaje('${viaje.id}')">Eliminar</button>
              </div>
              </article>`;
    }

    if (viajes.length == 0) {
      mensaje.textContent = "Aún no tienes viajes guardados";
    } else {
      mensaje.textContent = `Tienes ${viajes.length} viaje(s) guardado(s) con un total de ${totalPersonas} persona(s)`;
    }

  } catch (error) {
    mensaje.textContent = "No se pudieron cargar los viajes. Revisa la URL_API"
  }
}


// ---------- 2. POST (nuevo) o PUT (editar): guardar el formulario ----------
async function guardarViaje() {
  // a. Armar el objeto viaje con los .value del formulario
  // b. Validar que nombre, correo, llegada y región no estén vacíos
  // c. Si idEditando es null: POST a URL_API
  //    Si no: PUT a URL_API + "/" + idEditando
  // d. fetch con method, headers y body: JSON.stringify(viaje)
  // e. limpiarFormulario() y cargarViajes()

  const mensaje = document.getElementById("mensaje-form");

  const viaje = {
    nombre: document.getElementById("nombre").value,
    correo: document.getElementById("correo").value,
    llegada: document.getElementById("llegada").value,
    personas: document.getElementById("personas").value,
    region: document.getElementById("region").value,
    comentarios: document.getElementById("comentarios").value
  };

  

  if (viaje.nombre === "" || viaje.correo === "" || viaje.llegada === "" || viaje.region === "") {
    mensaje.textContent = "Completa nombre, correo, fecha de llegada y región";
    return;
  }

  let direccion = URL_API;
  let metodo = "POST";
  if (idEditando !== null) {
    direccion = URL_API + "/" + idEditando;
    metodo = "PUT";
  }

  mensaje.textContent = "Guardando...";

  try {
    const respuesta = await fetch(direccion, {
      method: metodo,
      headers: { "Content-type": "application/json" },
      body: JSON.stringify(viaje)
    });

    if (!respuesta.ok) {
      mensaje.textContent = `La API respondió con un error: ${respuesta.status}`;
      return;
    }

    if (metodo === "POST") {
      mensaje.textContent = "Viaje guardado";
    } else {
      mensaje.textContent = "Viaje Actualizado";
    }

    limpiarFormulario();
    cargarViajes();
  } catch (error) {
    mensaje.textContent = "No se pudo guardar el viaje";
  }

  localStorage.setItem("ultimoviaje"), JSON.stringify(viaje);
}


// ---------- 3. DELETE: eliminar un viaje por su id ----------
async function eliminarViaje(id) {
  // a. fetch(URL_API + "/" + id, { method: "DELETE" })
  // b. cargarViajes()
if(confirm("¿Eliminar este viaje?")===true){
  let direccion = URL_API;
  direccion =await fetch(URL_API + "/" + id, { method: "DELETE" });
  cargarViajes();
}else{
  cargarViajes();
}
  
}


// ---------- 4. GET de un solo viaje: cargarlo en el formulario para editar ----------
async function editarViaje(id) {
  // a. fetch(URL_API + "/" + id) y .json()
  // b. Poner cada dato en su campo con getElementById(...).value
  // c. idEditando = id
  // d. Cambiar el título a "Editar viaje", el botón a "Guardar cambios"
  //    y mostrar el botón Cancelar (hidden = false)

  const mensajeform = document.getElementById("titulo-form");
  const mensaje = document.getElementById("mensaje-form");
  const botonG = document.getElementById("boton-guardar");
  const botonC = document.getElementById("boton-cancelar");
  mensajeform.textContent = "Editar viaje";
  botonG.textContent = "Guardar cambios";

  if (botonC.classList = "visible") {
    botonC.classList.remove();
    botonC.classList.add("novisible");
  }

  try {
    const respuesta = await fetch(URL_API + "/" + id);
    const viaje = await respuesta.json();
    

    // b. Poner cada dato en su campo
    let fecha = new Date(viaje.llegada);
    const fechaFormateada = fecha.toISOString().split('T')[0];
    document.getElementById("nombre").value = viaje.nombre;
    document.getElementById("correo").value = viaje.correo;
    document.getElementById("llegada").value = fechaFormateada;
    document.getElementById("personas").value = viaje.personas;
    document.getElementById("region").value = viaje.region;
    document.getElementById("comentarios").value = viaje.comentarios;

    if (viaje.nombre === "" || viaje.correo === "" || viaje.llegada === "" || viaje.region === "") {
      mensaje.textContent = "Completa nombre, correo, fecha de llegada y región";
      return;
    }

    idEditando = id;

    if (!respuesta.ok) {
      mensaje.textContent = `La API respondió con un error: ${respuesta.status}`;
      return;
    }

    cargarViajes();
  } catch (error) {
    mensaje.textContent = "No se pudo guardar el viaje";
  }
}


// ---------- Funciones de apoyo ----------
function cancelarEdicion() {
  limpiarFormulario();
  document.getElementById("mensaje-form").textContent = "";
}

function limpiarFormulario() {
  document.getElementById("nombre").value = "";
  document.getElementById("correo").value = "";
  document.getElementById("llegada").value = "";
  document.getElementById("personas").value = "2";
  document.getElementById("region").value = "";
  document.getElementById("comentarios").value = "";

  idEditando = null;
  document.getElementById("titulo-form").textContent = "Nuevo viaje";
  document.getElementById("boton-guardar").textContent = "Guardar viaje";
  document.getElementById("boton-cancelar").hidden = true;
}

function cargarRegion(nombreRegion) {
  return `<option value="${nombreRegion}">${nombreRegion}</option>`;
}

function mostrarRegiones(lista) {
  const select = document.getElementById("region");
  const nombresRegiones = lista.map((d) => d.region);

  // Primera opción vacía, para que la validación de "región vacía" tenga sentido
  let contenido = `<option value="">Selecciona una región</option>`;

  for (const nombre of nombresRegiones) {
    contenido += cargarRegion(nombre);
  }

  select.innerHTML = contenido;
}

async function cargarRegiones() {
  try {
    const respuesta = await fetch("datos/destinos.json");
    const lista = await respuesta.json();
    mostrarRegiones(lista);
  } catch (error) {
    console.error("No se pudieron cargar las regiones", error);
  }
}




cargarRegiones();