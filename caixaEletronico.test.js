const CAIXAELETRONICO = require('./caixaEletronico');

describe('Caixa Eletrônico - comportamento esperado', () => {
  let caixaEletronico;

  beforeEach(() => {
    caixaEletronico = new CAIXAELETRONICO(0, 1000);
  });

  test('Given saldo zero e limite 1000, When deposito de 500, Then saldo aumenta e retorno OK', () => {
    const resposta = caixaEletronico.depositar(500);
    expect(resposta).toBe('OK');
    expect(caixaEletronico.getBalance()).toBe(500);
  });

  test('Given saldo zero e limite 1000, When deposito de 1500, Then retorna que excedeu o limite mas o saldo permanece', () => {
    const resposta = caixaEletronico.depositar(1500);
    expect(resposta).toBe('Excedeu o limite');
    expect(caixaEletronico.getBalance()).toBe(0);
  });

  test('Given saldo 500, When saque de 200, Then retorno OK e saldo diminui', () => {
    caixaEletronico.depositar(500);
    const resposta = caixaEletronico.retirar(200);
    expect(resposta).toBe('OK');
    expect(caixaEletronico.getBalance()).toBe(300);
  });

  test('Given saldo 300, When saque de 400, Then retorna que não há fundo suficiente e saldo permanece', () => {
    caixaEletronico.depositar(300);
    const resposta = caixaEletronico.retirar(400);
    expect(resposta).toBe('Valor solicitado maior que o fundo atual');
    expect(caixaEletronico.getBalance()).toBe(300);
  });
});
