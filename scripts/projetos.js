const listaProjetos = document.querySelector(".lista-projetos");
const projetos = Array.from(listaProjetos.querySelectorAll(".projeto"));
const quantidadePorLote = 6;
let proximoIndice = 0;
let observador;

function mostrarProximosProjetos() {
  const fimDoLote = Math.min(proximoIndice + quantidadePorLote, projetos.length);

  for (; proximoIndice < fimDoLote; proximoIndice += 1) {
    const projeto = projetos[proximoIndice];
    projeto.hidden = false;
    projeto.classList.add("projeto--animavel");
    observador.observe(projeto);
  }

  if (observador && proximoIndice < projetos.length) {
    observador.observe(projetos[proximoIndice - 1]);
  }
}

if ("IntersectionObserver" in window) {
  projetos.forEach((projeto) => {
    projeto.hidden = true;
  });

  observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        entrada.target.classList.toggle(
          "projeto--visivel",
          entrada.isIntersecting,
        );

        if (
          entrada.isIntersecting &&
          entrada.target === projetos[proximoIndice - 1]
        ) {
          mostrarProximosProjetos();
        }
      });
    },
    { threshold: 0.05 },
  );

  mostrarProximosProjetos();
} else {
  projetos.forEach((projeto) => {
    projeto.hidden = false;
    projeto.classList.add("projeto--visivel");
  });
}
