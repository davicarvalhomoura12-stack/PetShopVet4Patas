"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Pagamento = void 0;
class Pagamento {
    constructor(formaPagamento, valorPago, dataPagamento) {
        this.formaPagamento = formaPagamento;
        this.valorPago = valorPago;
        this.dataPagamento = dataPagamento;
        this.pago = false;
    }
    confirmarPagamento(valorAtendimento) {
        if (this.pago || !this.formaPagamento.trim() || !this.dataPagamento.trim() ||
            !Number.isFinite(this.valorPago) || !Number.isFinite(valorAtendimento) ||
            valorAtendimento <= 0 || this.valorPago < valorAtendimento)
            return false;
        this.pago = true;
        return true;
    }
    foiPago() { return this.pago; }
}
exports.Pagamento = Pagamento;
