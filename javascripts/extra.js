/* Plugin Avançado de Sub-abas para MkDocs Material - CORRIGIDO */
document.addEventListener("DOMContentLoaded", function() {
    // Verifica se a barra principal de abas existe
    const tabsList = document.querySelector(".md-tabs");
    if (!tabsList) return;

    // Queremos pegar os itens do Nível 2.
    // No DOM, isso significa: os filhos do item do Nível 1 que está ATIVO.
    const activeLevel1Item = document.querySelector(".md-sidebar--primary .md-nav--primary > .md-nav__list > .md-nav__item--active");
    if (!activeLevel1Item) return;

    // A lista de itens do Nível 2 (subseções)
    const level2List = activeLevel1Item.querySelector(":scope > .md-nav > .md-nav__list");
    if (!level2List) return;

    const level2Items = Array.from(level2List.children).filter(el => el.classList.contains("md-nav__item"));
    
    // Se não houver itens de Nível 2 (ex: "Início" só tem a própria página), não fazemos a barra
    if (level2Items.length === 0) return;

    // Marca o body para o nosso CSS atuar escondendo o que não queremos na barra lateral
    document.body.classList.add("has-subtabs");

    // Cria a nova barra
    const subTabsContainer = document.createElement("nav");
    subTabsContainer.className = "md-subtabs";
    subTabsContainer.setAttribute("aria-label", "Sub-abas");
    
    const subTabsList = document.createElement("ul");
    subTabsList.className = "md-subtabs__list";

    level2Items.forEach((item) => {
        // Pega o título/link da subseção (Nível 2)
        const linkOrLabel = item.querySelector(":scope > .md-nav__link");
        if (!linkOrLabel) return;

        const title = linkOrLabel.textContent.trim();
        
        // Verifica se essa subseção é a que estamos visitando atualmente (ou contém a página atual)
        // No MkDocs Material, uma subseção ativa recebe uma classe "md-nav__item--active" no li principal dela.
        const isActive = item.classList.contains("md-nav__item--active");
        
        // Determina a URL para o clique
        let targetHref = "#";
        if (linkOrLabel.tagName.toLowerCase() === "a" && linkOrLabel.href) {
            targetHref = linkOrLabel.href;
        } else {
            // Se for só uma label, pega o primeiro link real dentro dela
            const firstLink = item.querySelector(".md-nav__list .md-nav__link[href]");
            if (firstLink) {
                targetHref = firstLink.href;
            }
        }

        // Constrói o botão
        const li = document.createElement("li");
        li.className = "md-subtabs__item";
        
        const a = document.createElement("a");
        a.className = "md-subtabs__link";
        a.href = targetHref;
        a.textContent = title;

        if (isActive) {
            a.classList.add("md-subtabs__link--active");
            // Marca o item original para ajudar nosso CSS
            item.classList.add("md-subtabs-source--active");
        }

        li.appendChild(a);
        subTabsList.appendChild(li);
    });

    subTabsContainer.appendChild(subTabsList);
    
    // Insere embaixo das abas principais
    tabsList.after(subTabsContainer);
});
