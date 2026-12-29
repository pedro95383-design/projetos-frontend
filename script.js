const titulo = document.querySelector("#titulo");
const card = document.querySelector("#meu-card");
const paragrafo = document.querySelector("#descricao");

function mudarTexto() {
    titulo.textContent = " 🚀 Front-End em Ação! ";
    paragrafo.textContent = "Bem-vindo ao mundo do desenvolvimento web!";
};

function destacarCard() {
    card.style.backgroundColor = "#f0f0f0";
    card.style.border = "2px solid #007BFF";
    card.style.boxShadow = "0 4px 8px rgba(0, 0, 0, 0.1)";
    card.style.color = "#007BFF";
};

function resetar() {
    titulo.textContent = "Manipulação de DOM";
    paragrafo.textContent = "Esta é uma página de exemplo para demonstrar a manipulação do DOM.";

    card.style.backgroundColor = "#ffffff";
    card.style.border = "1px solid #e2e8f0";
    card.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.05)";
    card.style.color = "#1e293b";
}


const botaoMudarTexto = document.querySelector("#mudarTexto");
botaoMudarTexto.addEventListener("click", mudarTexto);

const botaoDestacarCard = document.querySelector("#destacarCard");
botaoDestacarCard.addEventListener("click", destacarCard);

const botaoResetar = document.querySelector("#resetar");
botaoResetar.addEventListener("click", resetar);

//DARKMODE
const darkModeToggle = document.querySelector("#btn-tema");

darkModeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        console.log("O modo escuro está ativado!");
        darkModeToggle.textContent = "☀️ Modo Claro";
    } else {
        console.log("O modo claro está ativado!");
        darkModeToggle.textContent = "🌙 Modo Escuro";
    }
});
