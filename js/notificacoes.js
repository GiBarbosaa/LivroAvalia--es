function aviso(texto) {
  document.querySelector("#aviso").textContent = texto;
}

function pedirPermissao() {
  if (!("Notification" in window)) return Promise.resolve("indisponível");
  return Notification.requestPermission();
}

function notificar(titulo, corpo, tag = "sincronizacao") {
  if (!("Notification" in window)) return;
  if (Notification.permission !== "granted") return;
  navigator.serviceWorker.ready.then(reg =>
    reg.showNotification(titulo, {
      body: corpo,
      icon: "./icons/icon-192.png",
      tag: tag
    })
  );
}

const btnNotificar = document.querySelector("#btn-notificacoes");

if (btnNotificar) {
  btnNotificar.addEventListener("click", () => {
    pedirPermissao().then(estado => aviso("Notificações: " + estado));
  });
}