let isAtivo = true
console.log(isAtivo)

isAtivo = 1
console.log(!!isAtivos)

console.log('Tipos verdadeiros')
console.log(!!3)
console.log(!!-1)
console.log(!!' ')
console.log(!![])
console.log(!!{})
console.log(!!Infinity)
console.log(!!(isAtivo = Infinity))

console.log('Tipo falsos')
console.log(!!0)
console.log(!!'')
console.log(!!null)
console.log(!!NaN)
console.log(!!undefined)
console.log(!!(isAtvio = false))
//a expressão pega apenas o valor atribuido (no caso o "false")

console.log('só pra finalizar')
console.log(!!('' || null || 0 || 'epa'))
//encontra o primeiro item verdadeiro e printa

let nome  = 'Mateus'
console.log(nome || 'Desconhecido')
