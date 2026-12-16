var CHAVE_CARRINHO = 'carrinhoAustralia';
var DESCONTO_PACOTE = 0.05;

function lerCarrinho() {
    try {
        var texto = localStorage.getItem(CHAVE_CARRINHO);
        if (texto == null) return [];
        return JSON.parse(texto);
    } catch (erro) {
        return [];
    }
}

function salvarCarrinho(lista) {
    try {
        localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(lista));
    } catch (erro) {
        console.log('não foi possível salvar o carrinho');
    }
}

function formatarPreco(valor) {
    return 'A$ ' + valor.toLocaleString('pt-BR');
}

function calcularTotais(lista) {
    var subtotal = 0;
    var temPlano = false;
    var temHospedagem = false;
    var temPassagem = false;

    for (var i = 0; i < lista.length; i++) {
        subtotal = subtotal + lista[i].preco * lista[i].qtd;
        if (lista[i].tipo == 'plano') temPlano = true;
        if (lista[i].tipo == 'hospedagem') temHospedagem = true;
        if (lista[i].tipo == 'passagem') temPassagem = true;
    }

    var completo = temPlano && temHospedagem && temPassagem;
    var desconto = 0;
    if (completo) desconto = Math.round(subtotal * DESCONTO_PACOTE);

    return { subtotal: subtotal, desconto: desconto, total: subtotal - desconto, completo: completo,
             temPlano: temPlano, temHospedagem: temHospedagem, temPassagem: temPassagem };
}

function atualizarTopo() {
    var lista = lerCarrinho();
    var campoQtd = document.getElementById('carrinho-qtd');
    var campoTotal = document.getElementById('carrinho-total');
    if (campoQtd == null) return;
    campoQtd.textContent = lista.length;
    campoTotal.textContent = formatarPreco(calcularTotais(lista).total);
}

function adicionarAoCarrinho(produto, qtd) {
    var lista = lerCarrinho();
    var achou = false;

    for (var i = 0; i < lista.length; i++) {
        if (lista[i].id == produto.id) {
            lista[i].qtd = lista[i].qtd + qtd;
            achou = true;
        }
    }
    if (!achou) {
        produto.qtd = qtd;
        lista.push(produto);
    }

    salvarCarrinho(lista);
    atualizarTopo();
}

function removerDoCarrinho(id) {
    var lista = lerCarrinho();
    var nova = [];
    for (var i = 0; i < lista.length; i++) {
        if (lista[i].id != id) nova.push(lista[i]);
    }
    salvarCarrinho(nova);
    atualizarTopo();
}

function mudarQuantidade(id, novaQtd) {
    var lista = lerCarrinho();
    for (var i = 0; i < lista.length; i++) {
        if (lista[i].id == id) lista[i].qtd = novaQtd;
    }
    salvarCarrinho(lista);
    atualizarTopo();
}

function esvaziarCarrinho() {
    salvarCarrinho([]);
    atualizarTopo();
    if (typeof mostrarCarrinho == 'function') mostrarCarrinho();
}

function mostrarMensagem(texto) {
    var campo = document.querySelector('.aviso');
    if (campo != null) campo.textContent = texto;
}

function voarAteCarrinho(botao) {
    var alvo = document.getElementById('carrinho-topo');
    if (alvo == null || !alvo.animate) return;

    var a = botao.getBoundingClientRect();
    var b = alvo.getBoundingClientRect();
    var x = a.left + a.width / 2 - 10;
    var y = a.top + a.height / 2 - 10;

    var bola = document.createElement('div');
    bola.className = 'bolinha-voo';
    bola.style.left = x + 'px';
    bola.style.top = y + 'px';
    document.body.appendChild(bola);

    var dx = b.left + b.width / 2 - 10 - x;
    var dy = b.top + b.height / 2 - 10 - y;
    var voo = bola.animate([
        { transform: 'translate(0, 0) scale(1)' },
        { transform: 'translate(' + dx + 'px, ' + dy + 'px) scale(0.4)' }
    ], { duration: 700, easing: 'ease-in-out' });

    voo.onfinish = function () {
        bola.remove();
        alvo.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.15)' }, { transform: 'scale(1)' }], { duration: 350 });
    };
}

function cliqueAdicionar(evento) {
    var botao = evento.currentTarget;

    var produto = {
        id: botao.dataset.id,
        nome: botao.dataset.nome,
        tipo: botao.dataset.tipo,
        preco: Number(botao.dataset.preco),
        unidade: botao.dataset.unidade,
        img: botao.dataset.img
    };

    var qtd = Number(botao.dataset.qtd);
    var campo = document.getElementById('quantidade');
    if (campo != null) {
        qtd = parseInt(campo.value, 10);
        if (isNaN(qtd) || qtd < 1) {
            mostrarMensagem('Digite uma quantidade válida.');
            return;
        }
        if (qtd > Number(campo.max)) qtd = Number(campo.max);
    }

    adicionarAoCarrinho(produto, qtd);
    voarAteCarrinho(botao);
    mostrarMensagem(qtd + ' x ' + produto.nome + ' adicionado ao carrinho.');
}

document.addEventListener('DOMContentLoaded', function () {
    atualizarTopo();

    var botoes = document.querySelectorAll('.btn-adicionar');
    for (var i = 0; i < botoes.length; i++) {
        botoes[i].addEventListener('click', cliqueAdicionar);
    }
});
