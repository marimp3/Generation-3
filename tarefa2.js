const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let menores21 = 0;
let maiores50 = 0;

function perguntar() {
    rl.question('Digite a idade (ou uma idade negativa para terminar): ', (resposta) => {
        let idade = parseInt(resposta);

        if (idade < 0) {
            console.log(`Total de pessoas com menos de 21 anos: ${menores21}`);
            console.log(`Total de pessoas com mais de 50 anos: ${maiores50}`);
            rl.close();
        } else {
            if (idade < 21) {
                menores21++;
            } else if (idade > 50) {
                maiores50++;
            }
            perguntar(); // chama novamente
        }
    });
}

perguntar();
