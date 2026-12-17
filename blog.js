// Datos de las películas (si "imagen" queda vacía, se genera un póster de ejemplo)
const peliculas = [
  {
    nombre: "Parásitos",
    anio: 2019,
    director: "Bong Joon-ho",
    puntuacion: 5,
    imagen: "",
    color: "#2F5D50",
    resena: "Una comedia negra que se transforma poco a poco en un thriller sobre la desigualdad. Dos familias, una casa y una escalera que lo dice todo sin necesidad de palabras. Cada escena está medida al milímetro y el giro de la segunda mitad te deja sin aliento."
  },
  {
    nombre: "El laberinto del fauno",
    anio: 2006,
    director: "Guillermo del Toro",
    puntuacion: 5,
    imagen: "",
    color: "#5B3A63",
    resena: "Un cuento oscuro ambientado en la posguerra española donde la fantasía sirve de refugio frente a la crueldad real. Ofelia es una protagonista inolvidable y las criaturas, hechas casi todas con maquillaje y efectos prácticos, siguen impresionando hoy."
  },
  {
    nombre: "Coco",
    anio: 2017,
    director: "Lee Unkrich",
    puntuacion: 4,
    imagen: "",
    color: "#B5541C",
    resena: "Una carta de amor a la cultura mexicana, a la música y a la memoria de quienes ya no están. Los colores del Día de Muertos llenan la pantalla y el final consigue emocionar a cualquiera, con la canción Recuérdame como pieza central."
  }
];

// Póster de ejemplo generado como imagen SVG
function crearPoster(titulo, color) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="400" height="600" viewBox="0 0 400 600">
      <rect width="400" height="600" fill="${color}"/>
      <rect x="24" y="24" width="352" height="552" fill="none" stroke="#ffffff" stroke-opacity=".5" stroke-width="3"/>
      <text x="200" y="300" text-anchor="middle" fill="#fff"
            font-family="Georgia, serif" font-size="38" font-weight="bold">${titulo}</text>
    </svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

// Convierte la puntuación en estrellas
function estrellas(n) {
  return "★".repeat(n) + "☆".repeat(5 - n);
}

// Dibuja cada película en la página
const contenedor = document.getElementById("lista-peliculas");

peliculas.forEach((p) => {
  const articulo = document.createElement("article");

  const img = document.createElement("img");
  img.src = p.imagen || crearPoster(p.nombre, p.color);
  img.alt = "Póster de " + p.nombre;
  img.onerror = () => { img.src = crearPoster(p.nombre, p.color); };

  const texto = document.createElement("div");

  const titulo = document.createElement("h2");
  titulo.textContent = p.nombre;

  const datos = document.createElement("p");
  datos.className = "datos";
  datos.textContent = `${p.anio}, dirigida por ${p.director}`;

  const stars = document.createElement("p");
  stars.className = "estrellas";
  stars.textContent = estrellas(p.puntuacion);

  const resena = document.createElement("p");
  resena.textContent = p.resena;

  // Botón "Me gusta"
  let likes = 0;
  const boton = document.createElement("button");
  boton.textContent = "Me gusta (0)";
  boton.addEventListener("click", () => {
    likes++;
    boton.textContent = `Me gusta (${likes})`;
  });

  texto.append(titulo, datos, stars, resena, boton);
  articulo.append(img, texto);
  contenedor.append(articulo);
});