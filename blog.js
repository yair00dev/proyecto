const peliculas = [
  {
    nombre: "Parásitos",
    anio: 2019,
    director: "Bong Joon-ho",
    genero: "Suspenso · Drama",
    puntuacion: 5,
    color: "#31544d",
    resena: "Una comedia negra que se transforma poco a poco en un thriller sobre la desigualdad. Dos familias, una casa y una escalera que lo dice todo sin necesidad de palabras. Cada escena está medida al milímetro y el giro de la segunda mitad te deja sin aliento."
  },
  {
    nombre: "El laberinto del fauno",
    anio: 2006,
    director: "Guillermo del Toro",
    genero: "Fantasía · Drama",
    puntuacion: 5,
    color: "#59405d",
    resena: "Un cuento oscuro ambientado en la posguerra española donde la fantasía sirve de refugio frente a la crueldad real. Ofelia es una protagonista inolvidable y sus criaturas, hechas con una imaginación desbordante, siguen impresionando."
  },
  {
    nombre: "Coco",
    anio: 2017,
    director: "Lee Unkrich",
    genero: "Animación · Familiar",
    puntuacion: 4,
    color: "#a84d2a",
    resena: "Una carta de amor a la cultura mexicana, la música y la memoria de quienes ya no están. Los colores del Día de Muertos llenan la pantalla y su historia recuerda por qué vale la pena compartir las películas en familia."
  }
];

function escaparXml(texto) {
  return texto.replace(/[<>&'"]/g, (caracter) => {
    const entidades = {
      "<": "&lt;",
      ">": "&gt;",
      "&": "&amp;",
      "'": "&apos;",
      '"': "&quot;"
    };
    return entidades[caracter];
  });
}

function dividirTitulo(titulo, maxCaracteres = 16) {
  const lineas = [];
  let linea = "";

  titulo.split(" ").forEach((palabra) => {
    const siguiente = linea ? `${linea} ${palabra}` : palabra;
    if (siguiente.length > maxCaracteres && linea) {
      lineas.push(linea);
      linea = palabra;
    } else {
      linea = siguiente;
    }
  });

  if (linea) {
    lineas.push(linea);
  }

  return lineas;
}

