const somenteFavoritos = document.body.dataset.pagina === "favoritos";

function estrelas(nota) {
  return "★".repeat(nota) + "☆".repeat(5 - nota);
}

function itemHTML(a) {
  const foto = a.foto
    ? `<img src="${a.foto}" alt="Capa de ${a.titulo}">`
    : "";
  const autor = a.autor ? `<p>Autor: ${a.autor}</p>` : "";
  const comentario = a.comentario ? `<p>${a.comentario}</p>` : "";

  return `<div class="card livro">
    ${foto}
    <h3>${a.titulo}</h3>
    ${autor}
    <p class="estrelas">${estrelas(a.nota)}</p>
    ${comentario}
    <small>${a.data}</small>
    <div class="acoes">
      <button onclick="favoritar(${a.id})">${a.favorito ? "⭐ Favorito" : "☆ Favoritar"}</button>
      <button class="excluir" onclick="remover(${a.id})">Excluir</button>
    </div>
  </div>`;
}

function mostrar() {
  const main = document.querySelector("#lista");

  return listar().then(lista => {
    if (somenteFavoritos) {
      lista = lista.filter(a => a.favorito);
    }

    lista.sort((a, b) => b.id - a.id);

    if (lista.length === 0) {
      main.innerHTML = somenteFavoritos
        ? "<p>Nenhum favorito ainda.</p>"
        : "<p>Nenhuma avaliação ainda.</p>";
      return;
    }

    main.innerHTML = lista.map(itemHTML).join("");
  });
}

function favoritar(id) {
  buscar(id)
    .then(a => {
      if (!a.favorito) {
        notificar("Novo favorito", a.titulo + " foi salvo nos favoritos");
      }
      a.favorito = !a.favorito;
      return atualizar(a);
    })
    .then(mostrar);
}

function remover(id) {
  excluir(id).then(mostrar);
}

mostrar();