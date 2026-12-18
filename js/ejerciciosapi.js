const divResultado = document.getElementById("lista-usuarios");
const baseURL = 'https://jsonplaceholder.typicode.com/posts'
async function obtenerPosts() {
    const resultado2 = await fetch(`${baseURL}`);
    const posts = await resultado2.json();
    let contenido = "";

    for (const post of posts) {
        contenido += `<p>${post.title} - <button onclick="obtenerDetalles(${post.id})">Ver destalles</button></p>`;
    }
    divResultado.innerHTML = contenido;
}

async function obtenerDetalles(id) {
    const resultado2 = await fetch(`${baseURL}/${id}`);
    const post = await resultado2.json();
    let contenido = "";
    contenido += `<p>${post.id} - ${post.title} - ${post.body}<button onclick="obtenerPosts();">Volver</button>`
    divResultado.innerHTML = contenido;
}

async function crearPost() {
    const idRegistro = document.getElementById("id").value;
    const titleRegistro = document.getElementById("title").value;
    const bodyRegistro = document.getElementById("body").value;
    const resultado =await fetch(`${baseURL}`, {
        method: 'POST',
        body: JSON.stringify({
            title: titleRegistro,
            body: bodyRegistro,
            userId: idRegistro,
        }),
        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        },
    })
    const post =await resultado.json();
    let contenido = "";
    contenido += `<p>${post.id} - ${post.title} - ${post.body}<button onclick="obtenerPosts();">Volver</button>`
    divResultado.innerHTML = contenido;
}