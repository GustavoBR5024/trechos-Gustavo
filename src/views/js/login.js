const form = document.querySelector('#form-login');
const mensagem = document.querySelector('#mensagem');
form.addEventListener('submit', async event => {
  event.preventDefault(); mensagem.textContent = 'Validando acesso...';
  try {
    const resposta = await fetch('http://localhost:3000/api/login', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: form.email.value, senha: form.senha.value })
    });
    const corpo = await resposta.json();
    if (!resposta.ok) throw new Error(corpo.mensagem || 'Não foi possível entrar.');
    localStorage.setItem('techos_token', corpo.dados.token);
    localStorage.setItem('techos_usuario', JSON.stringify(corpo.dados.usuario));
    location.href = 'dashboard.html';
  } catch (erro) { mensagem.textContent = erro.message; }
});
