// ====================================================================
// ENTREGA III: CÓDIGO JAVASCRIPT COMPLETO (Validação + SPA Básico)
// ====================================================================

// --- 1. Sistema de Validação de Formulário (Requisito Obrigatório) ---

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('form-cadastro');

    if (form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault(); 
            
            if (validarFormulario()) {
                alert('🎉 Cadastro enviado com sucesso! Você é um novo voluntário.');
                form.reset(); 
            }
        });
    }

    // --- 2. Inicializa o SPA Básico ---
    inicializarSPA();
});


// FUNÇÃO PRINCIPAL DE VALIDAÇÃO
function validarFormulario() {
    let isValid = true;
    
    // Obter valores dos campos (usando os IDs do cadastro.html)
    const nomeInput = document.getElementById('nome'); 
    const emailInput = document.getElementById('email'); 
    const cpfInput = document.getElementById('cpf'); 

    // Remove todos os avisos de erro anteriores (reset visual)
    document.querySelectorAll('.error-message').forEach(el => el.remove());
    document.querySelectorAll('input').forEach(input => input.style.border = ''); 
    
    // A. Validação de Nome (Obrigatório e Mínimo 5 caracteres)
    if (!nomeInput || nomeInput.value.trim().length < 5) {
        exibirErro(nomeInput, 'O nome completo é obrigatório e deve ter no mínimo 5 caracteres.');
        isValid = false;
    }
    
    // B. Validação de Email (Formato Válido)
    if (!emailInput || !validarEmail(emailInput.value.trim())) {
        exibirErro(emailInput, 'Por favor, insira um e-mail válido (ex: seu@email.com).');
        isValid = false;
    }

    // C. Validação de CPF (Obrigatório, se tiver 11 caracteres)
    if (cpfInput && cpfInput.value.trim() !== '' && cpfInput.value.trim().length < 11) {
        exibirErro(cpfInput, 'O CPF deve ter 11 dígitos.');
        isValid = false;
    }
    
    return isValid;
}

// FUNÇÕES AUXILIARES (Manipulação do DOM)
function exibirErro(elementoInput, mensagem) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message'; 
    errorDiv.style.color = 'red';
    errorDiv.style.fontSize = '0.9rem';
    errorDiv.textContent = mensagem;

    elementoInput.parentNode.insertBefore(errorDiv, elementoInput.nextSibling);
    elementoInput.style.border = '1px solid red'; // Destaca o campo com erro
}

function validarEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}


// ====================================================================
// --- 3. Implementação do SPA Básico (Requisito Obrigatório) ---
// ====================================================================

const rotas = {
    'index.html': { 
        title: 'Início', 
        template: '<h2>Página Inicial (Simulação SPA)</h2><p>Bem-vindo à ONG Mãos Solidárias. Esta é uma simulação de troca de conteúdo dinâmico!</p>' 
    },
    'projetos.html': { 
        title: 'Projetos', 
        template: '<h2>Projetos em Destaque (Simulação SPA)</h2><p>Template: Nossos projetos são Conexão Futuro e Alimento & Conhecimento.</p>' 
    },
    'cadastro.html': { 
        title: 'Cadastro', 
        template: '<h2>Formulário (Simulação SPA)</h2><p>O formulário de cadastro é validado via JavaScript.</p>' 
    }
};

function inicializarSPA() {
    document.querySelectorAll('nav a').forEach(link => {
        link.addEventListener('click', function(event) {
            // Verifica se o link é o 'cadastro.html'. Se for, não sobrepõe o formulário.
            if (this.getAttribute('href') === 'cadastro.html') {
                return; 
            }

            event.preventDefault(); 
            const caminho = this.getAttribute('href');
            navegarPara(caminho); 
        });
    });
}

function navegarPara(caminho) {
    const rotaInfo = rotas[caminho];

    if (rotaInfo) {
        document.title = rotaInfo.title + ' - ONG Mãos Solidárias (SPA)'; 
        const mainContent = document.querySelector('main.container');

        if (mainContent) {
            mainContent.innerHTML = 
                `<h1>${rotaInfo.title}</h1>` + 
                rotaInfo.template + 
                '<p style="margin-top:20px; color:#E64A19;">*Este conteúdo é uma simulação SPA via JavaScript (Requisito da Entrega III).</p>';
        }
        
        window.history.pushState({ caminho: caminho }, rotaInfo.title, caminho);
    }
}