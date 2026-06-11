//Armazenando uma fucao em uma variavel

const imprimirSoma = function (a, b) { //Criando uma função anônima (sem nome)

    console.log(a +b)
}

imprimirSoma(2,3)

// Armazenando um a funcao arrow em uma variavel

const soma = (a,b) => {
    return a + b

}

console.log(soma(2,3))

// Retorno implícito
const subtracao = (a,b) => a - b
// Reduzindo tudo

const imprimir2 = a => console.log(a)
imprimir2('Legal!!!')
