// ** 1. Seleção dos elementos **
const input = document.querySelector('#produto');
const botao = document.querySelector('#adicionar');
const lista = document.querySelector('#lista');
const mensagem = document.querySelector('#mensagem');
const contador = document.querySelector('#contador');

// ** 2. Atualiza o contador **
function atualizarContador() {
  const total = lista.children.length;
  contador.textContent = total === 1 ? '1 produto' : `${total} produtos`;
}

// ** 3. Exibe mensagem de erro (some após 3s) **
let timeoutMsg = null;
function exibirErro(texto) {
  if (timeoutMsg) clearTimeout(timeoutMsg);
  mensagem.textContent = texto;
  mensagem.style.color = '#d32f2f';
  timeoutMsg = setTimeout(() => {
    mensagem.textContent = '';
    timeoutMsg = null;
  }, 3000);
}

// ** 4. Adicionar produto **
function adicionarProduto() {
  const texto = input.value.trim();

  // 4a. Valida campo vazio
  if (texto === '') {
    exibirErro('Digite o nome do produto.');
    return;
  }

  // 4b. Cria o item da lista
  const item = document.createElement('li');

  // Checkbox para marcar como comprado
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.addEventListener('change', function () {
    const nomeSpan = item.querySelector('.produto-nome');
    if (this.checked) {
      nomeSpan.classList.add('comprado');
    } else {
      nomeSpan.classList.remove('comprado');
    }
  });
  item.appendChild(checkbox);

  // Nome do produto
  const nomeSpan = document.createElement('span');
  nomeSpan.className = 'produto-nome';
  nomeSpan.textContent = texto;
  item.appendChild(nomeSpan);

  // Botão remover
  const btnRemover = document.createElement('button');
  btnRemover.textContent = 'Remover';
  btnRemover.addEventListener('click', function (event) {
    event.stopPropagation(); // evita propagação desnecessária
    lista.removeChild(item);
    atualizarContador(); // atualiza contador ao remover
  });
  item.appendChild(btnRemover);

  // 4c. Adiciona à lista
  lista.appendChild(item);

  // 4d. Limpa campo e foco
  input.value = '';
  input.focus();

  // 4e. Atualiza contador
  atualizarContador();
}

// ** 5. Eventos **
botao.addEventListener('click', adicionarProduto);
input.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') {
    e.preventDefault();
    adicionarProduto();
  }
});

// ===== 6. Inicialização =====
atualizarContador();