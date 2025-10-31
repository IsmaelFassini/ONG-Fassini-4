/* ==========================================================================
   Lógica do Trocador de Temas (Dark/High-Contrast)
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    
    // Encontra os botões no HTML
    const themeDefaultBtn = document.getElementById('theme-default');
    const themeDarkBtn = document.getElementById('theme-dark');
    const themeContrastBtn = document.getElementById('theme-contrast');
    
    // Função para aplicar o tema
    const applyTheme = (theme) => {
        // Remove temas antigos
        document.documentElement.removeAttribute('data-theme');
        
        if (theme !== 'default') {
            // Adiciona o novo atributo de tema (ex: data-theme="dark")
            document.documentElement.setAttribute('data-theme', theme);
        }
        
        // Salva a preferência no navegador
        localStorage.setItem('theme-preference', theme);
    };

    // Adiciona os listeners de clique
    themeDefaultBtn?.addEventListener('click', () => applyTheme('default'));
    themeDarkBtn?.addEventListener('click', () => applyTheme('dark'));
    themeContrastBtn?.addEventListener('click', () => applyTheme('high-contrast'));

    // 1. Carrega o tema salvo no Local Storage (se houver)
    const savedTheme = localStorage.getItem('theme-preference');
    if (savedTheme) {
        applyTheme(savedTheme);
    } else {
        // 2. (Opcional) Detecta a preferência do sistema operacional
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (prefersDark) {
            applyTheme('dark');
        }
    }
});