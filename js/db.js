function promessa(pedido) {
  return new Promise((resolve, reject) => {
    pedido.onsuccess = () => resolve(pedido.result);
    pedido.onerror = () => reject(pedido.error);
  });
}

function abrirBanco() {
  const pedido = indexedDB.open("livrinhos-db", 1);
  pedido.onupgradeneeded = () => {
    pedido.result.createObjectStore("avaliacoes", {
      keyPath: "id",
      autoIncrement: true
    });
  };
  return promessa(pedido);
}

function store(modo) {
  return abrirBanco().then(db =>
    db.transaction("avaliacoes", modo).objectStore("avaliacoes")
  );
}

function adicionar(avaliacao) {
  return store("readwrite").then(s => promessa(s.add(avaliacao)));
}

function listar() {
  return store("readonly").then(s => promessa(s.getAll()));
}

function buscar(id) {
  return store("readonly").then(s => promessa(s.get(id)));
}

function atualizar(avaliacao) {
  return store("readwrite").then(s => promessa(s.put(avaliacao)));
}

function excluir(id) {
  return store("readwrite").then(s => promessa(s.delete(id)));
}