let valor //nao inicialzada
console.log(valor)
//variavel recebe undefined (nada definido)

valor = null //ausencia de valor
console.log(valor)

//quando quiser zerar uma variavel usar o Null

const produto = {}

produto.preco = 3.50
console.log(produto)

produto.preco = undefined //evite atribuir undefined
console.log(!!produto.preco)
//delete produto.preco (usado para deletar uma propriedade)
console.log(produto)

produto.preco = null //sem preço

