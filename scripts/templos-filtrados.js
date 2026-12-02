const mainnav = document.querySelector(".navigation");
const hambutton = document.querySelector("#menu");

hambutton.addEventListener("click", (evento) => {
    evento.preventDefault();
    mainnav.classList.toggle("show");
    hambutton.classList.toggle("show");
});

document.querySelector("#anoatual").textContent = new Date().getFullYear();

document.querySelector("#ultimaModificacao").textContent =
    `Última Modificação: ${document.lastModified}`;

const galeria = document.querySelector(".galeria-templos");
const titulo = document.querySelector("main h2");
const linksMenu = document.querySelectorAll(".navigation a");

function criarCartoes(listaTemplos) {
    galeria.innerHTML = "";

    listaTemplos.forEach((templo) => {
        const cartao = document.createElement("figure");

        const nome = document.createElement("h3");
        nome.textContent = templo.nomeDoTemplo;

        const localizacao = document.createElement("p");
        localizacao.innerHTML = `<span class="rotulo">Localização:</span> ${templo.localizacao}`;

        const consagracao = document.createElement("p");
        consagracao.innerHTML = `<span class="rotulo">Consagração:</span> ${templo.consagracao}`;

        const area = document.createElement("p");
        area.innerHTML = `<span class="rotulo">Área:</span> ${templo.area.toLocaleString("pt-BR")} pés quadrados`;

        const imagem = document.createElement("img");
        imagem.setAttribute("src", templo.urlDaImagem);
        imagem.setAttribute("alt", templo.nomeDoTemplo);
        imagem.setAttribute("loading", "lazy");
        imagem.setAttribute("width", "400");
        imagem.setAttribute("height", "250");

        cartao.append(nome, localizacao, consagracao, area, imagem);
        galeria.appendChild(cartao);
    });
}

function pegarAno(templo) {
    return parseInt(templo.consagracao.split(",")[0]);
}

const filtros = {
    inicio: {
        titulo: "Página Inicial",
        filtrar: (lista) => lista
    },
    antigos: {
        titulo: "Antigos",
        filtrar: (lista) => lista.filter((t) => pegarAno(t) < 1900)
    },
    novos: {
        titulo: "Novos",
        filtrar: (lista) => lista.filter((t) => pegarAno(t) > 2000)
    },
    grandes: {
        titulo: "Grandes",
        filtrar: (lista) => lista.filter((t) => t.area > 90000)
    },
    pequenos: {
        titulo: "Pequenos",
        filtrar: (lista) => lista.filter((t) => t.area < 10000)
    }
};

linksMenu.forEach((link) => {
    link.addEventListener("click", (evento) => {
        evento.preventDefault();

        const filtro = filtros[link.dataset.filtro];

        titulo.textContent = filtro.titulo;
        criarCartoes(filtro.filtrar(templos));

        mainnav.classList.remove("show");
        hambutton.classList.remove("show");
    });
});

criarCartoes(templos);