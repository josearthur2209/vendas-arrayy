let vendas = [];

function cadastrar() {
    let nomeVendedor = document.getElementById("nomeVendedor").value;
    let valorVenda = parseFloat(document.getElementById("valorVenda").value);

    if (nomeVendedor && valorVenda) {
        let desconto = 0.1;
        let valorComDesconto = valorVenda * (1 - desconto);

        let venda = {
            id: vendas.length + 1,
            nomeVendedor: nomeVendedor,
            valorVenda: valorVenda,
            desconto: desconto,
            valorComDesconto: valorComDesconto.toFixed(2)
        };

        vendas.push(venda);
        document.getElementById("formVenda").reset();
        exibirVendas();
    } else {
        alert("Insira todos os campos");
    }
}

function exibirVendas() {
    let corpoTabela = document.getElementById("corpoTabela");
    corpoTabela.innerHTML = ""; 

    for (let i = 0; i < vendas.length; i++) {
        let venda = vendas[i];
        let novaLinha = corpoTabela.insertRow(); 

        novaLinha.insertCell().textContent = venda.id;
        novaLinha.insertCell().textContent = venda.nomeVendedor;
        novaLinha.insertCell().textContent = venda.valorVenda.toFixed(2);
        novaLinha.insertCell().textContent = (venda.desconto * 100).toFixed(0) + "%";
        novaLinha.insertCell().textContent = venda.valorComDesconto;
        
        
        let acoesCell = novaLinha.insertCell();
        let btnRemover = document.createElement("button");
        btnRemover.textContent = "Excluir";
        btnRemover.style.backgroundColor = "#e74c3c"; 
        btnRemover.onclick = function() {
            vendas.splice(i, 1);
            exibirVendas();
        };
        acoesCell.appendChild(btnRemover);
    }
}

function limparCampos() {
    vendas = [];
    exibirVendas();
}