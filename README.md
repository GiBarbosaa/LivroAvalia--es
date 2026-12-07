# 📚 Livrinhos

Progressive Web App (PWA) para avaliação de livros, desenvolvida como projeto da disciplina de Programação para Dispositivos Móveis 2.

## Proposta

**Nome:** Livrinhos

**Objetivo:** permitir que a pessoa registre a avaliação dos livros que leu, com foto da capa, nota e comentário, e guarde seus favoritos para consultar offline.

**Público-alvo:** leitores de qualquer idade que queiram organizar suas opiniões sobre livros.

## Principais funcionalidades

- Tirar foto da capa do livro com a câmera do dispositivo
- Dar nota de 1 a 5 estrelas e escrever um comentário
- Listar as avaliações salvas
- Favoritar e desfavoritar avaliações
- Excluir avaliações
- Salvar avaliações mesmo sem internet: elas ficam em uma fila de espera e são salvas quando a conexão volta
- Consultar os favoritos e a página Sobre offline
- Indicador de conexão (Online/Offline) no cabeçalho
- Notificações ao favoritar um livro e quando a fila é sincronizada
- Instalar o app no dispositivo

## Páginas

| Página | Função |
| --- | --- |
| `index.html` | Lista de todas as avaliações (offline, mostra um aviso e leva aos favoritos) |
| `nova.html` | Formulário de nova avaliação, com câmera e lista de avaliações aguardando envio |
| `favoritos.html` | Lista somente dos livros favoritados (funciona offline) |
| `sobre.html` | Proposta da aplicação (funciona offline) |
| `offline.html` | Exibida quando uma página não está salva e não há conexão |

## Recursos utilizados

- **HTML e CSS:** interface simples em tons de rosa, responsiva e com padrão visual consistente entre as páginas
- **Web App Manifest:** `manifest.webmanifest` com nome, cores, ícones e modo standalone
- **Service Worker:** `sw.js`, registrado em `js/app.js`
- **Cache API:** o shell da aplicação é guardado em um cache versionado (pré-cache na instalação e limpeza de versões antigas na ativação)
- **Armazenamento:** IndexedDB (`livrinhos-db`) com dois object stores: `avaliacoes` (avaliações, fotos e favoritos) e `fila` (avaliações aguardando envio)
- **Câmera:** `navigator.mediaDevices.getUserMedia` para fotografar a capa; a imagem é capturada em um `canvas` e salva junto com a avaliação
- **Notificações:** Notifications API, exibidas pelo Service Worker (`showNotification`); o clique na notificação abre o app (`notificationclick`)
- **Offline First e fila de espera:** avaliações criadas sem conexão vão para a fila e são salvas quando o evento `online` dispara

## Como funciona o offline

1. Ao salvar uma avaliação, ela entra primeiro na `fila`.
2. Com internet, `sincronizar()` move a avaliação da fila para a lista principal e envia a notificação "Avaliações sincronizadas".
3. Sem internet, a avaliação permanece na fila, aparece como "aguardando envio" e é salva quando a conexão volta.
4. Offline, a página inicial mostra um aviso, e as páginas Favoritos e Sobre continuam acessíveis.

O projeto não usa servidor. Nele, o envio da fila grava a avaliação no IndexedDB local do navegador.

## Estratégias de cache

| Recurso | Estratégia | Justificativa |
| --- | --- | --- |
| Shell (HTML, CSS, JS, ícones, manifest) | Cache First | muda pouco e é versionado pelo nome do cache |
| Páginas não salvas (navegação) | Cache First + `offline.html` | o usuário vê uma página amigável em vez do erro do navegador |
| Requisições que não são GET | direto na rede | não devem ser guardadas |
| Requisições de outras origens | direto na rede | o Service Worker só controla arquivos do próprio app |
| Dados das avaliações | IndexedDB | são dados da aplicação, não arquivos |

## Estrutura do projeto

```
livrinhos/
├── index.html
├── nova.html
├── favoritos.html
├── sobre.html
├── offline.html
├── manifest.webmanifest
├── sw.js
├── README.md
├── css/
│   └── style.css
├── js/
│   ├── app.js            registro do Service Worker e indicador online/offline
│   ├── db.js             acesso ao IndexedDB
│   ├── sync.js           fila de espera e sincronização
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

- **Câmera:** em *Nova avaliação*, clique em **Abrir câmera**, permita o acesso e tire a foto da capa.
- **Favoritos:** na página inicial, clique em **Favoritar** e confira a página *Favoritos*.
- **Notificações:** na página inicial, clique em **Ativar notificações** e permita no navegador. Ao favoritar um livro, a notificação aparece.
- **Fila offline:** no DevTools (F12), vá em *Application → Service Workers* e marque **Offline**. Salve uma avaliação e veja que ela fica "aguardando envio". Desmarque **Offline** e confira que ela é salva e que a notificação chega.
- **Páginas offline:** com **Offline** marcado, abra *Favoritos* e *Sobre* (abrem normalmente) e a página inicial (mostra o aviso).

## Observações

- Os dados ficam salvos apenas no navegador do próprio usuário.
- Ao alterar arquivos do projeto, aumente a versão do cache em `sw.js` (por exemplo, `livrinhos-v13`) para o navegador baixar os arquivos novos.
- Durante o desenvolvimento, use a opção **Update on reload** do DevTools, e desmarque quando não estiver programando.

## Autoria

Projeto desenvolvido por Giovana Barbosa e Manuella Silva Sampaio para a disciplina de Programação para Dispositivos Móveis 2.