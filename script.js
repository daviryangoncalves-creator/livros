// =============================
// MODO ESCURO
// =============================

const botaoModo = document.getElementById("modo");

botaoModo.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        botaoModo.textContent = "☀️";
    } else {
        botaoModo.textContent = "🌙";
    }
});


// =============================
// PESQUISA
// =============================

const pesquisa = document.getElementById("pesquisa");
const cards = document.querySelectorAll(".card");

pesquisa.addEventListener("keyup", () => {

    const texto = pesquisa.value.toLowerCase();

    cards.forEach(card => {

        const nome = card.dataset.name.toLowerCase();

        if (nome.includes(texto)) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

});


// =============================
// FAVORITOS
// =============================

const favoritos = document.querySelectorAll(".favorito");

favoritos.forEach(botao => {

    botao.addEventListener("click", () => {

        botao.classList.toggle("ativo");

        if (botao.classList.contains("ativo")) {

            botao.innerHTML = "❤️";

        } else {

            botao.innerHTML = "❤";

        }

    });

});


// =============================
// MODAL
// =============================

const modal = document.getElementById("modal");
const titulo = document.getElementById("tituloModal");
const descricao = document.getElementById("descricaoModal");
const fechar = document.getElementById("fechar");

const livros = {

    "A Empregada":
        "Millie aceita trabalhar para uma família rica, mas descobre que a casa esconde segredos assustadores.",

    "O Segredo da Empregada":
        "Millie tenta recomeçar sua vida, porém um novo emprego revela perigos ainda maiores.",

    "A Empregada Está de Olho":
        "Após mudar de bairro, Millie percebe que seus novos vizinhos escondem mistérios.",

    "Nunca Minta":
        "Um casal fica preso em uma casa durante uma nevasca e encontra fitas revelando um desaparecimento.",

    "A Professora":
        "Um suspense psicológico em uma escola onde professores e alunos escondem segredos.",

    "A Prisão":
        "Uma mulher acorda presa em uma cela sem qualquer lembrança de como chegou ali."

};

const botoesInfo = document.querySelectorAll(".info");

botoesInfo.forEach((botao, index) => {

    botao.addEventListener("click", () => {

        const nomeLivro = cards[index].dataset.name;

        titulo.innerHTML = nomeLivro;

        descricao.innerHTML = livros[nomeLivro];

        modal.style.display = "flex";

    });

});

fechar.addEventListener("click", () => {

    modal.style.display = "none";

});

window.addEventListener("click", (e) => {

    if (e.target == modal) {

        modal.style.display = "none";

    }

});


// =============================
// BOTÃO EXPLORAR
// =============================

const explorar = document.getElementById("explorar");

explorar.addEventListener("click", () => {

    document.getElementById("cards").scrollIntoView({

        behavior: "smooth"

    });

});


// =============================
// ANIMAÇÃO DOS CARDS
// =============================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("mostrar");

        }

    });

});

cards.forEach(card => {

    observer.observe(card);

});