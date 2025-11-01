if (document.readyState === 'loading') {
  document.addEventListener("DOMContentLoaded", () => {
    carregarProdutosRegistrados();
    carregarPontosEquilibrio();
  });
} else {
  carregarProdutosRegistrados();
  carregarPontosEquilibrio();
}

function calcularEquilibrio() {
  const fixos = parseFloat(document.getElementById("custosFixos").value);
  const variaveis = parseFloat(document.getElementById("custosVariaveis").value);
  const precoVenda = parseFloat(document.getElementById("precoVenda").value);
  const dataAtual = new Date().toLocaleDateString("pt-BR");

  const resultado = document.getElementById("resultadoEquilibrio");

  if (isNaN(fixos) || isNaN(variaveis) || isNaN(precoVenda) || precoVenda <= variaveis) {
    resultado.innerText = "Preencha corretamente. Preço de venda deve ser maior que o custo variável.";
    return;
  }

  const pontoEquilibrio = Math.ceil(fixos / (precoVenda - variaveis));
  resultado.innerHTML = `Você precisa vender <strong>${pontoEquilibrio}</strong> unidades para atingir o ponto de equilíbrio.`;

  // Envia os dados para o backend
fetch("/ponto", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    custoFixo: fixos,
    custoVariavelUnitario: variaveis,
    precoVendaUnitario: precoVenda,
    pontoEquilibrioUnidades: pontoEquilibrio
  })
})
.then(res => {
  if (!res.ok) throw new Error("Erro ao salvar ponto de equilíbrio.");
  return res.json();
})
.then(data => {
  console.log("Ponto de equilíbrio salvo no banco:", data);
})
.catch(err => {
  console.error("Erro ao salvar no banco:", err);
});

  // Insere na tabela de registros
  const tabela = document.getElementById("tabelaEquilibrioBody");
  const novaLinha = tabela.insertRow();

  novaLinha.innerHTML = `
    <td>${dataAtual}</td>
    <td>R$ ${fixos.toFixed(2)}</td>
    <td>R$ ${variaveis.toFixed(2)}</td>
    <td>R$ ${precoVenda.toFixed(2)}</td>
    <td>${pontoEquilibrio} und.</td>
  `;
}

function carregarPontosEquilibrio() {
  fetch("/ponto")
    .then(res => res.json())
    .then(lista => {
      const tabela = document.getElementById("tabelaEquilibrioBody");
      tabela.innerHTML = ''; // limpa registros anteriores

      lista.forEach(ponto => {
        const linha = document.createElement("tr");
        linha.innerHTML = `
          <td>${new Date(ponto.createdAt).toLocaleDateString("pt-BR")}</td>
          <td>R$ ${ponto.custoFixo.toFixed(2)}</td>
          <td>R$ ${ponto.custoVariavelUnitario.toFixed(2)}</td>
          <td>R$ ${ponto.precoVendaUnitario.toFixed(2)}</td>
          <td>${ponto.pontoEquilibrioUnidades} und.</td>
        `;
        tabela.appendChild(linha);
      });
    })
    .catch(err => console.error("Erro ao carregar pontos de equilíbrio:", err));
}

   let otavioResultadoCustoProducaoFinal = 0;
    let otavioResultadoCustoVendaFinal = 0;

    function otavioAbrirSecaoCalculo(id) {
  const painel = document.getElementById(id);
  painel.classList.toggle('active');
}

function adicionarCustoVariavel() {
  const vlCusto = parseFloat(document.getElementById('valor').value.replace(',', '.')) || 0;
  const nomeCusto = document.getElementById('nome').value.trim();

  const campoTotal = document.getElementById('otavioCampoDespesasVariaveis').value;
  const valorAtual = parseFloat(campoTotal.replace('R$', '').replace(',', '.')) || 0;

  const totalCustosVariaveis = valorAtual + vlCusto;

  document.getElementById('otavioCampoDespesasVariaveis').value = "R$ " + totalCustosVariaveis.toFixed(2).replace('.', ',');

  sessionStorage.setItem('totalCustosVariaveis', totalCustosVariaveis.toFixed(2));

  const lista = document.getElementById('listaCustos');
  const item = document.createElement('div');
  item.className = 'item';
  item.innerHTML = `
    <span>${nomeCusto}</span>
    <span>R$ ${vlCusto.toFixed(2).replace('.', ',')}</span>
  `;
  lista.appendChild(item);

  document.getElementById('nome').value = '';
  document.getElementById('valor').value = '';
}

    function otavioExecutarCalculoProducao() {
      const mp = parseFloat(document.getElementById('otavioCampoMateriaPrima').value) || 0;
      const mo = parseFloat(document.getElementById('otavioCampoMaoDeObra').value) || 0;  
      const totalRecuperado = parseFloat(sessionStorage.getItem('totalCustosVariaveis')) || 0;

      const total = mp + mo + totalRecuperado;
      document.getElementById('otavioCampoCustoUnitarioManual').value = total.toFixed(2);
    }

    function otavioExecutarCalculoVenda() {
      const custoUnit = parseFloat(document.getElementById('otavioCampoCustoUnitarioVenda').value) || 0;
      const margem = parseFloat(document.getElementById('otavioCampoMargemLucro').value) || 0;
      const total = custoUnit * (1 + margem / 100);
      document.getElementById('otavioCampoManualCustoVenda').value = total.toFixed(2);
    }

