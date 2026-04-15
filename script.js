let numeroSecreto = Math.floor(Math.random()  * 10) + 1;

function verificar() {
    let palpite = document.getElementyById("inputNumero"). value;
    let mensagem = document.getElementyById("mensagem"). value;


    if (palpite == numeroSecreto) {
     mensagem.innerText = "Muito bem campeão voçe é o melhor";
    }else if (palpite < numeroSecreto) {
     mensagem.innerText = "Tente um número maior";
    } else {
     mensagem.innerText = "Tente um número um pouco menor por favor";
    }
}
