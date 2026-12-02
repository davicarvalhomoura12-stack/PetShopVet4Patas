"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Atendimento = void 0;
const ____Pagamento_1 = require("./\u2514\u2500\u2500 Pagamento");
class Atendimento {
    constructor(id, cliente, animal, veterinario, servico, dataAtendimento, observacoes) {
        this.id = id;
        this.cliente = cliente;
        this.animal = animal;
        this.veterinario = veterinario;
        this.servico = servico;
        this.dataAtendimento = dataAtendimento;
        this.observacoes = observacoes;
        this.finalizado = false;
        this.cancelado = false;
        this.pagamento = null;
    }
    calcularValorTotal() { return this.servico.valor; }
    foiFinalizado() { return this.finalizado; }
    foiCancelado() { return this.cancelado; }
    obterPagamento() { return this.pagamento; }
    registrarPagamento(forma, valor, data) {
        if (this.finalizado || this.cancelado || this.pagamento !== null)
            return false;
        // O atendimento cria e possui seu próprio objeto de pagamento.
        const pagamento = new ____Pagamento_1.Pagamento(forma, valor, data);
        if (!pagamento.confirmarPagamento(this.calcularValorTotal()))
            return false;
        this.pagamento = pagamento;
        return true;
    }
    finalizar() {
        if (this.finalizado || this.cancelado || !this.pagamento?.foiPago())
            return false;
        this.finalizado = true;
        return true;
    }
    cancelar() {
        if (this.cancelado || this.finalizado)
            return false;
        this.cancelado = true;
        return true;
    }
    consultarSituacao() {
        if (this.cancelado)
            return 'Cancelado';
        if (this.finalizado)
            return 'Finalizado';
        return 'Em andamento';
    }
    calcularValorComDesconto(percentual) {
        if (!Number.isFinite(percentual) || percentual < 0 || percentual > 100) {
            throw new Error('Percentual deve estar entre 0 e 100.');
        }
        return Math.round(this.calcularValorTotal() * (1 - percentual / 100) * 100) / 100;
    }
    alterarObservacoes(novaObservacao) {
        this.observacoes = novaObservacao;
    }
}
exports.Atendimento = Atendimento;
