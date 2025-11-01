let total = 0;
let totalFixo = 0;
const tabelaVendas = document.querySelector("#tabela-vendas tbody");
const totalSpan = document.getElementById("total");
const totalFixoSpan = document.getElementById("total-fixo");

function excluirVenda(id, botao) {
  const linha = botao.closest("tr");

  if (!id) {
    console.warn("ID da venda não encontrado.");
    linha.remove();
    return;
  }
  fetch(`/venda/${id}/delete`, {
    method: "PUT", // exclusão lógica
    headers: {
      "Content-Type": "application/json"
    }
  })
   
    .then(async res => {
      const msg = await res.text();
      if (!res.ok) throw new Error(msg || "Erro ao excluir no banco.");

      // recalcular total
      const quantidade = parseInt(linha.children[1].innerText);
      const valorUnitario = parseFloat(
        linha.children[2].innerText.replace("R$ ", "").replace(",", ".")
      );
      const valorTotal = quantidade * valorUnitario;

      total -= valorTotal;
      totalSpan.textContent = total.toFixed(2);

      alert("Venda marcada como excluída.");
      linha.remove();
    })
    .catch(err => {
      console.error("Erro ao excluir venda:", err);
      alert("Erro ao excluir venda: " + err.message);
    });
}



  function excluirCustoFixo(id, botao) {
    fetch(`/custofixo/${id}`, { method: "DELETE" })
      .then(res => {
        if (!res.ok) throw new Error();
        const linha = botao.closest("tr");
        const valorText = linha.children[1].innerText.replace("R$ ", "").replace(",", ".");
        totalFixo -= parseFloat(valorText);
        totalFixoSpan.textContent = totalFixo.toFixed(2);
        linha.remove();
      })
      .catch(() => alert("Erro ao excluir custo fixo."));
  }

document.addEventListener("DOMContentLoaded", () => {
const abas = document.querySelectorAll('.aba');
const conteudos = document.querySelectorAll('.conteudo');

const abaVendas = document.querySelector('.aba[data-alvo="vendas"]');
  if (abaVendas && abaVendas.classList.contains('ativa')) {
    carregarProdutos();
    carregarVendas();
  }

function carregarProdutos() {
  fetch("/produto")
    .then(res => res.json())
    .then(lista => {
      const select = document.getElementById("produto");
      select.innerHTML = '<option value="">Selecione um produto</option>';
      lista.forEach(prod => {
        const option = document.createElement("option");
        option.value = prod.id;
        option.textContent = prod.nome;
        option.dataset.valor = prod.custoVenda.toFixed(2);
        select.appendChild(option);
      });

      select.addEventListener('change', (e) => {
        const valorProduto = e.target.selectedOptions[0].dataset.valor;
        document.getElementById('valor').value = valorProduto ? parseFloat(valorProduto).toFixed(2) : '';
      });
    });
}

function carregarVendas() {
  fetch("/venda")
    .then(res => res.json())
    .then(lista => {
      tabelaVendas.innerHTML = "";  
      total = 0;
      lista.forEach(v => {
        if (!v.produto || !v.produto.nome) v.produto = { nome: "Desconhecido" };
        adicionarVendaNaTabela(v);
      });
    })
    .catch(err => console.error("Erro ao carregar vendas:", err));
}

function adicionarVendaNaTabela(venda) {
  const valorTotal = venda.valor;
  const quantidade = venda.quantidade;
  const valorUnitario = valorTotal / quantidade;
  const tr = document.createElement("tr");
  tr.innerHTML = `
    <td>${venda.produto && venda.produto.nome ? venda.produto.nome : "Desconhecido"}</td>
    <td>${quantidade}</td>
    <td>R$ ${valorUnitario.toFixed(2)}</td>
    <td>R$ ${valorTotal.toFixed(2)}</td>
    <td>${new Date(venda.data).toLocaleDateString()}</td>
    <td><button onclick="excluirVenda(${venda.id}, this)">Excluir</button></td>
  `;
  tabelaVendas.appendChild(tr);
  total += valorTotal;
  totalSpan.textContent = total.toFixed(2);
}



  abas.forEach(aba => {
    aba.addEventListener('click', () => {
      abas.forEach(a => a.classList.remove('ativa'));
      conteudos.forEach(c => c.classList.remove('ativo'));
      aba.classList.add('ativa');
      const alvo = document.getElementById(aba.dataset.alvo);
      alvo.classList.add('ativo');

      if (aba.dataset.alvo === 'vendas') {
        carregarProdutos();
        carregarVendas();
      }
    });
  });

  // Submeter formulário de vendas
  const formVenda = document.getElementById('form-venda');

  formVenda?.addEventListener('submit', e => {
  e.preventDefault();
  const produtoId = document.getElementById('produto').value;
  const produtoNome = document.getElementById('produto').selectedOptions[0].text;
  const valorUnitario = parseFloat(document.getElementById('valor').value.replace(',', '.'));
  const quantidade = parseInt(document.getElementById('quantidade').value);
  const data = document.getElementById('data').value;

  if (!produtoId || !data || isNaN(valorUnitario) || isNaN(quantidade)) {
    alert("Preencha os campos corretamente.");
    return;
  }

  const dados = {
    produto: { id: produtoId },
    valor: quantidade * valorUnitario,
    quantidade: quantidade,
    data: data
  };

  fetch("/venda", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados)
  })
    .then(res => {
      if (!res.ok) throw new Error("Erro ao salvar no banco.");
      return res.json();
    })
    .then(data => {
      console.log("Resposta do backend:", data);
      data.produto = { nome: produtoNome };
      adicionarVendaNaTabela(data);
      formVenda.reset();
    })
    .catch(err => alert("Erro ao registrar venda."));
});

  // Custos fixos
  const formFixo = document.getElementById('form-fixo');
  const tabelaFixo = document.querySelector('#tabela-fixo tbody');

  formFixo?.addEventListener('submit', e => {
    e.preventDefault();
    const nome = document.getElementById('nome-fixo').value;
    const valor = parseFloat(document.getElementById('valor-fixo').value);

    if (!nome || isNaN(valor)) {
      alert("Preencha todos os campos corretamente.");
      return;
    }

    const dados = { nome, valor };

    fetch("/custofixo", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dados)
    })
      .then(res => res.json())
      .then(data => {
        const linha = document.createElement('tr');
        linha.innerHTML = `
          <td>${data.nome}</td>
          <td>R$ ${data.valor.toFixed(2)}</td>
          <td><button onclick="excluirCustoFixo(${data.id}, this)">Excluir</button></td>`;
        tabelaFixo.appendChild(linha);
        totalFixo += data.valor;
        totalFixoSpan.textContent = totalFixo.toFixed(2);
        formFixo.reset();
      })
      .catch(() => alert("Erro ao salvar custo fixo."));
  });

  function carregarCustosFixos() {
    fetch("/custofixo")
      .then(res => res.json())
      .then(lista => {
        lista.forEach(custo => {
          const linha = document.createElement('tr');
          linha.innerHTML = `
            <td>${custo.nome}</td>
            <td>R$ ${custo.valor.toFixed(2)}</td>
            <td><button onclick="excluirCustoFixo(${custo.id}, this)">Excluir</button></td>`;
          tabelaFixo.appendChild(linha);
          totalFixo += custo.valor;
        });
        totalFixoSpan.textContent = totalFixo.toFixed(2);
      });
  }

  carregarCustosFixos();
});

