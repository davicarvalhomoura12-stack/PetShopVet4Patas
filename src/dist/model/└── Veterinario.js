"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Veterinario = void 0;
class Veterinario {
    constructor(id, nome, crmv, especialidade, telefoneEmergencia = 'Não informado') {
        this.id = id;
        this.nome = nome;
        this.crmv = crmv;
        this.especialidade = especialidade;
        this.telefoneEmergencia = telefoneEmergencia;
    }
}
exports.Veterinario = Veterinario;
