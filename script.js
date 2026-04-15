let numeroSecreto = Math.floor(Math.random()  * 15) + 1;

function vererificar() {
    let palpite = document.getElementyByid("inputNumero"). value;

    if (palpite == numeroSecreto) {
     mensagem.innerText = "Muito bem campeão voçe é o melhor";
    }else if (palpite < numeroSecreto) {
     mensagem.innerText = "Tente um número maior";
    } else {
     mensagem.innerText = "Tente um número um pouco menor por favor";
    }
}
