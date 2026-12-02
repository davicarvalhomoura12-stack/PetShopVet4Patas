"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Animal = void 0;
class Animal {
    constructor(id, nome, especie, raca, idade, peso, dono, sexo = 'Não informado') {
        this.id = id;
        this.nome = nome;
        this.especie = especie;
        this.raca = raca;
        this.idade = idade;
        this.peso = peso;
        this.dono = dono;
        this.sexo = sexo;
    }
}
exports.Animal = Animal;
