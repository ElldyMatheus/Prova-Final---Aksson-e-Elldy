const form = document.querySelector("form");
const nome = document.querySelector("#name");
const email = document.querySelector("#email");
const telefone = document.querySelector("#telefone");
const data = document.querySelector("#data");
const camiseta = document.querySelector("input[type='radio']")
const erroNome = document.querySelector("#erroName");
const erroEmail = document.querySelector("#erroEmail");
const erroTelefone = document.querySelector("#erroTelefone");
const erroData = document.querySelector("#erroData");

form.addEventListener('submit', (event) => {
    event.preventDefault();


});

nome.addEventListener("change", () => {
    if (nome.value.split(" ").length < 2) {
        erroNome.textContent = "Nome inválido";
    } else {
        erroNome.textContent = "";
    }
});

email.addEventListener("change", () => {
    if (!email.value.includes("@") || !email.value.includes(".")) erroEmail.textContent = "Email inválido";
    else erroEmail.textContent = "";
})

