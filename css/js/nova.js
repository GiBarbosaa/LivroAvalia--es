const form = document.getElementById("form-avaliacao");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const avaliacao = {
    id: Date.now(),
    titulo: document.getElementById("titulo").value,
    autor: document.getElementById("autor").value,
    nota: Number(document.getElementById("nota").value),
    comentario: document.getElementById("comentario").value,
    foto: window.fotoAtual || "",
    favorito: false,
    data: new Date().toLocaleDateString("pt-BR"),
  };

  adicionarAvaliacao(avaliacao);

  notificar("Avaliação salva", "Você avaliou " + avaliacao.titulo).then(
    function () {
      window.location.href = "index.html";
    },
  );
});
