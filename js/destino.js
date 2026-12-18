async function cargarDetalle() {
  // 1. Leer el id que viene en la URL con URLSearchParams
  //    y convertirlo a número con Number(...)
  const parametros = new URLSearchParams(window.location.search);
  const id = Number(parametros.get("id"));

  // 2. fetch a "datos/destinos.json" y buscar el destino con find

  const respuesta = await fetch("datos/destinos.json");
  const destinos = await respuesta.json();
  const destino = destinos.find((d) => d.id === id);

  // 3. Si no existe, mostrar "Destino no encontrado" en #detalle-nombre y terminar (return)

  if (!destino) {
    document.getElementById("detalle-nombre").textContent = "Destino no encontrado";
    document.getElementById("detalle-clima").textContent = "";
    return;
  }

  // 4. Llenar cada elemento con getElementById:
  //    detalle-imagen (src y alt), detalle-region, detalle-nombre, detalle-lugar,
  //    detalle-descripcion, detalle-horario, detalle-precio, detalle-llegar

  document.title = destino.nombre + " | Explora SV";
  document.getElementById("detalle-imagen").src = destino.imagen;
  document.getElementById("detalle-imagen").alt = destino.nombre;
  document.getElementById("detalle-region").textContent = destino.region;
  document.getElementById("detalle-nombre").textContent = destino.nombre;
  document.getElementById("detalle-lugar").textContent = destino.municipio + " - " + destino.categoria;
  document.getElementById("detalle-descripcion").textContent = destino.descripcion;
  document.getElementById("detalle-horario").textContent = destino.horario;
  document.getElementById("detalle-llegar").textContent = destino.comoLlegar;

  if (destino.precioDesde === 0) {
    document.getElementById("detalle-precio").textContent = "Gratis";
  } else {
    document.getElementById("detalle-precio").textContent = `Desde $${destino.precioDesde} por persona`;
  }

  // 5. Recorrer destino.queHacer con for...of y agregar un <li> a #detalle-que-hacer

  const lista = document.getElementById("detalle-que-hacer");
  lista.innerHTML = "";
    for (const actividad of destino.queHacer) {
    lista.innerHTML += `<li>${actividad}</li>`;
  } 

  // 6. Extra: llamar a mostrarClima(destino.lat, destino.lon)

  mostrarClima(destino.lat, destino.lon);

}

async function mostrarClima(lat, lon) {
  // Extra: fetch a Open-Meteo con current=temperature_2m,wind_speed_10m
  // y mostrar la temperatura y el viento en #detalle-clima

  const zona = document.getElementById("detalle-clima");
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m`;
    const respuesta = await fetch(url);
    const datos = await respuesta.json();
    zona.textContent = `${datos.current.temperature_2m} °C - viento ${datos.current.wind_speed_10m} km/h`;
  } catch (error) {
    zona.textContent = "No se pudo cargar el clima";
  }
}
