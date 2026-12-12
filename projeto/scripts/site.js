const chaveFavoritas = "bigodeFavoritas";
const chaveInteressados = "bigodeInteressados";

const dicas = [
    "Gatos adoram esconderijos. Uma caixa de papelão pode ser o melhor presente do dia.",
    "Escovar o pelo com frequência reduz bolas de pelo e fortalece o vínculo com o tutor.",
    "Brincadeiras de caça, com varinhas e bolinhas, gastam energia e combatem o tédio.",
    "Água em vários pontos da casa estimula o gato a beber mais.",
    "Piscar devagar para o gato é uma forma de mostrar confiança e carinho.",
    "Prateleiras e árvores de gato dão a ele a vista do alto que tanto aprecia."
];

const racas = [
    { id: "siames", nome: "Siamês", pelagem: "curta", porte: "médio", imagem: "siames.svg", descricao: "Comunicativo e sociável. Gosta de companhia e costuma conversar com os tutores." },
    { id: "persa", nome: "Persa", pelagem: "longa", porte: "médio", imagem: "persa.svg", descricao: "Calmo e tranquilo. A pelagem longa pede escovação diária." },
    { id: "maine-coon", nome: "Maine Coon", pelagem: "longa", porte: "grande", imagem: "maine-coon.svg", descricao: "Um dos maiores gatos domésticos. É gentil e sociável." },
    { id: "srd", nome: "Sem raça definida", pelagem: "curta", porte: "médio", imagem: "srd.svg", descricao: "Tem aparência e personalidade muito variadas e é a maioria dos gatos que esperam por um lar." },
    { id: "bengal", nome: "Bengal", pelagem: "curta", porte: "médio", imagem: "bengal.svg", descricao: "Ativo e curioso, com pelagem manchada. Precisa de muito estímulo." },
    { id: "ragdoll", nome: "Ragdoll", pelagem: "longa", porte: "grande", imagem: "ragdoll.svg", descricao: "Dócil e calmo, conhecido por relaxar no colo. Tem olhos azuis e pelo macio." }
];

function configurarMenu() {
    const botao = document.querySelector("#menu-botao");
    const menu = document.querySelector("#menu");

    botao.addEventListener("click", () => {
        const aberto = menu.classList.toggle("aberto");
        botao.setAttribute("aria-expanded", aberto);
    });
}

function mostrarDica(indice) {
    const texto = document.querySelector("#dica-texto");
    texto.textContent = `${dicas[indice]}`;
}

function configurarDica() {
    const botao = document.querySelector("#nova-dica");
    let indice = new Date().getDate() % dicas.length;

    mostrarDica(indice);
    botao.addEventListener("click", () => {
        indice = (indice + 1) % dicas.length;
        mostrarDica(indice);
    });
}

function lerFavoritas() {
    const salvas = localStorage.getItem(chaveFavoritas);
    if (salvas) {
        return JSON.parse(salvas);
    }
    return [];
}

function alternarFavorita(id) {
    const favoritas = lerFavoritas();
    const novas = favoritas.includes(id)
        ? favoritas.filter((item) => item !== id)
        : [...favoritas, id];
    localStorage.setItem(chaveFavoritas, JSON.stringify(novas));
}

function criarCartao(raca, favorita) {
    return `
    <article class="raca">
      <img src="images/${raca.imagem}" alt="Ilustração de um gato ${raca.nome}" width="320" height="240" loading="lazy">
      <div class="raca-corpo">
        <h3>${raca.nome}</h3>
        <p><strong>Pelagem:</strong> ${raca.pelagem}. <strong>Porte:</strong> ${raca.porte}.</p>
        <p>${raca.descricao}</p>
        <button type="button" class="botao favorito" data-id="${raca.id}" aria-pressed="${favorita}">${favorita ? "Remover dos favoritos" : "Favoritar"}</button>
      </div>
    </article>`;
}

function mostrarRacas() {
    const galeria = document.querySelector("#galeria");
    const contagem = document.querySelector("#contagem");
    const pelagem = document.querySelector("#filtro-pelagem").value;
    const soFavoritas = document.querySelector("#filtro-favoritas").checked;
    const favoritas = lerFavoritas();

    const lista = racas.filter((raca) => {
        const combinaPelagem = pelagem === "todas" || raca.pelagem === pelagem;
        const combinaFavorita = !soFavoritas || favoritas.includes(raca.id);
        return combinaPelagem && combinaFavorita;
    });

    if (lista.length === 0) {
        galeria.innerHTML = `<p>Nenhuma raça encontrada com esses filtros.</p>`;
    } else {
        galeria.innerHTML = lista
            .map((raca) => criarCartao(raca, favoritas.includes(raca.id)))
            .join("");
    }
    contagem.textContent = `${lista.length} de ${racas.length} raças exibidas`;
}

function configurarGaleria() {
    const galeria = document.querySelector("#galeria");
    const filtros = document.querySelector("#filtros");

    filtros.addEventListener("change", mostrarRacas);
    galeria.addEventListener("click", (evento) => {
        const botao = evento.target.closest(".favorito");
        if (botao) {
            alternarFavorita(botao.dataset.id);
            mostrarRacas();
        }
    });
    mostrarRacas();
}

function configurarFormulario() {
    const formulario = document.querySelector("#form-adocao");
    const mensagem = document.querySelector("#mensagem-adocao");

    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();
        const dados = Object.fromEntries(new FormData(formulario));
        const registros = JSON.parse(localStorage.getItem(chaveInteressados)) ?? [];
        registros.push(dados);
        localStorage.setItem(chaveInteressados, JSON.stringify(registros));

        const primeiroNome = dados.nome.trim().split(" ")[0];
        if (registros.length > 1) {
            mensagem.textContent = `Obrigado, ${primeiroNome}! Seu interesse foi registrado. Este é o registro número ${registros.length} neste navegador.`;
        } else {
            mensagem.textContent = `Obrigado, ${primeiroNome}! Seu interesse em adotar foi registrado.`;
        }
        mensagem.hidden = false;
        formulario.reset();
    });
}

configurarMenu();

if (document.querySelector("#dica-texto")) {
    configurarDica();
}
if (document.querySelector("#galeria")) {
    configurarGaleria();
}
if (document.querySelector("#form-adocao")) {
    configurarFormulario();
}