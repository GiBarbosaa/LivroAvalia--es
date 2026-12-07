const form = document.getElementById("form-avaliacao");

form.addEventListener("submit", evento => {
  evento.preventDefault();

  const avaliacao = {
    titulo: document.getElementById("titulo").value,
    autor: document.getElementById("autor").value,
    nota: Number(document.getElementById("nota").value),
    comentario: document.getElementById("comentario").value,
    foto: window.fotoAtual || "",
    favorito: false,
    data: new Date().toLocaleDateString("pt-BR")
  };

  adicionar(avaliacao)
    .then(() => notificar("Avaliação salva", "Você avaliou " + avaliacao.titulo))
    .then(() => {
      window.location.href = "index.html";
    });
});