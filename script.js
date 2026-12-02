// Menú hamburguesa
const hamburguesa = document.getElementById('hamburguesa');
const menu = document.getElementById('menu');

hamburguesa.addEventListener('click', () => {
  menu.classList.toggle('abierto');
  hamburguesa.textContent = menu.classList.contains('abierto') ? '✕' : '☰';
});

// Cerrar menú al hacer clic en un enlace
menu.querySelectorAll('a').forEach(enlace => {
  enlace.addEventListener('click', () => {
    menu.classList.remove('abierto');
    hamburguesa.textContent = '☰';
  });
});

// Animación suave al hacer scroll
document.querySelectorAll('a[href^="#"]').forEach(enlace => {
  enlace.addEventListener('click', e => {
    const destino = document.querySelector(enlace.getAttribute('href'));
    if (destino) {
      e.preventDefault();
      destino.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Aparición de tarjetas al hacer scroll
const observador = new IntersectionObserver(entradas => {
  entradas.forEach(entrada => {
    if (entrada.isIntersecting) {
      entrada.target.style.opacity = '1';
      entrada.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.tarjeta, .metodo, .glosario, .dato').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(25px)';
  el.style.transition = 'opacity .6s ease, transform .6s ease';
  observador.observe(el);
});

/* ===== MAPA INTERACTIVO DEL PERÚ ===== */
const regionesMapa = [
  { nombre: "Cajamarca", x: 165, y: 105, zona: "Norte andino", altura: "1,200 – 2,000 msnm", perfil: "Chocolate, caramelo, cítricos", dato: "Cuna del café Chirinos, uno de los más premiados del Perú." },
  { nombre: "Amazonas", x: 195, y: 150, zona: "Norte andino", altura: "1,000 – 1,900 msnm", perfil: "Frutal, floral, acidez brillante", dato: "Las provincias de Rodríguez de Mendoza y Utcubamba producen cafés de alta gama." },
  { nombre: "San Martín", x: 235, y: 195, zona: "Nororiental", altura: "800 – 1,600 msnm", perfil: "Nueces, cacao, dulzor intenso", dato: "Gran productor de café arábigo y robusta en la selva alta." },
  { nombre: "Huánuco", x: 215, y: 255, zona: "Centro", altura: "900 – 1,800 msnm", perfil: "Herbal, frutal tropical", dato: "El valle del Monzón es uno de los valles cafetaleros más importantes del centro del país." },
  { nombre: "Pasco / Junín", x: 230, y: 300, zona: "Centro", altura: "1,000 – 1,900 msnm", perfil: "Panela, frutas amarillas, balance", dato: "La zona de Villa Rica (Oxapampa) produce cafés de especialidad muy cotizados." },
  { nombre: "Cusco", x: 265, y: 395, zona: "Sur", altura: "1,200 – 2,000 msnm", perfil: "Floral, jazmín, té, elegante", dato: "La Convención es la capital cafetalera cusqueña, con cafés exóticos de altura." },
  { nombre: "Puno", x: 290, y: 465, zona: "Sur", altura: "1,000 – 1,700 msnm", perfil: "Frutal, acidez viva, cuerpo medio", dato: "Sandia es su principal provincia cafetalera, con producción en alza." },
  { nombre: "Ayacucho / Apurímac", x: 235, y: 415, zona: "Sur", altura: "900 – 1,700 msnm", perfil: "Cacao, especias, dulzor", dato: "Apurímac es una de las regiones cafetaleras con más tradición del sur andino." }
];

const capaPuntos = document.getElementById("puntos-mapa");
const SVG_NS = "http://www.w3.org/2000/svg";

regionesMapa.forEach((r, i) => {
  const punto = document.createElementNS(SVG_NS, "circle");
  punto.setAttribute("cx", r.x);
  punto.setAttribute("cy", r.y);
  punto.setAttribute("r", 9);
  punto.setAttribute("fill", "#b07d4f");
  punto.setAttribute("stroke", "#f5ead9");
  punto.setAttribute("stroke-width", "2");
  punto.classList.add("punto-mapa");
  punto.addEventListener("click", () => mostrarRegion(i, punto));
  capaPuntos.appendChild(punto);

  const texto = document.createElementNS(SVG_NS, "text");
  texto.setAttribute("x", r.x);
  texto.setAttribute("y", r.y - 15);
  texto.setAttribute("text-anchor", "middle");
  texto.setAttribute("fill", "#f5ead9");
  texto.setAttribute("font-size", "11");
  texto.textContent = r.nombre;
  capaPuntos.appendChild(texto);
});

function mostrarRegion(i, punto) {
  document.querySelectorAll(".punto-mapa").forEach(p => p.classList.remove("activo"));
  punto.classList.add("activo");
  const r = regionesMapa[i];
  document.getElementById("info-titulo").textContent = "📍 " + r.nombre;
  document.getElementById("info-texto").textContent = r.dato;
  document.getElementById("info-stats").innerHTML =
    `<div class="stat"><strong>Zona:</strong> ${r.zona}</div>
     <div class="stat"><strong>Altura:</strong> ${r.altura}</div>
     <div class="stat"><strong>Perfil de taza:</strong> ${r.perfil}</div>`;
}

/* ===== LIGHTBOX GALERÍA ===== */
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");

document.querySelectorAll(".galeria-grid figure").forEach(fig => {
  fig.addEventListener("click", () => {
    const img = fig.querySelector("img");
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = fig.querySelector("figcaption").textContent;
    lightbox.classList.add("abierto");
    document.body.style.overflow = "hidden";
  });
});

function cerrarLightbox() {
  lightbox.classList.remove("abierto");
  document.body.style.overflow = "";
}
document.getElementById("lightbox-cerrar").addEventListener("click", cerrarLightbox);
lightbox.addEventListener("click", e => { if (e.target === lightbox) cerrarLightbox(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") cerrarLightbox(); });

/* ===== FORMULARIO ===== */
document.getElementById("formulario").addEventListener("submit", function(e) {
  // Si no se ha configurado formspree, se abre el cliente de correo con mailto.
  // Para usar Formspree: cambia el atributo action por https://formspree.io/f/TU-ID
  if (this.action.includes("tucorreo@ejemplo.com")) {
    e.preventDefault();
    const nombre = document.getElementById("nombre").value;
    const asunto = document.getElementById("asunto").value;
    const mensaje = document.getElementById("mensaje").value;
    const cuerpo = encodeURIComponent(mensaje + "\n\n— " + nombre);
    window.location.href = `mailto:tucorreo@ejemplo.com?subject=${encodeURIComponent(asunto)}&body=${cuerpo}`;
    this.reset();
    let aviso = this.querySelector(".form-exito");
    if (!aviso) {
      aviso = document.createElement("p");
      aviso.className = "form-exito";
      aviso.textContent = "✅ ¡Gracias por tu mensaje! Te responderemos pronto.";
      this.appendChild(aviso);
    }
    aviso.style.display = "block";
  }
});
