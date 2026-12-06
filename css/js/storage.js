const CHAVE = "livrinhos_avaliacoes";

function getAvaliacoes() {
  const dados = localStorage.getItem(CHAVE);
  return dados ? JSON.parse(dados) : [];
}

function salvarAvaliacoes(lista) {
  localStorage.setItem(CHAVE, JSON.stringify(lista));
}

function adicionarAvaliacao(avaliacao) {
  const lista = getAvaliacoes();
  lista.unshift(avaliacao);
  salvarAvaliacoes(lista);
}

function alternarFavorito(id) {
  const lista = getAvaliacoes();
  const item = lista.find(function (a) {
    return a.id === id;
  });
  if (item) {
    item.favorito = !item.favorito;
    salvarAvaliacoes(lista);
  }
}

function removerAvaliacao(id) {
  const lista = getAvaliacoes().filter(function (a) {
    return a.id !== id;
  });
  salvarAvaliacoes(lista);
}
