/**
 * Gera as tags HTML (badges) para cada tipo de Pokémon fornecido.
 * @param {Array} tipos - Lista de objetos contendo nome do tipo e classe/variável CSS.
 * @returns {string} Código HTML formatado com as pílulas de tipo.
 */
function gerarTipos(tipos) {
    let html = "";
    if (!tipos || tipos.length === 0) return html;

    for (let tipo of tipos) {
        html += `
            <span class="tipo" style="background-color: var(${tipo.css})">
                ${tipo.nome}
            </span>
        `;
    }
    return html;
}

// Mapeamento dos elementos DOM
const campoPesquisa = document.getElementById("campo-pesquisa");
const suggestionsBox = document.getElementById("suggestions");

/**
 * Event Listener escutando digitações no campo de busca em tempo real.
 */
campoPesquisa.addEventListener("input", function () {
    let termo = this.value.toLowerCase().trim();

    // Limpa os resultados caso o campo fique vazio
    if (termo === "") {
        suggestionsBox.style.display = "none";
        document.getElementById("resultado").innerHTML = "";
        return;
    }

    // Filtra o array local 'dados' por correspondência no nome ou número
    let correspondentes = dados.filter(dado => 
        dado.nome.toLowerCase().includes(termo) || 
        dado.numero.includes(termo)
    );

    exibirSugestoes(correspondentes);
    pesquisa(); // Atualiza a renderização dos cards na tela
});

/**
 * Preenche e exibe a caixinha suspensa de sugestões do Autocomplete.
 * @param {Array} lista - Pokémons filtrados correspondentes à busca.
 */
function exibirSugestoes(lista) {
    if (lista.length === 0) {
        suggestionsBox.style.display = "none";
        return;
    }

    let html = "";
    for (let item of lista) {
        html += `
            <div class="suggestion-item" onclick="selecionarPokemon('${item.nome}')">
                <img src="${item.imagem}" alt="${item.nome}">
                <div class="suggestion-info">
                    <span class="suggestion-nome">${item.nome}</span>
                    <span class="suggestion-numero">${item.numero}</span>
                </div>
            </div>
        `;
    }

    suggestionsBox.innerHTML = html;
    suggestionsBox.style.display = "block";
}

/**
 * Aplica o nome do Pokémon selecionado no campo e fecha o autocomplete.
 * @param {string} nome - Nome do Pokémon clicado na sugestão.
 */
function selecionarPokemon(nome) {
    campoPesquisa.value = nome;
    suggestionsBox.style.display = "none";
    pesquisa();
}

/**
 * Fecha o menu suspenso de sugestões caso o usuário clique fora da caixa de busca.
 */
document.addEventListener("click", function (e) {
    if (!e.target.closest(".input-wrapper")) {
        suggestionsBox.style.display = "none";
    }
});

/**
 * card principal e a linha evolutiva dos Pokémons encontrados.
 */
function pesquisa() {
    let termo = campoPesquisa.value.toLowerCase().trim();
    let section = document.getElementById("resultado");
    section.innerHTML = "";

    if (termo === "") return;

    for (let dado of dados) {
        let nome = dado.nome.toLowerCase();
        let numero = dado.numero;

        // Se o termo pesquisado bater com o nome ou número do Pokémon
        if (nome.includes(termo) || numero.includes(termo)) {

            // Gerando badges de tipos para cada estágio evolutivo
            let tiposHTML = gerarTipos(dado.tipos);
            let primeiraEvoTiposHTML = gerarTipos(dado.primeiraEvolucaoTipos);
            let segundaEvoTiposHTML = gerarTipos(dado.segundaEvolucaoTipos);
            let terceiraEvoTiposHTML = gerarTipos(dado.terceiraEvolucaoTipos);



            // Validação para renderizar o 3º estágio apenas se ele existir
            let segundaEvolucaoHTML = "";
            if (dado.segundaEvolucaoNome && dado.segundaEvolucaoNome !== "Não possui") {
                segundaEvolucaoHTML = `
                    ↓
                    <div class="pokemon-evo">
                        <img src="${dado.segundaEvolucaoImagem}">
                        <p>${dado.segundaEvolucaoNome}</p>
                        <div class="tipos">${segundaEvoTiposHTML}</div>
                    </div>
                `;
            }
            // Validação para renderizar o 3º estágio apenas se ele existir
            let terceiraEvolucaoHTML = "";
            if (dado.terceiraEvolucaoNome && dado.terceiraEvolucaoNome !== "Não possui") {
                terceiraEvolucaoHTML = `
                    ↓
                    <div class="pokemon-evo">
                        <img src="${dado.terceiraEvolucaoImagem}">
                        <p>${dado.terceiraEvolucaoNome}</p>
                        <div class="tipos">${terceiraEvoTiposHTML}</div>
                    </div>
                `;
            }

            // Injeção de Template String no HTML
            section.innerHTML += `
                <h1 class="pokename">${dado.nome}</h1>
                <main class="container">
                    <!-- Informações Principais do Pokémon -->
                    <section class="central" style="background-color: ${dado.corPrincipal};">
                        <p class="numero">${dado.numero}</p>
                        <div class="pokemon-info">
                            <div class="pokemon-img">
                                <img src="${dado.imagem}" alt="${dado.nome}">
                                <div class="tipos">${tiposHTML}</div>
                            </div>
                            <div class="sobre">
                                <h2>Sobre</h2>
                                <p>${dado.sobre}</p>
                            </div>
                        </div>
                    </section>

                    <!-- Linha Evolutiva -->
                    <aside class="evolucao">
                        <h2>Linha Evolutiva</h2>

                        <!-- 1º Estágio -->
                        <div class="pokemon-evo">
                            <img src="${dado.primeiraEvolucaoImagem}" alt="${dado.primeiraEvolucaoNome}">
                            <p>${dado.primeiraEvolucaoNome}</p>
                            <div class="tipos">${primeiraEvoTiposHTML}</div>
                            <p>${dado.segundaEvolucaoNivel || ""}</p>
                        </div>

                        <!-- 2º Estágio -->
                         ${segundaEvolucaoHTML}

                        <!-- 3º Estágio-->
                        ${terceiraEvolucaoHTML}
                    </aside>
                </main>
            `;
        }
    }
}