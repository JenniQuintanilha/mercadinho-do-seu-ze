const API_URL = 'http://localhost:3000/api/produtos';

// Dados de fallback quando API não estiver disponível
let produtos = [
    { id: 1, nome: 'Arroz Branco 5kg', preco: 18.90, descricao: 'Arroz branco tipo 1', estoque: 25 },
    { id: 2, nome: 'Feijão Preto 1kg', preco: 8.50, descricao: 'Feijão preto selecionado', estoque: 15 },
    { id: 3, nome: 'Açúcar Cristal 1kg', preco: 4.20, descricao: 'Açúcar cristal refinado', estoque: 30 }
];

let isEditing = false;
let editingId = null;

// Carregar produtos ao iniciar
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    setupEventListeners();
});

function setupEventListeners() {
    document.getElementById('productForm').addEventListener('submit', handleFormSubmit);
    document.querySelector('header .btn-primary').addEventListener('click', showAddForm);
}

// Utilitários
function showMessage(message, type = 'success') {
    const existingMessage = document.querySelector('.message');
    if (existingMessage) existingMessage.remove();
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;
    document.body.appendChild(messageDiv);
    
    setTimeout(() => messageDiv.remove(), 3000);
}

function setLoading(isLoading, buttonText = 'Salvando...') {
    const button = document.querySelector('#productForm button[type="submit"]');
    const form = document.getElementById('productForm');
    
    button.disabled = isLoading;
    button.textContent = isLoading ? buttonText : (isEditing ? 'Atualizar Produto' : 'Salvar Produto');
    form.style.opacity = isLoading ? '0.7' : '1';
}

function validateProduct(produto) {
    if (!produto.nome || !produto.nome.trim()) {
        throw new Error('Nome é obrigatório');
    }
    if (!produto.preco || produto.preco <= 0) {
        throw new Error('Preço deve ser maior que zero');
    }
    if (produto.estoque === undefined || produto.estoque < 0) {
        throw new Error('Estoque não pode ser negativo');
    }
}

function showAddForm() {
    document.querySelector('.add-product-section').scrollIntoView({ behavior: 'smooth' });
    document.getElementById('nome').focus();
}

async function loadProducts() {
    const productList = document.getElementById('productList');
    productList.innerHTML = '<div class="loading">Carregando produtos...</div>';
    
    try {
        const response = await fetch(API_URL);
        if (response.ok) {
            produtos = await response.json();
            showMessage('Produtos carregados da API', 'success');
        } else {
            throw new Error('Erro na API');
        }
    } catch (error) {
        console.log('API não disponível, usando dados locais');
        showMessage('Usando dados locais (API indisponível)', 'warning');
    }
    renderProducts(produtos);
}

function renderProducts(produtos) {
    const productList = document.getElementById('productList');
    
    if (produtos.length === 0) {
        productList.innerHTML = '<div class="loading">Nenhum produto encontrado</div>';
        return;
    }

    productList.innerHTML = produtos.map(produto => `
        <div class="product-card">
            <div class="product-name">${escapeHtml(produto.nome)}</div>
            <div class="product-price">R$ ${parseFloat(produto.preco).toFixed(2)}</div>
            <div class="product-description">${escapeHtml(produto.descricao || 'Sem descrição')}</div>
            <div class="product-stock">Estoque: ${produto.estoque} unidades</div>
            <div class="product-actions">
                <button class="btn-secondary" onclick="editProduct(${produto.id})">Editar</button>
                <button class="btn-danger" onclick="deleteProduct(${produto.id})">Excluir</button>
            </div>
        </div>
    `).join('');
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

async function handleFormSubmit(e) {
    e.preventDefault();
    
    const produto = {
        nome: document.getElementById('nome').value.trim(),
        preco: parseFloat(document.getElementById('preco').value),
        descricao: document.getElementById('descricao').value.trim(),
        estoque: parseInt(document.getElementById('estoque').value)
    };

    try {
        validateProduct(produto);
        setLoading(true);
        
        if (isEditing) {
            await updateProduct(editingId, produto);
        } else {
            await addProduct(produto);
        }
        
        document.getElementById('productForm').reset();
        resetForm();
        
    } catch (error) {
        showMessage(error.message, 'error');
    } finally {
        setLoading(false);
    }
}

async function addProduct(produto) {
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(produto)
        });

        if (response.ok) {
            showMessage('Produto adicionado com sucesso!');
            loadProducts();
        } else {
            const error = await response.json();
            throw new Error(error.error || 'Erro ao adicionar produto');
        }
    } catch (error) {
        if (error.message.includes('fetch')) {
            // Fallback local
            produto.id = Date.now();
            produtos.push(produto);
            renderProducts(produtos);
            showMessage('Produto adicionado localmente (API indisponível)', 'warning');
        } else {
            throw error;
        }
    }
}

async function updateProduct(id, produto) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(produto)
        });

        if (response.ok) {
            showMessage('Produto atualizado com sucesso!');
            loadProducts();
        } else {
            const error = await response.json();
            throw new Error(error.error || 'Erro ao atualizar produto');
        }
    } catch (error) {
        if (error.message.includes('fetch')) {
            // Fallback local
            const index = produtos.findIndex(p => p.id == id);
            if (index !== -1) {
                produtos[index] = { ...produtos[index], ...produto };
                renderProducts(produtos);
                showMessage('Produto atualizado localmente (API indisponível)', 'warning');
            }
        } else {
            throw error;
        }
    }
}

function editProduct(id) {
    const produto = produtos.find(p => p.id == id);
    if (produto) {
        document.getElementById('nome').value = produto.nome;
        document.getElementById('preco').value = produto.preco;
        document.getElementById('descricao').value = produto.descricao || '';
        document.getElementById('estoque').value = produto.estoque;
        
        isEditing = true;
        editingId = id;
        
        document.querySelector('#productForm button[type="submit"]').textContent = 'Atualizar Produto';
        document.querySelector('.add-product-section h2').textContent = 'Editar Produto';
        document.getElementById('cancelEdit').style.display = 'inline-block';
        
        showAddForm();
    }
}

function resetForm() {
    isEditing = false;
    editingId = null;
    document.querySelector('#productForm button[type="submit"]').textContent = 'Salvar Produto';
    document.querySelector('.add-product-section h2').textContent = 'Adicionar Novo Produto';
    document.getElementById('cancelEdit').style.display = 'none';
}

function cancelEdit() {
    document.getElementById('productForm').reset();
    resetForm();
    showMessage('Edição cancelada', 'warning');
}

async function deleteProduct(id) {
    const produto = produtos.find(p => p.id == id);
    if (!produto) return;
    
    if (confirm(`Tem certeza que deseja excluir "${produto.nome}"?`)) {
        try {
            setLoading(true, 'Excluindo...');
            
            const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
            if (response.ok) {
                showMessage('Produto excluído com sucesso!');
                loadProducts();
            } else {
                const error = await response.json();
                throw new Error(error.error || 'Erro ao excluir produto');
            }
        } catch (error) {
            if (error.message.includes('fetch')) {
                // Fallback local
                produtos = produtos.filter(p => p.id != id);
                renderProducts(produtos);
                showMessage('Produto excluído localmente (API indisponível)', 'warning');
            } else {
                showMessage(error.message, 'error');
            }
        } finally {
            setLoading(false);
        }
    }
}