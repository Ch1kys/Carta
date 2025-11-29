// Utilidades
const $ = (sel) => document.querySelector(sel);

const irACarta = () => {
  document.getElementById('bienvenida').classList.add('oculto');
  document.getElementById('carta1').classList.remove('oculto');
};

// Navegación
//const irACarta = () => {
  //$('#bienvenida').classList.add('oculto');
  //$('#carta1').classList.remove('oculto');
//};

// Abrir carta + pétalos
const abrirCarta = (idSobre) => {
  const sobre = $(idSobre);
  if (!sobre) return;
  sobre.classList.add('abierto');
  lanzarPetalos(22); // cantidad de pétalos
};

// Pétalos animados
const lanzarPetalos = (cantidad = 18) => {
  const cont = $('#petalos');
  const colores = ['#ff9bb3', '#ffc0cb', '#ffd1dc', '#f6b9cf'];
  for (let i = 0; i < cantidad; i++) {
    const petalo = document.createElement('div');
    petalo.className = 'petalo';
    const size = 14 + Math.random() * 12;
    petalo.style.width = `${size}px`;
    petalo.style.height = `${size + 6}px`;
    petalo.style.left = `${Math.random() * 100}vw`;
    petalo.style.top = `${-Math.random() * 20}vh`;
    petalo.style.background = colores[Math.floor(Math.random()*colores.length)];
    petalo.style.animationDelay = `${Math.random() * 1.2}s`;
    petalo.style.transform = `rotate(${Math.random()*180}deg)`;
    cont.appendChild(petalo);

    // limpiar después de la animación
    setTimeout(() => petalo.remove(), 6000);
  }
};

// Eventos
window.addEventListener('DOMContentLoaded', () => {
     document.getElementById('btnIrCarta').addEventListener('click', irACarta);
  // Botón de bienvenida
  $('#btnIrCarta').addEventListener('click', irACarta);

  // Carta 1
  $('#btnAbrir1').addEventListener('click', () => abrirCarta('#carta1 .sobre'));
  $('#btnSiguiente').addEventListener('click', () => {
    $('#carta1').classList.add('oculto');
    $('#carta2').classList.remove('oculto');
    // cierre visual por si venimos abiertos
    $('#carta1 .sobre').classList.remove('abierto');
  });

  // Carta 2
  $('#btnAbrir2').addEventListener('click', () => abrirCarta('#carta2 .sobre'));
  $('#btnVolver').addEventListener('click', () => {
    $('#carta2').classList.add('oculto');
    $('#carta1').classList.remove('oculto');
    $('#carta2 .sobre').classList.remove('abierto');
  });
});
