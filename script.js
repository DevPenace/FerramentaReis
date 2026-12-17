
// ROLAGEM DOS LINKS INTERNOS (550 MS)

const duracaoRolagemMs = 550;
let quadroRolagem = null;

document.addEventListener("click", event => {

    const link = event.target.closest('a[href^="#"]');

    if (!link) return;

    const hash = link.getAttribute("href");
    const destino = document.querySelector(hash);

    if (!destino) return;

    event.preventDefault();

    if (window.location.hash !== hash) {
        window.history.pushState(null, "", hash);
    }

    if (quadroRolagem !== null) {
        window.cancelAnimationFrame(quadroRolagem);
    }

    const inicio = window.scrollY;
    const margemTopo = parseFloat(getComputedStyle(destino).scrollMarginTop) || 0;
    const fim = Math.max(0, Math.min(
        inicio + destino.getBoundingClientRect().top - margemTopo,
        document.documentElement.scrollHeight - window.innerHeight
    ));
    const distancia = fim - inicio;
    const inicioTempo = performance.now();

    function animar(tempoAtual) {
        const progresso = Math.min((tempoAtual - inicioTempo) / duracaoRolagemMs, 1);
        const suavizado = progresso < 0.5
            ? 4 * progresso ** 3
            : 1 - Math.pow(-2 * progresso + 2, 3) / 2;

        window.scrollTo(0, inicio + distancia * suavizado);

        if (progresso < 1) {
            quadroRolagem = window.requestAnimationFrame(animar);
        } else {
            quadroRolagem = null;
        }
    }

    quadroRolagem = window.requestAnimationFrame(animar);

}, true);


// NÚMERO DO WHATSAPP DA FERRAMENTA REIS

const telefone = "5511982776347";


// CATÁLOGO DE PRODUTOS
// Substitua as imagens pelas fotografias reais das ferramentas.

const produtos = [

    {
        nome: "Miniatura",
        descricao: "Miniaturas religiosas feitas sob encomenda, com até 15 cm. <br><br> A partir de R$ 39,99",
        imagem: "img/Miniatura 2.png"
    },

    {
        nome: "Clássica",
        descricao: "Ferramentas com até 30cm, utilizadas como receptáculo sagrado para a fixação e o culto da energia <br> <br> A partir de R$85,99",
        imagem: "img/clássica 2.png"
    },

    {
        nome: "Detalhada",
        descricao: "Ferramentas a partir de 40cm, ideais para assentamentos espirituais <br> <br> A partir de R$119,99",
        imagem: "img/detalhada 2.png"
    },

    {
        nome: "Velas brancas",
        descricao: "Velas brancas sob encomenda. Consulte disponibilidade e valores pelo WhatsApp.",
        imagem: null
    },
    {
        nome: "Personalizada",
        categoria: "personalizados",
        descricao: "Produção conforme desenho ou referência.",
        imagem: "img/Ferramenta personalizada.png"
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

                ${produto.imagem ? `<img
                    src="${produto.imagem}"
                    alt="${produto.nome}"
                    loading="lazy"
                >` : `<div class="produto-vela" role="img" aria-label="Ilustração de velas brancas"><div class="velas-ilustracao"><i></i><i></i><i></i></div><b>VELAS BRANCAS</b></div>`}

                <span class="produto-tag">
                    SOB ENCOMENDA
                </span>

            </div>

            <div class="produto-info">

                <small>FERRAMENTA REIS</small>

                <h3>${produto.nome}</h3>

                <p>${produto.descricao}</p>

                <button class="btn-produto">
                    SOLICITE SEU ORÇAMENTO ↗
                </button>

            </div>

        `;

        // WHATSAPP COM MENSAGEM PERSONALIZADA

        const botao = card.querySelector(".btn-produto");

        botao.addEventListener("click", () => {

            const mensagem =
                `Olá! Vi ${produto.nome} no catálogo da Ferramenta Reis e gostaria de saber mais informações e solicitar um orçamento.`;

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

// FUNDO PERSONALIZADO DAS TAGS RELIGIOSAS

const destaqueReligioso = document.querySelector(".religious-highlight");
const tagsReligiosas = destaqueReligioso.querySelectorAll(".religious-tags button");

function mostrarFundoReligioso(tag) {

    destaqueReligioso.style.setProperty(
        "--religious-background",
        `url("${tag.dataset.background}")`
    );
    destaqueReligioso.classList.add("has-background");

}

function ocultarFundoReligioso() {

    destaqueReligioso.style.removeProperty("--religious-background");
    destaqueReligioso.classList.remove("has-background");

}

tagsReligiosas.forEach(tag => {

    tag.addEventListener("pointerenter", () => mostrarFundoReligioso(tag));
    tag.addEventListener("pointerleave", ocultarFundoReligioso);
    tag.addEventListener("focus", () => mostrarFundoReligioso(tag));
    tag.addEventListener("blur", ocultarFundoReligioso);

});


// INICIAR CATÁLOGO

mostrarProdutos();

