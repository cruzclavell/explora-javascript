const listaDestinos = document.getElementById("lista-destinos");
const botonDestacado = document.getElementById("botonDestacado");
const listaRegiones = document.getElementById("regiones"); // regiones
// Aquí se guardan los destinos cuando llegan del JSON
let destinos = [];

// 2. Texto del precio: "Gratis" o "Desde $5"
function textoPrecio(precio) {
  if (precio === 0) {
    return "Gratis";
  }
  return `Desde $${precio}`;
}

function crearTarjeta(destino) {
  return `<article class="tarjeta-destino">
          <img src="${destino.imagen}" alt=${destino.nombre}>
          <div class="tarjeta-cuerpo">
            <span class="etiqueta">${destino.region}</span>
            <h3>${destino.nombre}</h3>
            <p class="tarjeta-datos">${destino.categoria} - ${textoPrecio(destino.precioDesde)}</p>
            <button class="boton" onclick="verClima(${destino.id})">Detalles de clima</button>
            <p id="clima-${destino.id}">Aqui mostrare el resultado del clima</p>
            <a class="enlace-mas" href="destino.html?id=${destino.id}">Ver detalles →</a>
          </div>
        </article>`;
}

async function cargarDestinos() { // obtiene y convierte los archivos de nuestro json, aqui en fetch normalmente se usa la url
  const respuesta = await fetch("datos/destinos.json");
  destinos = await respuesta.json(); // convierte en objeto tipo javascr
  mostrarDestinos(destinos);
}

function mostrarDestacados() {
  if (botonDestacado.textContent === "Ver todos") {
    cargarDestinos();
    botonDestacado.textContent = "Ver destacados";
  } else {
    const destacados = destinos.filter((d) => d.destacado === true);
    botonDestacado.textContent = "Ver todos"
    mostrarDestinos(destacados);
  }
}

function mostrarDestinos(lista) {
  let contenido = "";
  for (let posicion = 0; posicion < lista.length; posicion++) {  // recorre los datos
    contenido += crearTarjeta(lista[posicion]);
  }
  listaDestinos.innerHTML = contenido;
}

// finaliza mostrar destinos

// comienza mostrar regiones

function crearRegion(nombreRegion, destinosRegion) {
    let nombres = "";
    for (const d of destinosRegion) {
        nombres += `<span class="region-desc">${d.nombre}</span>`;
    }

    return `<li>
        <a class="region" href="#lista-destinos" onclick="filtrarPorregion('${nombreRegion}')";>
            <span class="region-nombre">${nombreRegion}</span>
            ${nombres}
        </a>
    </li>`;
}

function mostrarRegiones(lista) {
    const nombresRegiones = [...new Set(lista.map((d) => d.region))]; // map saca las regiones, new Set quita los duplicados y los ... dentro de [ ] lo devuelven a un arreglo.
    let contenido = "";

    for (const nombre of nombresRegiones) {
        const deEstaRegion = lista.filter((d) => d.region === nombre);
        contenido += crearRegion(nombre, deEstaRegion);
    }

    listaRegiones.innerHTML = contenido;
}

async function cargarRegiones() {
    const respuesta = await fetch("datos/destinos.json");
    const lista = await respuesta.json();
    mostrarRegiones(lista);
}


// filtrar por region

function filtrarPorregion(nombreRegion){
  const resultado = destinos.filter((d)=>d.region===nombreRegion);
  mostrarDestinos(resultado);
}


// clima

async function verClima(id){
    const zona=document.getElementById(`clima-${id}`);
    const destino=destinos.find((destino)=>destino.id===id);
    zona.innerHTML = '<svg width="40" height="40" viewBox="0 0 50 50"><circle cx="25" cy="25" r="20" fill="none" stroke="#0b6e4f" stroke-width="5" stroke-dasharray="90 150"><animateTransform attributeName="transform" type="rotate" from="0 25 25" to="360 25 25" dur="1s" repeatCount="indefinite"/></circle></svg>';
    try{
    const url=`https://api.open-meteo.com/v1/forecast?latitude=${destino.lat}&longitude=${destino.lon}&current=temperature_2m,wind_speed_10m`;
    const respuesta=await fetch(url);
    const datos=await respuesta.json();
    zona.innerHTML=` temperatura: ${datos.current.temperature_2m} ${datos.current_units.temperature_2m} <br> Viento: ${datos.current.wind_speed_10m} ${datos.current_units.wind_speed_10m}`;
    }catch(error){
        zona.textContent="Error al obtener informacion";
    }
}

cargarRegiones();
cargarDestinos();



