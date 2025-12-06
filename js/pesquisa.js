document.getElementById('buscar').addEventListener('input', pesquisar);
document.getElementById('filtroPCD').addEventListener('change', pesquisar);

function pesquisar(){
  const termo = document.getElementById('buscar').value.toLowerCase();
  const filtro = document.getElementById('filtroPCD').checked;
  const lista = Storage.obter();
  const ul = document.getElementById('lista');
  ul.innerHTML = '';

  const filtrada = lista.filter(item=>{
    const match = item.nome.toLowerCase().includes(termo) || item.area.toLowerCase().includes(termo) || item.funcao.toLowerCase().includes(termo);
    return match && (!filtro || item.pcd);
  });

  if(filtrada.length===0){
    ul.innerHTML = '<p class="muted">Nenhum resultado encontrado.</p>';
    return;
  }

  filtrada.forEach(item=>{
    const li = document.createElement('li');
    li.className = 'result-item';
    li.innerHTML = `
      <div class="result-left">
        <strong>${item.nome}</strong>
        <div class="result-meta">Função: ${item.funcao} • Área: ${item.area}</div>
      </div>
      <div>
        <a class="linkedin-link" href="${item.linkedin}" target="_blank" rel="noopener">
          <span class="icon">${getLinkedinSVG()}</span>
          <span>LinkedIn</span>
        </a>
      </div>
    `;
    ul.appendChild(li);
  });
}

function getLinkedinSVG(){
  return `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#0077b5" viewBox="0 0 24 24"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM.5 8h4V24h-4V8zm7.5 0h3.8v2.3h.1c.5-.9 1.7-2.3 4-2.3 4.3 0 5.1 2.8 5.1 6.5V24h-4v-8.3c0-2 0-4.5-2.7-4.5s-3.1 2.1-3.1 4.3V24h-4V8z"/></svg>`;
}

// initial render
pesquisar();
