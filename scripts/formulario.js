const produtos = [
    {
        id: "fc-1888",
        nome: "capacitor de fluxo",
        classificacaomedia: 4.5
    },
    {
        id: "fc-2050",
        nome: "fios elétricos",
        classificacaomedia: 4.7
    },
    {
        id: "fs-1987",
        nome: "circuitos de tempo",
        classificacaomedia: 3.5
    },
    {
        id: "ac-2000",
        nome: "reator de baixa tensão",
        classificacaomedia: 3.9
    },
    {
        id: "jj-1969",
        nome: "equalizador de distorção",
        classificacaomedia: 5.0
    }
];

// Rodapé (as duas páginas)
document.querySelector("#ano").textContent = new Date().getFullYear();
document.querySelector("#ultima-modificacao").textContent =
    `Última modificação: ${document.lastModified}`;

// formulario.html: preenche o select
const selectProduto = document.querySelector("#produto");

if (selectProduto) {
    produtos.forEach((produto) => {
        const opcao = document.createElement("option");
        opcao.value = produto.id;
        opcao.textContent = produto.nome;
        selectProduto.appendChild(opcao);
    });
}

// avaliacao.html: resumo e contador
const resumo = document.querySelector("#resumo");

if (resumo) {
    const parametros = new URLSearchParams(window.location.search);

    function adicionarItem(titulo, valor) {
        const dt = document.createElement("dt");
        dt.textContent = titulo;
        const dd = document.createElement("dd");
        dd.textContent = valor;
        resumo.append(dt, dd);
    }

    if (parametros.has("produto")) {
        adicionarItem("Produto (código)", parametros.get("produto"));
        adicionarItem("Classificação", `${parametros.get("classificacao")} de 5`);
        adicionarItem("Data de instalação", parametros.get("data-instalacao"));

        const recursos = parametros.getAll("recursos");
        adicionarItem("Recursos úteis", recursos.length ? recursos.join(", ") : "Nenhum selecionado");

        const texto = parametros.get("avaliacao");
        if (texto) adicionarItem("Avaliação escrita", texto);

        const usuario = parametros.get("usuario");
        if (usuario) adicionarItem("Nome de usuário", usuario);

        let total = Number(localStorage.getItem("totalAvaliacoes")) || 0;
        total += 1;
        localStorage.setItem("totalAvaliacoes", total);
        document.querySelector("#contador").textContent = total;
    } else {
        adicionarItem("Nenhuma avaliação recebida", "Preencha o formulário para enviar uma avaliação.");
        document.querySelector("#contador").textContent =
            Number(localStorage.getItem("totalAvaliacoes")) || 0;
    }
}