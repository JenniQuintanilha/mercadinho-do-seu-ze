const { Produto } = require('../database/models');

module.exports = {
  async list(req, res) {
    try {
      const produtos = await Produto.findAll();
      return res.json(produtos);
    } catch (error) {
      console.error('Erro ao listar produtos:', error);
      return res.status(500).json({ error: 'Erro ao buscar produtos' });
    }
  },

  async show(req, res) {
    try {
      const { id } = req.params;
      const produto = await Produto.findByPk(id);
      if (!produto) return res.status(404).json({ error: "Produto não encontrado" });
      return res.json(produto);
    } catch (error) {
      console.error('Erro ao buscar produto:', error);
      return res.status(500).json({ error: 'Erro ao buscar produto' });
    }
  },

  async create(req, res) {
    try {
      const { nome, preco, descricao, estoque } = req.body;
      
      // Validações
      if (!nome || !nome.trim()) {
        return res.status(400).json({ error: 'Nome é obrigatório' });
      }
      if (!preco || preco <= 0) {
        return res.status(400).json({ error: 'Preço deve ser maior que zero' });
      }
      if (estoque === undefined || estoque < 0) {
        return res.status(400).json({ error: 'Estoque não pode ser negativo' });
      }
      
      const produto = await Produto.create({ nome: nome.trim(), preco, descricao: descricao?.trim(), estoque });
      return res.status(201).json(produto);
    } catch (error) {
      console.error('Erro ao criar produto:', error);
      return res.status(500).json({ error: 'Erro ao criar produto' });
    }
  },

  async update(req, res) {
    try {
      const { id } = req.params;
      const { nome, preco, descricao, estoque } = req.body;
      
      const produto = await Produto.findByPk(id);
      if (!produto) return res.status(404).json({ error: "Produto não encontrado" });
      
      // Validações
      if (nome !== undefined && (!nome || !nome.trim())) {
        return res.status(400).json({ error: 'Nome não pode ser vazio' });
      }
      if (preco !== undefined && preco <= 0) {
        return res.status(400).json({ error: 'Preço deve ser maior que zero' });
      }
      if (estoque !== undefined && estoque < 0) {
        return res.status(400).json({ error: 'Estoque não pode ser negativo' });
      }
      
      const updateData = {};
      if (nome !== undefined) updateData.nome = nome.trim();
      if (preco !== undefined) updateData.preco = preco;
      if (descricao !== undefined) updateData.descricao = descricao?.trim();
      if (estoque !== undefined) updateData.estoque = estoque;
      
      await produto.update(updateData);
      return res.json(produto);
    } catch (error) {
      console.error('Erro ao atualizar produto:', error);
      return res.status(500).json({ error: 'Erro ao atualizar produto' });
    }
  },

  async delete(req, res) {
    try {
      const { id } = req.params;
      const produto = await Produto.findByPk(id);
      if (!produto) return res.status(404).json({ error: "Produto não encontrado" });

      await produto.destroy();
      return res.json({ message: "Produto removido com sucesso" });
    } catch (error) {
      console.error('Erro ao deletar produto:', error);
      return res.status(500).json({ error: 'Erro ao deletar produto' });
    }
  }
};
