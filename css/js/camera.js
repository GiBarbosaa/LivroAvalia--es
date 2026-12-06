const video = document.getElementById("video");
const canvas = document.getElementById("canvas");
const preview = document.getElementById("preview");
const btnAbrir = document.getElementById("btn-abrir-camera");
const btnTirar = document.getElementById("btn-tirar-foto");

let stream = null;
window.fotoAtual = "";

btnAbrir.addEventListener("click", async function () {
  try {
    stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "environment" },
    });
    video.srcObject = stream;
    video.hidden = false;
    btnTirar.hidden = false;
    preview.hidden = true;
  } catch (erro) {
    alert("Não foi possível acessar a câmera.");
  }
});

btnTirar.addEventListener("click", function () {
  const largura = 300;
  const altura = (video.videoHeight * largura) / video.videoWidth;

  canvas.width = largura;
  canvas.height = altura;
  canvas.getContext("2d").drawImage(video, 0, 0, largura, altura);

  window.fotoAtual = canvas.toDataURL("image/jpeg", 0.7);
  preview.src = window.fotoAtual;
  preview.hidden = false;

  stream.getTracks().forEach(function (track) {
    track.stop();
  });
  video.hidden = true;
  btnTirar.hidden = true;
});
