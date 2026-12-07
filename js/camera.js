const video = document.querySelector("#video");
const canvas = document.querySelector("#canvas");
const preview = document.querySelector("#preview");
const btnAbrir = document.querySelector("#btn-abrir-camera");
const btnTirar = document.querySelector("#btn-tirar-foto");

let stream = null;
let fotoAtual = null;

btnAbrir.addEventListener("click", () => {
  if (!navigator.mediaDevices) {
    aviso("Câmera indisponível neste navegador");
    return;
  }

  navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } })
    .then(midia => {
      stream = midia;
      video.srcObject = stream;
      video.hidden = false;
      btnTirar.hidden = false;
      preview.hidden = true;
    })
    .catch(() => aviso("Não foi possível acessar a câmera"));
});

btnTirar.addEventListener("click", () => {
  const largura = 300;
  const altura = (video.videoHeight * largura) / video.videoWidth;

  canvas.width = largura;
  canvas.height = altura;
  canvas.getContext("2d").drawImage(video, 0, 0, largura, altura);

  fotoAtual = canvas.toDataURL("image/jpeg", 0.7);
  preview.src = fotoAtual;
  preview.hidden = false;

  stream.getTracks().forEach(track => track.stop());
  video.hidden = true;
  btnTirar.hidden = true;
});