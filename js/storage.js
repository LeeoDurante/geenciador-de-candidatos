const Storage = {
  key: "curriculos_linkedin_v1",

  obter() {
    return JSON.parse(localStorage.getItem(this.key)) || [];
  },

  salvar(lista) {
    localStorage.setItem(this.key, JSON.stringify(lista));
  },

  adicionar(item) {
    const lista = this.obter();
    lista.push(item);
    this.salvar(lista);
  }
};
