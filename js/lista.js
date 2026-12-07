const container = document.getElementById("lista");
const somenteFavoritos = document.body.dataset.pagina === "favoritos";

function estrelas(nota) {
  return "★".repeat(nota) + "☆".repeat(5 - nota);
}

function mostrar() {
  return listar().then(lista => {
    if (somenteFavoritos) {
      lista = lista.filter(a => a.favorito);
    }

    lista.sort((a, b) => b.id - a.id);
    container.innerHTML = "";

    if (lista.length === 0) {
      const vazio = document.createElement("p");
      vazio.textContent = somenteFavoritos
        ? "Nenhum favorito ainda."
        : "Nenhuma avaliação ainda.";
      container.appendChild(vazio);
      return;
    }

    lista.forEach(a => {
      const card = document.createElement("div");
      card.className = "card livro";

      if (a.foto) {
        const img = document.createElement("img");
        img.src = a.foto;
        img.alt = "Capa de " + a.titulo;
        card.appendChild(img);
      }

      const titulo = document.createElement("h3");
      titulo.textContent = a.titulo;
      card.appendChild(titulo);

      if (a.autor) {
        const autor = document.createElement("p");
        autor.textContent = "Autor: " + a.autor;
        card.appendChild(autor);
      }

      const nota = document.createElement("p");
      nota.className = "estrelas";
      nota.textContent = estrelas(a.nota);
      card.appendChild(nota);

      if (a.comentario) {
        const comentario = document.createElement("p");
        comentario.textContent = a.comentario;
        card.appendChild(comentario);
      }

      const data = document.createElement("small");
      data.textContent = a.data;
      card.appendChild(data);

      const acoes = document.createElement("div");
      acoes.className = "acoes";

      const btnFav = document.createElement("button");
      btnFav.textContent = a.favorito ? "⭐ Favorito" : "☆ Favoritar";
      btnFav.addEventListener("click", () => {
        if (!a.favorito) {
          notificar("Novo favorito", a.titulo + " foi salvo nos favoritos");
        }
        a.favorito = !a.favorito;
        atualizar(a).then(mostrar);
      });
      acoes.appendChild(btnFav);

      const btnExcluir = document.createElement("button");
      btnExcluir.className = "excluir";
      btnExcluir.textContent = "Excluir";
      btnExcluir.addEventListener("click", () => {
        excluir(a.id).then(mostrar);
      });
      acoes.appendChild(btnExcluir);

      card.appendChild(acoes);
      container.appendChild(card);
    });
  });
}

mostrar();