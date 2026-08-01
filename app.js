// Code Cash

let username = null;

function greet() {
    const name = prompt('Digite seu nome:');

    const parseName = Number(name);

    if (name && isNaN(parseName)) {
        alert(`Olá, ${name}! Seja bem-vindo ao Code Cash!`);
        username = name;
    } else {
        alert('Texto inválido.');
        greet();
    }
}

greet();

let balance = 0;

function run() {
    const operation = Number(prompt(`
        Selecione uma operação:
        
        1. Consultar
        2. Depositar
        3. Sacar
        4. Sair
    `));

    switch (operation) {
        case 1: return check();
        case 2: return deposit();
        case 3: return cashout();
        case 4: return exit();
        default: invalid();
    }
}

run();

function check() {
    alert(`Saldo atual: R$ ${balance.toFixed(2)}`);
    run();
}

function deposit() {
    const value = prompt('Valor do depósito:');

    if (value === null) return run();

    const coerceValue = Number(value);

    if (isNaN(coerceValue) || coerceValue < 0.01) {
        alert('Valor inválido.');

        deposit();
    }

    balance += coerceValue;

    alert(`Saldo atual: R$ ${balance.toFixed(2)}`);

    run();
}

function cashout() {
    const value = prompt('Valor do saque:');

    if (value === null) return run();

    const coerceValue = Number(value);

    if (isNaN(coerceValue) || coerceValue < 0.01) {
        alert('Valor inválido.');

        cashout();
    } else if (coerceValue > balance) {
        alert('Saldo indisponível.');

        cashout();
    }

    balance -= coerceValue;

    alert(`Saldo atual: R$ ${balance.toFixed(2)}`);

    run();
}

function exit() {
    alert(`Foi um prazer antendê-lo, ${username}. Até logo!`);
}

function invalid() {
    alert('Operação inválida.');

    run();
}
