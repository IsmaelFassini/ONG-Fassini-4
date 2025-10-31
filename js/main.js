// Aguarda o DOM carregar completamente
document.addEventListener('DOMContentLoaded', function() {
    
    // --- Lógica do Menu Hambúrguer ---
    const navToggle = document.querySelector('.nav-toggle');
    const navList = document.querySelector('.nav-list');
    
    if (navToggle && navList) {
        navToggle.addEventListener('click', () => {
            // Alterna a classe 'is-active' no menu
            navList.classList.toggle('is-active');
            
            // Alterna a classe 'is-active' no botão (para animação X)
            navToggle.classList.toggle('is-active');
            
            // Atualiza o atributo ARIA para acessibilidade
            const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
            navToggle.setAttribute('aria-expanded', !isExpanded);
        });
    }
    if (navList && navToggle) {
        navList.addEventListener('click', (event) => {
            // Procura pelo elemento <a> mais próximo que foi clicado
            const clickedLink = event.target.closest('a');
            
            if (clickedLink) {
                // Verifica se o link clicado NÃO é um dropdown toggle
                const isDropdownToggle = clickedLink.classList.contains('dropdown-toggle');
                
                // Verifica se estamos na visão mobile (se o hambúrguer está visível)
                const isMobile = window.getComputedStyle(navToggle).display !== 'none';
                
                if (isMobile && !isDropdownToggle) {
                    // Se for um link normal (ou um link de submenu), 
                    // feche o menu principal.
                    navList.classList.remove('is-active');
                    navToggle.classList.remove('is-active');
                    navToggle.setAttribute('aria-expanded', 'false');
                }
                // Se for um dropdown toggle (isDropdownToggle = true),
                // o outro listener ('dropdownToggles.forEach') vai cuidar disso,
                // e nós NÃO queremos fechar o menu principal.
            }
        });
    }

    // --- Lógica do Dropdown Mobile (Clique) ---
    const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
    
    dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', (e) => {
            
            // Verifica se estamos na visão mobile (se o hambúrguer está visível)
            const isMobile = window.getComputedStyle(navToggle).display !== 'none';
            
            if (isMobile) {
                // Previne a navegação padrão do link
                e.preventDefault();
                
                // Pega o 'li' pai (nav-item-dropdown)
                const dropdownItem = toggle.parentElement;
                
                // Alterna a classe 'is-active' no item pai
                dropdownItem.classList.toggle('is-active');
            }
            
            // No desktop (isMobile = false), o clique funciona
            // como um link normal, e o CSS :hover cuida de mostrar/esconder.
        });
    });

});
// --- Lógica para Fechar Alertas ---

// Adiciona um único 'listener' no 'body' para observar cliques
document.body.addEventListener('click', function(event) {
    
    // Verifica se o elemento clicado é o nosso botão .alert-close
    if (event.target.classList.contains('alert-close')) {
        
        // Impede qualquer ação padrão do botão
        event.preventDefault(); 
        
        // Encontra o elemento .alert pai mais próximo
        const alert = event.target.closest('.alert');
        
        if (alert) {
            // Adiciona uma transição de fade-out
            alert.style.transition = 'opacity 0.3s ease-out';
            alert.style.opacity = '0';
            
            // Remove o elemento da página após a transição
            setTimeout(() => {
                alert.remove();
            }, 300); // 300ms (igual à transição)
        }
    }
});
// --- Lógica para Modals ---

// Seleciona todos os botões que abrem modais
const modalTriggers = document.querySelectorAll('[data-modal-target]');

// Seleciona todos os botões que fecham modais
const modalCloseButtons = document.querySelectorAll('[data-modal-close]');

// Seleciona todos os overlays de modal
const modalOverlays = document.querySelectorAll('.modal-overlay');

// Função para abrir um modal
function openModal(modal) {
    if (modal == null) return;
    modal.classList.add('is-active');
    // Trava o scroll da página principal
    document.body.style.overflow = 'hidden';
}

// Função para fechar um modal
function closeModal(modal) {
    if (modal == null) return;
    modal.classList.remove('is-active');
    // Destrava o scroll
    document.body.style.overflow = 'auto';
}

// Adiciona 'listeners' para os botões que ABREM modais
modalTriggers.forEach(button => {
    button.addEventListener('click', () => {
        const targetSelector = button.getAttribute('data-modal-target');
        const modal = document.querySelector(targetSelector);
        openModal(modal);
    });
});

// Adiciona 'listeners' para os botões que FECHAM modais
modalCloseButtons.forEach(button => {
    button.addEventListener('click', () => {
        const modal = button.closest('.modal-overlay');
        closeModal(modal);
    });
});

// Adiciona 'listener' para fechar o modal clicando no FUNDO (overlay)
modalOverlays.forEach(overlay => {
    overlay.addEventListener('click', (event) => {
        // Verifica se o clique foi no overlay (fundo) e não na caixa de diálogo
        if (event.target === overlay) {
            closeModal(overlay);
        }
    });
});