
function toggleForm() {
  const form = document.getElementById('formulario');
  form.style.display = form.style.display === 'block' ? 'none' : 'block';
}


function carregarProdutosNaTabela() {
  fetch("/produto")
    .then(res => {
      if (!res.ok) throw new Error("Erro ao buscar produtos");
      return res.json();
    })
    .then(lista => {
      const tabela = document.querySelector("#tabelaRegistroProdutos tbody");
      tabela.innerHTML = ""; // limpa antes de popular

      lista
        .filter(prod => prod.dtDelete === null) // só ativos
        .forEach(prod => {
          const tr = document.createElement("tr");
          tr.setAttribute("data-id", prod.id);
          tr.innerHTML = `
            <td>${prod.nome}</td>
            <td>R$ ${prod.custoProducao?.toFixed(2) ?? "0.00"}</td>
            <td>R$ ${prod.custoVenda?.toFixed(2) ?? "0.00"}</td>
            <td>
              <button onclick="removerLinha(this)">Excluir</button>
            </td>
          `;
          tabela.appendChild(tr);
        });
    })
    .catch(err => console.error("Erro ao carregar produtos na tabela:", err));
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


function salvar() {
  const dados = {
    nome: document.getElementById('nomeCompleto').value,
    email: document.getElementById('editEmail').value,
    telefone: document.getElementById('editTelefone').value,
    cpf: document.getElementById('editCPF').value,
    cnpj: document.getElementById('editCNPJ').value,
    cidade: document.getElementById('cidade').value,
    estado: document.getElementById('estado').value,
    cep: document.getElementById('cep').value
  };
  localStorage.setItem('usuarioMEI', JSON.stringify(dados));
  preencherDados();
  toggleForm();
}

function preencherDados() {
  const dados = JSON.parse(localStorage.getItem('usuarioMEI'));
  if (dados) {
    document.getElementById('nome').textContent = dados.nome || '';
    document.getElementById('email').textContent = dados.email || '';
    document.getElementById('telefone').textContent = dados.telefone || '';
    document.getElementById('cpf').textContent = dados.cpf || '';
    document.getElementById('cnpj').textContent = dados.cnpj || '';

    document.getElementById('nomeCompleto').value = dados.nome || '';
    document.getElementById('editEmail').value = dados.email || '';
    document.getElementById('editTelefone').value = dados.telefone || '';
    document.getElementById('editCPF').value = dados.cpf || '';
    document.getElementById('editCNPJ').value = dados.cnpj || '';
    document.getElementById('cidade').value = dados.cidade || '';
    document.getElementById('estado').value = dados.estado || '';
    document.getElementById('cep').value = dados.cep || '';
  }
}

function carregarFoto() {
  const foto = localStorage.getItem('fotoPerfil');
  if (foto) {
    document.getElementById('fotoPreview').src = foto;
  }
}

document.getElementById('fotoInput').addEventListener('change', function () {
  const file = this.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function (e) {
      const imgData = e.target.result;
      document.getElementById('fotoPreview').src = imgData;
      localStorage.setItem('fotoPerfil', imgData);
    };
    reader.readAsDataURL(file);
  }
});

window.addEventListener('load', () => {
  preencherDados();
  carregarFoto();
  carregarProdutosNaTabela();
});
