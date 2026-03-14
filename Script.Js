document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();

    const destino = document.querySelector(this.getAttribute("href"));

    destino.scrollIntoView({
      behavior: "smooth"
    });
  });
});

const elementos = document.querySelectorAll(".aparecer")

function mostrarElementos(){
const alturaTela = window.innerHeight

elementos.forEach(function(el){
const distancia = el.getBoundingClientRect().top

if(distancia < alturaTela - 100){
el.classList.add("visivel")
}
})
}

window.addEventListener("scroll", mostrarElementos)