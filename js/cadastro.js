document.getElementById('formCadastro').addEventListener('submit', function(e){
  e.preventDefault();
  salvar();
});

function salvar(){
  const nome = document.getElementById('nome').value.trim();
  const area = document.getElementById('area').value.trim();
  const funcao = document.getElementById('funcao').value.trim();
  const linkedin = document.getElementById('linkedin').value.trim();
  const pcd = document.getElementById('pcd').checked;

  if(!nome || !area || !funcao || !linkedin){
    alert('Preencha todos os campos.');
    return;
  }

  Storage.adicionar({nome, area, funcao, linkedin, pcd});
  alert('Cadastrado com sucesso!');
  document.getElementById('formCadastro').reset();
}
