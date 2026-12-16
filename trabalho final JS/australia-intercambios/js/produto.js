var campoQuantidade = document.getElementById('quantidade');
var botaoAdicionar = document.querySelector('.btn-adicionar');
var precoUnitario = Number(botaoAdicionar.dataset.preco);

function atualizarTotal() {
    var qtd = parseInt(campoQuantidade.value, 10);
    if (isNaN(qtd) || qtd < 1) qtd = 1;
    document.getElementById('total-preview').textContent = formatarPreco(precoUnitario * qtd);
}

campoQuantidade.addEventListener('input', atualizarTotal);
