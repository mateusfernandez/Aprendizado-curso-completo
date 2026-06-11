{ { { { var sera = 'Será???'} } } }

console.log(sera)

// Dentro de um bloco de codigo que nao for uma função fica visivel


function teste(){
    var local = 123
    console.log(local)
}
// Escopo da função só funciona nela mesma

teste()
console.log(local)
//Não aparece fora da função
