function enviar(op) {
    if (op.tipo === "criar") {
        return salvar("avaliacoes", op.dados);
    }
}

function sincronizar(enviadas = 0) {
    if (!navigator.onLine) return Promise.resolve();

    return listar("fila").then(ops => {
        if (ops.length === 0) {
            if (enviadas > 0) {
                notificar("Avaliações sincronizadas",
                    `${enviadas} avaliação(ões) salva(s)`);
            }
            return mostrar();
        }
        const op = ops[0];
        return enviar(op)
            .then(() => excluir("fila", op.id))
            .then(() => sincronizar(enviadas + 1));
    }).catch(() => console.log("Sincronização adiada"));
}

window.addEventListener("online", () => sincronizar());