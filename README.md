# ONG Fassini: Plataforma de Voluntariado e Doações

https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg

Plataforma web completa e acessível (WCAG 2.1 AA) para a ONG Fassini, permitindo o gerenciamento de atividades, divulgação de projetos, captação de recursos e engajamento de voluntários.

**Site ao Vivo (GitHub Pages):** https://ismaelfassini.github.io/ONG-Fassini-3/

---

## ✨ Features (Funcionalidades)

* **Roteamento SPA:** Navegação fluida sem recarregamento de página (Single Page Application).
* **Design System Completo:** Componentes reutilizáveis (Botões, Cards, Modals, Alertas) construídos sobre um sistema de tokens CSS.
* **Formulários Avançados:** Com máscaras de input, validação em tempo real e salvamento no Local Storage.
* **Totalmente Responsivo:** Layout adaptável para mobile, tablets e desktop usando Grid e Flexbox.
* **Alta Acessibilidade (WCAG 2.1 AA):**
    * Navegação completa por teclado.
    * Suporte a leitores de tela (ARIA).
    * Modo Escuro (Dark Mode).
    * Modo de Alto Contraste.

## 🛠️ Tecnologias Utilizadas

* **HTML5 Semântico:** Estrutura acessível e otimizada para SEO.
* **CSS3 Moderno:**
    * Variáveis CSS (Tokens)
    * CSS Grid & Flexbox
    * Abordagem Mobile-First
* **JavaScript (ES6+):**
    * Manipulação do DOM
    * Roteamento SPA (Hash)
    * Template Literals
    * Local Storage
* **Gerenciamento de Projeto:**
    * Git (com GitFlow)
    * Commits Semânticos
    * GitHub Issues & Pull Requests

## 🚀 Como Executar o Projeto

Este projeto é um SPA estático e não requer um back-end.

1.  **Clone o repositório:**
    ```bash
    git clone https://ismaelfassini.github.io/ONG-Fassini-3/
    ```
2.  **Navegue até a pasta:**
    ```bash
    cd C: \Users\Fassini\Desktop\PROJETO ONG
    ```
3.  **Abra o `index.html`:**
    * Basta abrir o arquivo `index.html` diretamente no seu navegador.
    * (Recomendado) Use uma extensão como o "Live Server" no VS Code para rodar o projeto em um servidor local.

*(Se você usar o Vite para otimização, substitua o passo 3 por):*
```bash
# 3. Instale as dependências
npm install

# 4. Rode o servidor de desenvolvimento
npm run dev