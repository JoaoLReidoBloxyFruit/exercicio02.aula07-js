const nome = window.prompt('Qual é o seu nome?')

const anoNasc = Number(window.prompt(`Digite o seu ano de nascimento:`))

const cidade = window.prompt('Qual a sua cidade?')

const salario = Number(window.prompt(`Digite o seu salário:`))

document.write(`Olá <strong>${nome}</strong>!<br>`)

document.write(`Olá sua idade é <strong>${2026 - anoNasc}</strong> anos!<br>`)

document.write(`Sua cidade em letras maiúsculas é: ${cidade.toUpperCase()}<br>`,);

document.write(`Seu salário formatado e convertido para dólar: ${(salario * 0.19).toLocaleString("en-US", )}<br>`,);