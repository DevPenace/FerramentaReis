
// NÚMERO DO WHATSAPP DA FERRAMENTA REIS

const telefone = "5511982776347";


// CATÁLOGO DE PRODUTOS
// Substitua as imagens pelas fotografias reais das ferramentas.

const produtos = [

    {
        nome: "Miniatura",
        descricao: "Ferramentas com até 15cm de comprimento, ideais para oferendas. <br> <br> A partir de R$39,99",
        imagem: "img/Miniatura.jpg"
    },

    {
        nome: "Clássica",
        descricao: "Ferramentas com até 30cm, utilizadas como receptáculo sagrado para a fixação e o culto da energia <br> <br> A partir de R$85,99",
        imagem: "img/clássica.jpeg"
    },

    {
        nome: "Detalhada",
        descricao: "Ferramentas a partir de 40cm, ideais para assentamentos espirituais <br> <br> A partir de R$119,99",
        imagem: "img/detalhada.jpeg"
    },

    {
        nome: "Ferramenta Personalizada",
        categoria: "personalizados",
        descricao: "Produção conforme desenho ou referência.",
        imagem: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80"
    }
];


// FUNÇÃO PARA GERAR OS PRODUTOS

function mostrarProdutos(categoria = "todos") {

    const container = document.getElementById("produtos");

    container.innerHTML = "";

    const produtosFiltrados = produtos.filter(produto => {

        return categoria === "todos" ||
               produto.categoria === categoria;

    });

    produtosFiltrados.forEach(produto => {

        const card = document.createElement("div");

        card.classList.add("produto");

        card.innerHTML = `

            <div class="produto-imagem">

                <img
                    src="${produto.imagem}"
                    alt="${produto.nome}"
                    loading="lazy"
                >

                <span class="produto-tag">
                    SOB ENCOMENDA
                </span>

            </div>

            <div class="produto-info">

                <small>FERRAMENTA REIS</small>

                <h3>${produto.nome}</h3>

                <p>${produto.descricao}</p>

                <button class="btn-produto">
                    FALAR COM A VENDEDORA ↗
                </button>

            </div>

        `;

        // WHATSAPP COM MENSAGEM PERSONALIZADA

        const botao = card.querySelector(".btn-produto");

        botao.addEventListener("click", () => {

            const mensagem =
                `Olá! Vi o produto ${produto.nome} no site da Ferramenta Reis e gostaria de saber mais informações e solicitar um orçamento.`;

            const link =
                `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`;

            window.open(link, "_blank");

        });

        container.appendChild(card);

    });

}


// FILTROS DO CATÁLOGO

const botoesFiltro = document.querySelectorAll(".filtro");

botoesFiltro.forEach(botao => {

    botao.addEventListener("click", () => {

        botoesFiltro.forEach(item => {
            item.classList.remove("active");
        });

        botao.classList.add("active");

        const categoria = botao.dataset.categoria;

        mostrarProdutos(categoria);

    });

});


// MENU MOBILE

const menuMobile = document.getElementById("menuMobile");

const menu = document.getElementById("menu");

menuMobile.addEventListener("click", () => {

    menu.classList.toggle("aberto");

});


// FECHAR MENU AO CLICAR EM UM LINK

document.querySelectorAll("#menu a").forEach(link => {

    link.addEventListener("click", () => {

        menu.classList.remove("aberto");

    });

});


// INICIAR CATÁLOGO

mostrarProdutos();

