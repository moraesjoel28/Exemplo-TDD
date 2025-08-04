class CAIXAELETRONICO {
  constructor(balancoInicial = 0, limite = Infinity) {
    this.balanco = balancoInicial;
    this.limite = limite;
  }

  depositar(valor) {
    if (valor + this.balanco > this.limite) {
      return 'Excedeu o limite';
    }
    this.balanco += valor;
    return 'OK';
  }

  retirar(amount) {
    if (amount > this.balanco) {
      return 'Valor solicitado maior que o fundo atual';
    }
    this.balanco -= amount;
    return 'OK';
  }

  getBalance() {
    return this.balanco;
  }
}

module.exports = CAIXAELETRONICO;
