# 📚 Livrinhos

Progressive Web App (PWA) para avaliação de livros, desenvolvida como projeto da disciplina.

## Proposta

**Nome:** Livrinhos

**Objetivo:** permitir que a pessoa registre a avaliação dos livros que leu, com foto da capa, nota e comentário, e guarde seus favoritos para consultar offline.

**Público-alvo:** leitores de qualquer idade que queiram organizar suas opiniões sobre livros.

## Principais funcionalidades

- Tirar foto da capa do livro com a câmera do dispositivo
- Dar nota de 1 a 5 estrelas e escrever um comentário
- Listar todas as avaliações salvas
- Favoritar e desfavoritar avaliações
- Excluir avaliações
- Usar a aplicação offline
- Receber notificações ao salvar uma avaliação e ao favoritar um livro
- Instalar o app no dispositivo

## Páginas

| Página           | Função                                   |
| ---------------- | ---------------------------------------- |
| `index.html`     | Lista de todas as avaliações             |
| `nova.html`      | Formulário de nova avaliação, com câmera |
| `favoritos.html` | Lista somente dos livros favoritados     |
| `sobre.html`     | Proposta da aplicação                    |

## Recursos utilizados

- **HTML e CSS:** interface simples em tons de rosa, responsiva e com padrão visual consistente entre as páginas
- **Web App Manifest:** `manifest.json` com nome, cores, ícones e modo standalone
- **Service Worker:** `sw.js`, registrado em `js/app.js`
- **Cache API:** os arquivos da aplicação são guardados no cache para funcionar offline
- **Armazenamento:** `localStorage` guarda as avaliações, as fotos e os favoritos
- **Câmera:** `navigator.mediaDevices.getUserMedia` para fotografar a capa do livro
- **Notificações:** Notifications API, exibidas pelo Service Worker

## Estrutura do projeto

```
livrinhos/
├── index.html
├── nova.html
├── favoritos.html
├── sobre.html
├── manifest.json
├── sw.js
├── README.md
├── css/
│   └── style.css
├── js/
│   ├── app.js            registro do Service Worker
│   ├── storage.js        leitura e gravação no localStorage
│   ├── nova.js           formulário de avaliação
│   ├── camera.js         captura da foto
│   ├── lista.js          listagem, favoritos e exclusão
│   └── notificacoes.js   permissão e envio de notificações
└── icons/
    ├── icon-192.png
    └── icon-512.png
```

## Como executar

A câmera, o Service Worker e as notificações só funcionam em `localhost` ou HTTPS, então não abra o `index.html` com duplo clique.

1. Abra a pasta do projeto no VS Code.
2. Clique com o botão direito em `index.html` e escolha **Open with Live Server**.
3. Acesse `http://127.0.0.1:5500` no navegador.

## Como testar

- **Câmera:** em _Nova avaliação_, clique em **Abrir câmera**, permita o acesso e tire a foto da capa.
- **Favoritos:** na página inicial, clique em **Favoritar** e confira a página _Favoritos_.
- **Notificações:** na página inicial, clique em **Ativar notificações** e permita no navegador.
- **Offline:** abra o DevTools (F12), vá em _Application → Service Workers_, marque **Offline** e recarregue a página.

## Autoria

Projeto desenvolvido por Giovana Barbsosa e Manuella Silva Sampaio para Programação para Dispositivos Móveis.
