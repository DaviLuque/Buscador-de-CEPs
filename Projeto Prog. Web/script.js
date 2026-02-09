async function searchCep() {

  const cep = document.getElementById("cep").value.trim();
  const erro = document.getElementById("mensagemErro");

  erro.textContent = "";

  if (cep === "") {
    erro.textContent = "Digite um CEP.";
    return;
  }

  if (cep.length !== 8 || isNaN(cep)) {
    erro.textContent = "CEP inválido. Digite 8 números.";
    return;
  }

  try {
    const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    const dados = await response.json();

    if (dados.erro) {
      erro.textContent = "CEP não encontrado.";
      clearResult();
      return;
    }

    document.getElementById("rua").textContent = dados.logradouro;
    document.getElementById("bairro").textContent = dados.bairro;
    document.getElementById("localidade").textContent = dados.localidade;
    document.getElementById("estado").textContent = dados.uf;

  } catch {
    erro.textContent = "Erro ao buscar CEP. Tente novamente.";
  }
}

function clearFields() {
  document.getElementById("cep").value = "";
  document.getElementById("mensagemErro").textContent = "";
  clearResult();
}

function clearResult() {
  document.getElementById("rua").textContent = "";
  document.getElementById("bairro").textContent = "";
  document.getElementById("localidade").textContent = "";
  document.getElementById("estado").textContent = "";
}
