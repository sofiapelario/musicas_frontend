
const urlBackend = "http://localhost:3000";

const titulo = document.getElementById("titulo");
const artista = document.getElementById("artista");
const genero = document.getElementById("genero");
const ano = document.getElementById("ano");
const duracao = document.getElementById("duracao");

const botaoCadastrar = document.getElementById("cadastrar");

botaoCadastrar.addEventListener("click", async () => {

    const musica = {
        titulo: titulo.value,
        artista: artista.value,
        genero: genero.value,
        ano: Number(ano.value),
        duracao: Number(duracao.value)
    };

    try {
        const resposta = await fetch(urlBackend, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(musica)
        });

        if (!resposta.ok) {
            throw new Error("Erro ao cadastrar música");
        }

        alert("Música cadastrada com sucesso!");

        window.location.href = "index.html";

    } catch (erro) {
        alert("Não foi possível cadastrar a música.");
        console.error(erro);
    }

});
