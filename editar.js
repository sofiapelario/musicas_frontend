
const urlBackend = "http://localhost:3000";

const parametros = new URLSearchParams(window.location.search);
const id = parametros.get("id");

const titulo = document.getElementById("titulo");
const artista = document.getElementById("artista");
const genero = document.getElementById("genero");
const ano = document.getElementById("ano");
const duracao = document.getElementById("duracao");

const botaoSalvar = document.getElementById("salvar");

async function buscarMusica() {

    try {
        const resposta = await fetch(urlBackend);
        const musicas = await resposta.json();

        const musica = musicas.find((item) => item.id == id);

        if (!musica) {
            alert("Música não encontrada!");
            return;
        }

        titulo.value = musica.titulo;
        artista.value = musica.artista;
        genero.value = musica.genero;
        ano.value = musica.ano;
        duracao.value = musica.duracao;

    } catch (erro) {
        alert("Erro ao buscar música.");
        console.error(erro);
    }

}

botaoSalvar.addEventListener("click", async () => {

    const musicaAtualizada = {
        titulo: titulo.value,
        artista: artista.value,
        genero: genero.value,
        ano: Number(ano.value),
        duracao: Number(duracao.value)
    };

    try {
        const resposta = await fetch(`${urlBackend}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(musicaAtualizada)
        });

        if (!resposta.ok) {
            throw new Error("Erro ao atualizar música");
        }

        alert("Música atualizada com sucesso!");

        window.location.href = "index.html";

    } catch (erro) {
        alert("Não foi possível atualizar a música.");
        console.error(erro);
    }

});

buscarMusica();