function calcularProLabore() {
    const lucro = parseFloat(document.getElementById('lucro').value);
    const porcentagem = parseFloat(document.getElementById('porcentagem').value);
    const resultado = document.getElementById('resultado');

    if (isNaN(lucro) || isNaN(porcentagem)) {
      resultado.style.display = 'block';
      resultado.style.background = '#aee2ecff';
      resultado.style.color = '#c62828';
      resultado.innerText = 'Preencha os dois campos corretamente.';
      return;
    }

    const valor = lucro * (porcentagem / 100);
    resultado.style.display = 'block';
    resultado.style.background = '';
    resultado.style.color = '#fff';
    resultado.innerText = `Valor sugerido para retirada: R$ ${valor.toFixed(2)}`;
  }



function otavioRegistrarProduto() {

  let otavioResultadoCustoProducaoFinal = 0;
  let otavioResultadoCustoVendaFinal = 0;


  const nomeProduto = document.getElementById('otavioNomeProduto').value.trim();
  if (!nomeProduto) {
    alert("Por favor, insira o nome do produto.");
    return;
  }

  const manualProd = parseFloat(document.getElementById('otavioCampoCustoUnitarioManual').value);
  const manualVenda = parseFloat(document.getElementById('otavioCampoManualCustoVenda').value);

  const custoProducao = !isNaN(manualProd) ? manualProd : otavioResultadoCustoProducaoFinal;
  const custoVenda = !isNaN(manualVenda) ? manualVenda : otavioResultadoCustoVendaFinal;

  if (!custoProducao || !custoVenda) {
    alert("Por favor, insira ou calcule os custos de produção e venda.");
    return;
  }

  const dados = {
    nome: nomeProduto,
    custoProducao: custoProducao,
    custoVenda: custoVenda
  };

  fetch("/produto", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados)
  })
    .then(res => {
      if (!res.ok) throw new Error("Erro ao salvar produto.");
      return res.text(); // previne erro se a resposta for vazia
    })
    .then(texto => {
      try {
        if (texto) {
          const produtoSalvo = JSON.parse(texto);
          console.log("Produto salvo:", produtoSalvo);

          // Adiciona na tabela visual
          const tabela = document.getElementById('tabelaRegistroProdutos');
          const linha = document.createElement('tr');
          linha.innerHTML = `<td>${produtoSalvo.nome}</td>
          <td>${produtoSalvo.custoProducao.toFixed(2)}</td>
          <td>${produtoSalvo.custoVenda.toFixed(2)}</td>
          <td>
      <button class="botao-deletar" onclick="removerLinha(this)">
        🗑️
      </button>
    </td>`;
          tabela.appendChild(linha);
        } else {
          console.log("Produto salvo (sem corpo na resposta).");
        }
      } catch (e) {
        console.warn("Produto salvo, mas não foi possível interpretar a resposta.");
      }

      // Limpar campos
      document.getElementById('otavioNomeProduto').value = '';
      document.getElementById('otavioCampoCustoUnitarioManual').value = '';
      document.getElementById('otavioCampoManualCustoVenda').value = '';
      document.getElementById('otavioCampoMateriaPrima').value = '';
      document.getElementById('otavioCampoMaoDeObra').value = '';
      document.getElementById('otavioCampoDespesasVariaveis').value = '';
      document.getElementById('otavioCampoCustoUnitarioVenda').value = '';
      document.getElementById('otavioCampoMargemLucro').value = '';
      otavioResultadoCustoProducaoFinal = 0;
      otavioResultadoCustoVendaFinal = 0;

      document.getElementById('otavioSecaoCustoProducao').classList.remove('active');
      document.getElementById('otavioSecaoCustoVenda').classList.remove('active');
    })
    .catch(err => {
      console.error("Erro real:", err);
      alert("Erro ao salvar o produto.");
    });
}

function removerLinha(botao) {
  const linha = botao.closest("tr");
  const id = linha.getAttribute("data-id");

  if (!id) {
    console.warn("ID do produto não encontrado.");
    linha.remove();
    return;
  }

  fetch(`/produto/${id}/delete`, {
    method: "PUT", // exclusão lógica
    headers: {
      "Content-Type": "application/json"
    }
  })
    .then(async res => {
      const msg = await res.text();
      if (!res.ok) throw new Error(msg || "Erro ao excluir no banco.");
      alert("Produto marcado como excluído.");
      linha.remove();
    })
    .catch(err => {
      console.error("Erro ao excluir produto:", err);
      alert("Erro ao excluir produto: " + err.message);
    });
}



function carregarProdutosRegistrados() {
  fetch("/produto")
    .then(res => res.json())
    .then(produtos => {
      const tabela = document.querySelector('#tabelaRegistroProdutos tbody');
      tabela.innerHTML = ''; // limpa a tabela

      produtos
        .filter(produto => produto.dtDelete === null) // só ativos
        .forEach(produto => {
          const linha = document.createElement('tr');
          linha.setAttribute('data-id', produto.id);
          linha.innerHTML = `
            <td>${produto.nome}</td>
            <td>${produto.custoProducao.toFixed(2)}</td>
            <td>${produto.custoVenda.toFixed(2)}</td>
            <td>
              <button class="botao-deletar" onclick="removerLinha(this)">🗑️</button>
            </td>`;
          tabela.appendChild(linha);
        });
    })
    .catch(err => console.error("Erro ao carregar produtos:", err));
}




// Função para abrir a caixa de informações
function openInfo() {
  const box = document.getElementById("infoBox");
  box.style.display = "block";
  box.scrollIntoView({ behavior: "smooth" }); // rola até a caixa suavemente
}

// Função para fechar a caixa de informações
function closeInfo() {
  const box = document.getElementById("infoBox");
  box.style.display = "none";
}


