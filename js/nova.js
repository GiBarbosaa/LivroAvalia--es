const form = document.querySelector("#form-avaliacao");

form.addEventListener("submit", evento => {
  evento.preventDefault();

  const avaliacao = {
    titulo: form.titulo.value,
    autor: form.autor.value,
    nota: Number(form.nota.value),
    comentario: form.comentario.value,
    foto: fotoAtual,
    favorito: false,
    data: new Date().toLocaleDateString("pt-BR")
  };

  adicionar(avaliacao).then(() => {
    notificar("Avaliação salva", "Você avaliou " + avaliacao.titulo);
    aviso("Avaliação salva");
    fotoAtual = null;
    document.querySelector("#preview").hidden = true;
    form.reset();
  });
});