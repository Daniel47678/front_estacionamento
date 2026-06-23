let acaoAtual = null;

async function carregarGrid() {
  const msg = document.getElementById('msg-grid');
  try {
    const res = await fetch('http://localhost:3000/vagas');
    const data = await res.json();
    const grid = document.getElementById('grid-vagas');

    if (!data.vagas || data.vagas.length === 0) {
      msg.textContent = 'Nenhuma vaga configurada ainda. O Admin deve definir o grid.';
      msg.className = 'mensagem erro';
      msg.style.display = 'block';
      grid.innerHTML = '';
      return;
    }

    msg.style.display = 'none';
    const cols = data.configuracao?.largura || 5;
    grid.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
    grid.innerHTML = data.vagas.map(v => `
      <div class="vaga ${v.status}" title="Vaga ${v.numero}">
        ${v.numero}
      </div>
    `).join('');
  } catch (e) {
    msg.textContent = 'Erro ao carregar o grid de vagas.';
    msg.className = 'mensagem erro';
    msg.style.display = 'block';
  }
}

async function configurarGrid() {
  const largura = parseInt(document.getElementById('largura').value);
  const altura = parseInt(document.getElementById('altura').value);
  const msg = document.getElementById('msg-config');

  if (!largura || !altura || largura < 1 || altura < 1) {
    msg.textContent = 'Informe valores válidos para largura e altura.';
    msg.className = 'mensagem erro';
    msg.style.display = 'block';
    return;
  }

  try {
    const res = await fetch('http://localhost:3000/vagas/configurar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ largura, altura })
    });
    const data = await res.json();
    if (!res.ok) {
      msg.textContent = data.erro;
      msg.className = 'mensagem erro';
      msg.style.display = 'block';
      return;
    }
    msg.textContent = data.mensagem;
    msg.className = 'mensagem sucesso';
    msg.style.display = 'block';
    carregarGrid();
  } catch (e) {
    msg.textContent = 'Erro ao configurar o grid.';
    msg.className = 'mensagem erro';
    msg.style.display = 'block';
  }
}

function abrirModal(acao) {
  acaoAtual = acao;
  document.getElementById('modal-titulo').textContent =
    acao === 'entrada' ? 'Registrar Entrada' : 'Registrar Saída';
  document.getElementById('btn-confirmar').className =
    acao === 'entrada' ? 'btn btn-primary' : 'btn btn-danger';
  document.getElementById('modal-cpf').value = '';
  document.getElementById('modal-vaga').value = '';
  document.getElementById('modal-placa').value = '';
  document.getElementById('msg-modal').style.display = 'none';
  document.getElementById('modal-overlay').classList.add('ativo');
}

function fecharModal() {
  document.getElementById('modal-overlay').classList.remove('ativo');
  acaoAtual = null;
}

async function confirmarRegistro() {
  const cpf = document.getElementById('modal-cpf').value.trim();
  const numero_vaga = document.getElementById('modal-vaga').value.trim();
  const placa = document.getElementById('modal-placa').value.trim();
  const msg = document.getElementById('msg-modal');

  if (!cpf || !numero_vaga || !placa) {
    msg.textContent = 'Preencha todos os campos.';
    msg.className = 'mensagem erro';
    msg.style.display = 'block';
    return;
  }

  const rota = acaoAtual === 'entrada'
    ? 'http://localhost:3000/registros/entrada'
    : 'http://localhost:3000/registros/saida';

  try {
    const res = await fetch(rota, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ cpf, numero_vaga, placa })
    });
    const data = await res.json();
    if (!res.ok) {
      msg.textContent = data.erro;
      msg.className = 'mensagem erro';
      msg.style.display = 'block';
      return;
    }
    fecharModal();
    carregarGrid();
  } catch (e) {
    msg.textContent = 'Erro ao conectar ao servidor.';
    msg.className = 'mensagem erro';
    msg.style.display = 'block';
  }
}