function adicionarAlertaNaTabela(pagamento) {
  const tabela = document.querySelector('#tabela-alertas tbody');
  const tr = document.createElement('tr');
  tr.innerHTML = `
    <td>${pagamento.tipo}</td>
    <td>${pagamento.nome}</td>
    <td>${pagamento.emissao}</td>
    <td>${pagamento.vencimento}</td>
    <td>${pagamento.status}</td>
    <td>
      <button onclick="excluirPagamento(${pagamento.id}, this)" style="background:#FE654F;color:white;border:none;padding:4px 10px;border-radius:6px;cursor:pointer;">
        Excluir
      </button>
    </td>
  `;
  tabela.appendChild(tr);
}

document.getElementById('form-alerta').addEventListener('submit', function(e) {
  e.preventDefault();
  const tipo = document.getElementById('tipo-alerta').value;
  const nome = document.getElementById('nome-alerta').value;
  const emissao = document.getElementById('data-emissao').value;
  const vencimento = document.getElementById('data-vencimento').value;
  const status = document.getElementById('status-pagamento').value;

  const dados = { tipo, nome, emissao, vencimento, status };

  fetch('/pagamento', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados)
  })
  .then(res => res.json())
  .then(pagamento => {
    adicionarAlertaNaTabela(pagamento);
    this.reset();
  })
  .catch(() => alert("Erro ao adicionar alerta de pagamento."));
});

function carregarPagamentos() {
  fetch('/pagamento')
    .then(res => res.json())
    .then(lista => {
      const tabela = document.querySelector('#tabela-alertas tbody');
      tabela.innerHTML = '';
      lista.forEach(adicionarAlertaNaTabela);
    });
}

function excluirPagamento(id, botao) {
  fetch(`/pagamento/${id}`, { method: "DELETE" })
    .then(res => {
      if (!res.ok) throw new Error("Erro ao excluir.");
      // Remove a linha da tabela
      const linha = botao.closest("tr");
      linha.remove();
    })
    .catch(() => alert("Erro ao excluir pagamento!"));
}

carregarPagamentos();

