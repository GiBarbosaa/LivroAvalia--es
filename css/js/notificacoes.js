function pedirPermissao() {
  if (!("Notification" in window)) {
    alert("Seu navegador não suporta notificações.");
    return Promise.resolve("denied");
  }
  return Notification.requestPermission();
}

function notificar(titulo, corpo) {
  if (!("Notification" in window) || Notification.permission !== "granted") {
    return Promise.resolve();
  }
  return navigator.serviceWorker.ready.then(function (registro) {
    return registro.showNotification(titulo, {
      body: corpo,
      icon: "icons/icon-192.png",
    });
  });
}

const btnNotificacoes = document.getElementById("btn-notificacoes");

if (btnNotificacoes) {
  btnNotificacoes.addEventListener("click", function () {
    pedirPermissao().then(function (permissao) {
      if (permissao === "granted") {
        notificar("Livrinhos", "Notificações ativadas!");
      } else {
        alert("Permissão para notificações não concedida.");
      }
    });
  });
}