function crearPoster(titulo, color) {
  const lineas = dividirTitulo(titulo)
    .map((linea, indice) => `<tspan x="52" dy="${indice === 0 ? 0 : 37}">${escaparXml(linea)}</tspan>`)
    .join("");
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="640" height="420" viewBox="0 0 640 420">
      <defs>
        <linearGradient id="fondo" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${color}"/>
          <stop offset="1" stop-color="#111a24"/>
        </linearGradient>
        <linearGradient id="luz" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#f2c98f" stop-opacity=".85"/>
          <stop offset="1" stop-color="#e7ad62" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <rect width="640" height="420" fill="url(#fondo)"/>
      <circle cx="488" cy="104" r="118" fill="url(#luz)"/>
      <path d="M0 335 190 190l112 105 112-155 226 185v95H0Z" fill="#101722" fill-opacity=".72"/>
      <path d="M0 367 184 273l110 70 127-111 219 120v68H0Z" fill="#0b121b" fill-opacity=".7"/>
      <rect x="22" y="22" width="596" height="376" rx="4" fill="none" stroke="#f3e5ca" stroke-opacity=".38"/>
      <text x="52" y="72" fill="#f2c98f" font-family="Arial, sans-serif" font-size="13" font-weight="700" letter-spacing="3">CINEBLOG · SELECCIÓN</text>
      <text x="52" y="258" fill="#fff8eb" font-family="Georgia, serif" font-size="34" font-weight="700">${lineas}</text>
      <text x="52" y="365" fill="#e1d5c3" font-family="Arial, sans-serif" font-size="12" letter-spacing="2">LUZ · CÁMARA · EMOCIÓN</text>
    </svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function crearCalificacion(puntuacion, clase) {
  const contenedor = document.createElement("p");
  contenedor.className = clase;

  const estrellas = document.createElement("span");
  estrellas.className = "rating-stars";
  estrellas.setAttribute("aria-label", `Calificación: ${puntuacion} de 5 estrellas`);
  estrellas.textContent = `${"★".repeat(puntuacion)}${"☆".repeat(5 - puntuacion)}`;

  const etiqueta = document.createElement("span");
  etiqueta.className = "rating-label";
  etiqueta.textContent = `${puntuacion}.0 / 5`;

  contenedor.append(estrellas, etiqueta);
  return contenedor;
}

function crearTarjetaPelicula(pelicula) {
  const tarjeta = document.createElement("article");
  tarjeta.className = "movie-card";

  const marcoPoster = document.createElement("div");
  marcoPoster.className = "movie-poster-wrap";

  const poster = document.createElement("img");
  poster.className = "movie-poster";
  poster.src = crearPoster(pelicula.nombre, pelicula.color);
  poster.alt = `Póster ilustrado de ${pelicula.nombre}`;
  poster.loading = "lazy";

  const genero = document.createElement("span");
  genero.className = "movie-genre";
  genero.textContent = pelicula.genero;
  marcoPoster.append(poster, genero);

  const contenido = document.createElement("div");
  contenido.className = "movie-content";

  const meta = document.createElement("p");
  meta.className = "movie-meta";
  meta.textContent = `${pelicula.anio} · Dirigida por ${pelicula.director}`;

  const titulo = document.createElement("h3");
  titulo.className = "movie-title";
  titulo.textContent = pelicula.nombre;

  const calificacion = crearCalificacion(pelicula.puntuacion, "movie-rating");

  const sinopsis = document.createElement("p");
  sinopsis.className = "movie-synopsis";
  sinopsis.textContent = pelicula.resena;

  const botonMeGusta = document.createElement("button");
  botonMeGusta.className = "like-button";
  botonMeGusta.type = "button";
  botonMeGusta.setAttribute("aria-pressed", "false");
  botonMeGusta.innerHTML = '<span aria-hidden="true">♡</span><span>Me gusta</span>';
  botonMeGusta.addEventListener("click", () => {
    const leGusta = botonMeGusta.getAttribute("aria-pressed") !== "true";
    botonMeGusta.setAttribute("aria-pressed", String(leGusta));
    botonMeGusta.innerHTML = leGusta
      ? '<span aria-hidden="true">♥</span><span>Te gusta</span>'
      : '<span aria-hidden="true">♡</span><span>Me gusta</span>';
  });

  contenido.append(meta, titulo, calificacion, sinopsis, botonMeGusta);
  tarjeta.append(marcoPoster, contenido);
  return tarjeta;
}

function crearTarjetaResena(pelicula) {
  const tarjeta = document.createElement("article");
  tarjeta.className = "review-card";

  const comilla = document.createElement("span");
  comilla.className = "review-quote-mark";
  comilla.setAttribute("aria-hidden", "true");
  comilla.textContent = "“";

  const meta = document.createElement("p");
  meta.className = "review-meta";
  meta.textContent = `${pelicula.genero} · ${pelicula.anio}`;

  const titulo = document.createElement("h3");
  titulo.textContent = pelicula.nombre;

  const reseña = document.createElement("blockquote");
  reseña.textContent = pelicula.resena;

  const calificacion = crearCalificacion(pelicula.puntuacion, "review-rating");
  tarjeta.append(comilla, meta, titulo, reseña, calificacion);
  return tarjeta;
}

const contenedorPeliculas = document.getElementById("lista-peliculas");
const contenedorResenas = document.getElementById("lista-resenas");

if (!contenedorPeliculas || !contenedorResenas) {
  console.error("No se encontraron los contenedores necesarios para mostrar películas y reseñas.");
} else {
  peliculas.forEach((pelicula) => {
    contenedorPeliculas.append(crearTarjetaPelicula(pelicula));
    contenedorResenas.append(crearTarjetaResena(pelicula));
  });
}
