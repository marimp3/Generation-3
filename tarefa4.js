

const leia = require('readline-sync');

let vetor =[67,9,17,12,45,2,35,9,23,11];
let numero, posicao;

function busca(){numero = leia.questionInt("Digite um numero para buscar no vetor: ");

    posicao = vetor.indexOf(numero);

    if(posicao !== -1){
        console.log("O numero "+ numero+ " esta na posicao " + posicao + " do vetor." );
    }else{
        console.log("O numero não foi encontrado.")}}
busca();