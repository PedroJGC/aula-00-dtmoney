// Estado da aplicação
let transactions = [
    {
        id: 1,
        description: "Desenvolvimento de site",
        price: 12000.00,
        category: "Venda",
        type: "income",
        createdAt: "2022-04-13"
    },
    {
        id: 2,
        description: "Hambúrguer",
        price: 59.00,
        category: "Alimentação",
        type: "outcome",
        createdAt: "2022-04-10"
    },
    {
        id: 3,
        description: "Aluguel do apartamento",
        price: 1200.00,
        category: "Casa",
        type: "outcome",
        createdAt: "2022-03-27"
    },
    {
        id: 4,
        description: "Computador",
        price: 5400.00,
        category: "Venda",
        type: "income",
        createdAt: "2022-03-15"
    },
    {
        id: 5,
        description: "Desenvolvimento de site",
        price: 8000.00,
        category: "Venda",
        type: "income",
        createdAt: "2022-03-13"
    },
    {
        id: 6,
        description: "Janta",
        price: 39.00,
        category: "Alimentação",
        type: "outcome",
        createdAt: "2022-03-10"
    },
    {
        id: 7,
        description: "Aluguel do apartamento",
        price: 1200.00,
        category: "Casa",
        type: "outcome",
        createdAt: "2022-02-27"
    },
    {
        id: 8,
        description: "Salário",
        price: 5400.00,
        category: "Salário",
        type: "income",
        createdAt: "2022-02-15"
    },
    {
        id: 9,
        description: "Almoço",
        price: 30.00,
        category: "Alimentação",
        type: "outcome",
        createdAt: "2022-02-05"
    },
    {
        id: 10,
        description: "Fone de ouvido",
        price: 150.00,
        category: "Itens",
        type: "outcome",
        createdAt: "2022-02-02"
    }
];

let selectedTransactionType = 'income';
let filteredTransactions = [...transactions];

// Elementos DOM
const elements = {
    incomeTotal: document.getElementById('income-total'),
    outcomeTotal: document.getElementById('outcome-total'),
    totalBalance: document.getElementById('total-balance'),
    transactionsTbody: document.getElementById('transactions-tbody'),
    searchInput: document.getElementById('search-input'),
    modalOverlay: document.getElementById('modal-overlay'),
    descriptionInput: document.getElementById('description-input'),
    priceInput: document.getElementById('price-input'),
    categoryInput: document.getElementById('category-input')
};

// Utilitários de formatação
const formatters = {
    currency: new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }),
    
    date: new Intl.DateTimeFormat('pt-BR')
};

// Funções utilitárias
function formatCurrency(value) {
    return formatters.currency.format(value);
}

function formatDate(dateString) {
    return formatters.date.format(new Date(dateString));
}

// Funções de cálculo
function calculateSummary() {
    const summary = filteredTransactions.reduce((acc, transaction) => {
        if (transaction.type === 'income') {
            acc.income += transaction.price;
            acc.total += transaction.price;
        } else {
            acc.outcome += transaction.price;
            acc.total -= transaction.price;
        }
        return acc;
    }, { income: 0, outcome: 0, total: 0 });

    updateSummaryDisplay(summary);
}

function updateSummaryDisplay(summary) {
    elements.incomeTotal.textContent = formatCurrency(summary.income);
    elements.outcomeTotal.textContent = formatCurrency(summary.outcome);
    elements.totalBalance.textContent = formatCurrency(summary.total);
}

// Funções de renderização
function renderTransactions() {
    elements.transactionsTbody.innerHTML = '';

    filteredTransactions.forEach(transaction => {
        const row = createTransactionRow(transaction);
        elements.transactionsTbody.appendChild(row);
    });

    calculateSummary();
}

