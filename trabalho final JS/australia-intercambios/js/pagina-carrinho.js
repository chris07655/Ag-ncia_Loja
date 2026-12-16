function mostrarCarrinho() {
    var lista = lerCarrinho();
    var area = document.getElementById('lista-carrinho');
    area.innerHTML = '';

    var vazio = lista.length == 0;
    document.getElementById('carrinho-vazio').hidden = !vazio;
    document.getElementById('area-carrinho').hidden = vazio;
    if (vazio) return;

    for (var i = 0; i < lista.length; i++) {
        var item = lista[i];
        var html = '<div class="linha-carrinho">';
        html += '<img src="../img/' + item.img + '" alt="' + item.nome + '">';
        html += '<div><h3>' + item.nome + '</h3>';
        html += '<p>' + formatarPreco(item.preco) + ' por ' + item.unidade + '</p>';
        html += '<div class="controle-qtd">';
        html += '<button type="button" class="btn-qtd" onclick="mudarEMostrar(\'' + item.id + '\', ' + (item.qtd - 1) + ')">-</button> ';
        html += '<input type="number" min="1" value="' + item.qtd + '" onchange="mudarEMostrar(\'' + item.id + '\', this.value)"> ';
        html += '<button type="button" class="btn-qtd" onclick="mudarEMostrar(\'' + item.id + '\', ' + (item.qtd + 1) + ')">+</button>';
        html += '</div></div>';
        html += '<div class="linha-direita"><strong>' + formatarPreco(item.preco * item.qtd) + '</strong>';
        html += '<button type="button" class="btn-remover" onclick="removerEMostrar(\'' + item.id + '\')">Remover</button></div>';
        html += '</div>';
        area.innerHTML += html;
    }

    var t = calcularTotais(lista);
    document.getElementById('res-subtotal').textContent = formatarPreco(t.subtotal);
    document.getElementById('res-desconto').textContent = '- ' + formatarPreco(t.desconto);
    document.getElementById('linha-desconto').hidden = !t.completo;
    document.getElementById('res-total').textContent = formatarPreco(t.total);

    var dica = document.getElementById('res-dica');
    if (t.completo) {
        dica.hidden = true;
    } else {
        var faltam = [];
        if (!t.temPlano) faltam.push('um plano');
        if (!t.temHospedagem) faltam.push('uma hospedagem');
        if (!t.temPassagem) faltam.push('uma passagem');
        dica.textContent = 'Adicione ' + faltam.join(', ') + ' e ganhe 5% de desconto no pacote completo.';
        dica.hidden = false;
    }
}

function mudarEMostrar(id, valor) {
    var qtd = parseInt(valor, 10);
    if (isNaN(qtd) || qtd < 1) qtd = 1;
    mudarQuantidade(id, qtd);
    mostrarCarrinho();
}

function removerEMostrar(id) {
    removerDoCarrinho(id);
    mostrarCarrinho();
}

function finalizarCompra(evento) {
    evento.preventDefault();

    var lista = lerCarrinho();
    if (lista.length == 0) return;

    var nome = document.getElementById('cliente-nome').value;
    var email = document.getElementById('cliente-email').value;
    var total = calcularTotais(lista).total;
    var protocolo = 'AUS-' + Date.now().toString(36).toUpperCase().slice(-6);

    var mensagem = document.getElementById('confirmacao');
    mensagem.textContent = 'Compra simulada com sucesso! Pedido ' + protocolo + ', ' + nome + '. Total de ' +
        formatarPreco(total) + '. Enviaremos os detalhes para ' + email + '.';
    mensagem.hidden = false;

    salvarCarrinho([]);
    atualizarTopo();
    document.getElementById('form-pedido').reset();
    mostrarCarrinho();
}

document.addEventListener('DOMContentLoaded', function () {
    mostrarCarrinho();
    document.getElementById('form-pedido').addEventListener('submit', finalizarCompra);
});
