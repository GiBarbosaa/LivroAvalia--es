if ("serviceWorker" in navigator) {
  window.addEventListener("load", function () {
    navigator.serviceWorker
      .register("sw.js")
      .then(function () {
        console.log("Service Worker registrado");
      })
      .catch(function (erro) {
        console.log("Erro ao registrar Service Worker", erro);
      });
  });
}
