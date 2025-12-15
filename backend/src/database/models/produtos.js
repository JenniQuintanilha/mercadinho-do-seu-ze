'use strict';

module.exports = (sequelize, DataTypes) => {
  const Produto = sequelize.define('Produto', {
    nome: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true,
        len: [1, 255]
      }
    },
    preco: {
      type: DataTypes.DECIMAL(10,2),
      allowNull: false,
      validate: {
        min: 0.01
      }
    },
    descricao: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    estoque: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
      validate: {
        min: 0
      }
    },
  }, {
    tableName: 'produtos',
    timestamps: true
  });

  return Produto;
};