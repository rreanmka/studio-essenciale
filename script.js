
// STUDIO ESSENCIALE

console.log("Studio Essenciale carregado com sucesso!");

// Seleciona todos os links do menu
const linksMenu = document.querySelectorAll(".menu a");

// Percorre os links
linksMenu.forEach((link) => {

    link.addEventListener("click", () => {

        console.log("Navegando para:", link.getAttribute("href"));

    });

});

// ANIMAÇÕES AO ROLAR A PÁGINA

const elementosAnimados = document.querySelectorAll(
    ".hero-conteudo, .hero-imagem, .sobre-conteudo, .secao-titulo, .servico-card, .galeria-foto, .contato"
);

elementosAnimados.forEach((elemento) => {
    elemento.classList.add("revelar");
});

const observador = new IntersectionObserver((elementos) => {

    elementos.forEach((elemento) => {

        if (elemento.isIntersecting) {
            elemento.target.classList.add("visivel");
            observador.unobserve(elemento.target);
        }

    });

}, {
    threshold: 0.15
});

elementosAnimados.forEach((elemento) => {
    observador.observe(elemento);
}); 