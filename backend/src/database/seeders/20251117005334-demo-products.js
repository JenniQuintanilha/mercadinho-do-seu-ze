'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    
    return queryInterface.bulkInsert(
      "products",
      [
        {
          nome: "Arroz Branco 5kg",
          preco: 25.90,
          descricao: "Arroz tipo 1 - Pacote 5kg",
          estoque: 50,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          nome: "Feijão Carioca 1kg",
          preco: 8.75,
          descricao: "Feijão tipo carioca 1kg",
          estoque: 60,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          nome: "Açúcar Refinado 1kg",
          preco: 4.50,
          descricao: "Açúcar cristal refinado",
          estoque: 70,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          nome: "Café Torrado e Moído 500g",
          preco: 12.90,
          descricao: "Café tradicional torrado e moído",
          estoque: 80,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          nome: "Leite Integral 1L",
          preco: 5.20,
          descricao: "Leite integral UHT",
          estoque: 100,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          nome: "Óleo de Soja 900ml",
          preco: 6.40,
          descricao: "Óleo de soja refinado",
          estoque: 40,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          nome: "Macarrão Espaguete 500g",
          preco: 3.99,
          descricao: "Macarrão tipo espaguete",
          estoque: 90,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          nome: "Sabonete Neutro 90g",
          preco: 2.50,
          descricao: "Sabonete neutro 90g",
          estoque: 150,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          nome: "Detergente Líquido 500ml",
          preco: 2.99,
          descricao: "Detergente neutro 500ml",
          estoque: 200,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          nome: "Papel Higiênico 4 rolos",
          preco: 7.90,
          descricao: "Papel higiênico folha simples",
          estoque: 120,
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      ],
      {}
    );
  },

  async down (queryInterface, Sequelize) {
     return queryInterface.bulkDelete("produtos", null, {});
  },
};