function createTransactionRow(transaction) {
    const row = document.createElement('tr');
    
    const priceClass = transaction.type === 'income' ? 'price-income' : 'price-outcome';
    const pricePrefix = transaction.type === 'outcome' ? '- ' : '';
    
    row.innerHTML = `
        <td width="50%">${transaction.description}</td>
        <td>
            <span class="${priceClass}">
                ${pricePrefix}${formatCurrency(transaction.price)}
            </span>
        </td>
        <td>${transaction.category}</td>
        <td>${formatDate(transaction.createdAt)}</td>
    `;
    
    return row;
}

// Funções de busca
function searchTransactions(event) {
    event.preventDefault();
    
    const query = elements.searchInput.value.toLowerCase().trim();
    
    if (query === '') {
        filteredTransactions = [...transactions];
    } else {
        filteredTransactions = transactions.filter(transaction => 
            transaction.description.toLowerCase().includes(query) ||
            transaction.category.toLowerCase().includes(query)
        );
    }
    
    renderTransactions();
}

// Funções do modal
function openModal() {
    elements.modalOverlay.classList.add('open');
    resetModalForm();
    selectTransactionType('income');
}

function closeModal() {
    elements.modalOverlay.classList.remove('open');
}

function resetModalForm() {
    elements.descriptionInput.value = '';
    elements.priceInput.value = '';
    elements.categoryInput.value = '';
}

// Funções de seleção de tipo de transação
function selectTransactionType(type) {
    selectedTransactionType = type;
    
    // Remove active class from all buttons
    const buttons = document.querySelectorAll('.transaction-type-button');
    buttons.forEach(button => button.classList.remove('active'));
    
    // Add active class to selected button
    const selectedButton = document.querySelector(`[data-type="${type}"]`);
    if (selectedButton) {
        selectedButton.classList.add('active');
    }
}

// Função para adicionar nova transação
function addTransaction(event) {
    event.preventDefault();
    
    const description = elements.descriptionInput.value.trim();
    const price = parseFloat(elements.priceInput.value);
    const category = elements.categoryInput.value.trim();
    
    // Validação
    if (!description || !price || !category || isNaN(price)) {
        alert('Por favor, preencha todos os campos corretamente.');
        return;
    }
    
    if (price <= 0) {
        alert('O preço deve ser maior que zero.');
        return;
    }

    // Criar nova transação
    const newTransaction = {
        id: Date.now(),
        description,
        price,
        category,
        type: selectedTransactionType,
        createdAt: new Date().toISOString().split('T')[0]
    };

    // Adicionar ao início da lista
    transactions.unshift(newTransaction);
    filteredTransactions = [...transactions];
    
    // Atualizar interface
    renderTransactions();
    closeModal();
    
    // Mostrar mensagem de sucesso
    showSuccessMessage('Transação adicionada com sucesso!');
}

// Função para mostrar mensagem de sucesso
function showSuccessMessage(message) {
    // Criar elemento de notificação
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #00875f;
        color: white;
        padding: 1rem;
        border-radius: 6px;
        z-index: 10000;
        font-weight: bold;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Remover após 3 segundos
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 3000);
}

// Event listeners
function setupEventListeners() {
    // Fechar modal ao clicar fora
    elements.modalOverlay.addEventListener('click', function(event) {
        if (event.target === this) {
            closeModal();
        }
    });
    
    // Fechar modal com tecla ESC
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && elements.modalOverlay.classList.contains('open')) {
            closeModal();
        }
    });
    
    // Busca em tempo real (opcional)
    elements.searchInput.addEventListener('input', function() {
        // Debounce para performance
        clearTimeout(this.searchTimeout);
        this.searchTimeout = setTimeout(() => {
            const event = { preventDefault: () => {} };
            searchTransactions(event);
        }, 300);
    });
}

// Inicialização da aplicação
function initializeApp() {
    renderTransactions();
    selectTransactionType('income');
    setupEventListeners();
}

// Executar quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', initializeApp);

// Expor funções globais para uso nos event handlers inline do HTML
window.openModal = openModal;
window.closeModal = closeModal;
window.selectTransactionType = selectTransactionType;
window.searchTransactions = searchTransactions;
window.addTransaction = addTransaction;