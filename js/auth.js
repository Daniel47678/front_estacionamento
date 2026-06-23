function verificarAcesso(perfilEsperado) {
  const usuario = JSON.parse(localStorage.getItem('usuario'));
  const perfil = localStorage.getItem('perfil');
  if (!usuario || !perfil) {
    window.location.href = 'login.html';
    return;
  }
  if (perfilEsperado && perfil !== perfilEsperado) {
    window.location.href = 'perfil.html';
  }
}

function sair() {
  localStorage.clear();
  window.location.href = 'index.html';
}