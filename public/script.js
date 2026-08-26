console.log("script carregando")

const campoNome = document.getElementById("nome");
const campoEmail = document.getElementById("email");
const campoIdade = document.getElementById("idade");
const botao = document.getElementById("botaoCadastrar");
const mensagem = document.getElementById("mensagem");

botao.addEventListener("click", function () {
console.log("Botao clicadop");

    const nome = campoNome.value.trim();
    const email = campoEmail.value.trim();
    const idade = campoIdade.value.trim();

    //Mesma valiodação dda calculadora de combustivel
    if (nome === "" || email === "" || idade === "") {
        alert("preencha todos os campos antes de cadastrar.");
        return;
    }
    //Monta um objeto JS com os dados dp formulário
    const novoUsuario = {
        nome: nome,
        email: email,
        idade: Number(idade)
    };


    //fetch: envia os dados para a rota POST /cadastrar
    fetch("/cadastrar", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(novoUsuario)
    })
        .then(function (resposta) {
            return resposta.json();
        })
        .then(function (dados) {
            mensagem.textContent = "Usuário " + dados.nome + " cadastrado com sucesso!";
            mensagem.style.color = "green";

            //limpa os campos para o proximo
            campoNome.value = "";
            campoEmail.value = "";
            campoIdade.value = "";
        })
        .catch(function (erro) {
            mensagem.textContent = "Erro ao cadastrar. Tente novamente.";
            mensagem.style.colo = "red";
            console.error(erro);
        });
});