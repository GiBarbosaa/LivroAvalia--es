const form = document.querySelector("#form-avaliacao");

function mostrar() {
  const area = document.querySelector("#pendentes");

  return listar("fila").then(fila => {
    area.innerHTML = fila
      .map(op => `<p class="pendente">${op.dados.titulo} (aguardando envio)</p>`)
      .join("");
  });
}

function criar(avaliacao) {
  return salvar("fila", { tipo: "criar", dados: avaliacao })
    .then(mostrar)
    .then(sincronizar);
}

form.addEventListener("submit", evento => {
  evento.preventDefault();

  criar({
    titulo: form.titulo.value,
    autor: form.autor.value,
    nota: Number(form.nota.value),
    comentario: form.comentario.value,
    foto: fotoAtual,
    favorito: false,
    data: new Date().toLocaleDateString("pt-BR")
  });

  aviso(navigator.onLine
    ? "Avaliação salva"
    : "Sem conexão: avaliação aguardando envio");
  fotoAtual = null;
  document.querySelector("#preview").hidden = true;
  form.reset();
});

mostrar();
sincronizar();