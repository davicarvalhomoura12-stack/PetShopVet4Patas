"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AtendimentoController = void 0;
const ____Cliente_1 = require("../model/\u2514\u2500\u2500 Cliente");
const ____Animal_1 = require("../model/\u2514\u2500\u2500 Animal");
const ____Veterinario_1 = require("../model/\u2514\u2500\u2500 Veterinario");
const ____Servico_1 = require("../model/\u2514\u2500\u2500 Servico");
const ____Atendimento_1 = require("../model/\u2514\u2500\u2500 Atendimento");
class AtendimentoController {
    constructor() {
        this.cliente = null;
        this.animal = null;
        this.veterinario = null;
        this.servico = null;
        this.atendimento = null;
    }
    cadastrarCliente(id, nome, cpf, telefone, email) {
        this.cliente = new ____Cliente_1.Cliente(id, nome, cpf, telefone, email);
        // Um novo cliente exige um novo animal associado.
        this.animal = null;
        return this.cliente;
    }
    cadastrarAnimal(id, nome, especie, raca, idade, peso, sexo = 'Não informado') {
        if (!this.cliente || !Number.isFinite(idade) || idade < 0 ||
            !Number.isFinite(peso) || peso <= 0)
            return null;
        this.animal = new ____Animal_1.Animal(id, nome, especie, raca, idade, peso, this.cliente, sexo);
        return this.animal;
    }
    cadastrarVeterinario(id, nome, crmv, especialidade, telefoneEmergencia = 'Não informado') {
        this.veterinario = new ____Veterinario_1.Veterinario(id, nome, crmv, especialidade, telefoneEmergencia);
        return this.veterinario;
    }
    cadastrarServico(id, descricao, valor, duracaoMinutos) {
        if (!descricao.trim() || !Number.isFinite(valor) || valor <= 0 ||
            !Number.isFinite(duracaoMinutos) || duracaoMinutos <= 0)
            return null;
        this.servico = new ____Servico_1.Servico(id, descricao, valor, duracaoMinutos);
        return this.servico;
    }
    realizarAtendimento(id, dataAtendimento, observacoes) {
        if (!this.cliente || !this.animal || !this.veterinario || !this.servico ||
            this.animal.dono !== this.cliente || !dataAtendimento.trim())
            return null;
        if (this.atendimento && !this.atendimento.foiFinalizado() && !this.atendimento.foiCancelado())
            return null;
        this.atendimento = new ____Atendimento_1.Atendimento(id, this.cliente, this.animal, this.veterinario, this.servico, dataAtendimento, observacoes);
        return this.atendimento;
    }
    registrarPagamento(forma, valor, data) {
        return this.atendimento?.registrarPagamento(forma, valor, data) ?? false;
    }
    finalizarAtendimento() { return this.atendimento?.finalizar() ?? false; }
    cancelarAtendimento() { return this.atendimento?.cancelar() ?? false; }
    alterarObservacoes(texto) {
        if (!this.atendimento)
            return false;
        this.atendimento.alterarObservacoes(texto);
        return true;
    }
    obterCliente() { return this.cliente; }
    obterAnimal() { return this.animal; }
    obterVeterinario() { return this.veterinario; }
    obterServico() { return this.servico; }
    obterAtendimento() { return this.atendimento; }
}
exports.AtendimentoController = AtendimentoController;
