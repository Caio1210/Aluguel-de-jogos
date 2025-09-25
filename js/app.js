let alugados = 1

function quantosAlugados() {
    if (alugados == 0) {
        alert('Nenhum jogo alugado')
    }
    if (alugados == 1) {
        alert(alugados + ' jogo alugado')
    } 
    if (alugados > 1) {
        alert(alugados + ' jogos alugados')
    }
}


function alterarStatus(id) {
    let jogo = document.getElementById(`game-${id}`);
    let botao = jogo.querySelector('.dashboard__item__button');
    let imagem = jogo.querySelector('.dashboard__item__img');
    if (botao.classList.contains('dashboard__item__button--return')) {
        let confirmacao1 = confirm('Tem certeza que deseja devolver o jogo?')
        if (confirmacao1) {
            botao.classList.remove('dashboard__item__button--return');
            botao.classList.add('dashboard__item__button');
            botao.textContent = 'Alugar';
            imagem.classList.remove('dashboard__item__img--rented');
            alugados = alugados - 1
            quantosAlugados()
        }
    } else {
        let confirmacao2 = confirm('Tem certeza que deseja alugar o jogo?')
        if (confirmacao2) {
            botao.classList.add('dashboard__item__button--return');
            botao.textContent = 'Devolver';
            imagem.classList.add('dashboard__item__img--rented');
            alugados = alugados + 1
            quantosAlugados()
        }
    }   
}