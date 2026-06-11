// Funcao sem retorno
function imprimirSoma(a, b){

    console.log(a + b)
}

imprimirSoma(2,3)// Passa os parametros para a função na hora de chamar
imprimirSoma(2) //Passando um valor só, o outro vira undefined - Resultado é NaN

//Funcao com retorno
function soma(a, b = 1){//Valor padrao quando a funcao nao for chamada

    return a + b

}

console.log(soma(2,3))//Funcao vai dentro do console.log
console.log(soma(2)) //O outro número é 1 por padrao então retorna 3
