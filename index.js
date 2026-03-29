// passo 1 - pegar o botão de aplicar filtros do HTML e mandar pro JS
const botaoFiltrar = document.querySelector(".btn-filtrar")
// passo 2 - escutar o clique do botão de aplicar filtro
botaoFiltrar.addEventListener('click', function () {
    console.log('clicou no botao filtrar');
    // passo 3 - pegar os valores dos campos de categoria e preco
    const categoriaSelecionada = document.querySelector('#categoria').value;
    console.log(categoriaSelecionada)
    const precoMaximoSelecionado = document.querySelector('#preco').value;
    console.log(precoMaximoSelecionado)
    // passo 4 - para cada carta, verificar se ela deve ou não ser mostrada ou escondida baseada nos filtros que a pessoa digitou
    const cartas = document.querySelectorAll('.carta');

    cartas.forEach(function (carta) {
        const categoriaCarta = carta.dataset.categoria;
        console.log(categoriaCarta)

        let mostrarCarta = true
        console.log('a categoria selecionada foi:')

        const temFiltroDeCategoria = !== '';

        const cartaNaoBateComFiltroDeCategoria = categoriaSelecionada.tolowerCase() !== categoriaCarta.tolowerCase();

        if (categoriaSelecionada !== '' && categoriaSelecionada.tolowerCase() !== categoriaCarta.tolowerCase()) {
            mostrarCarta = false
        }

        if (mostrarCarta) {
            carta.classList.add('mostrar');
            carta.classList.remove('esconder');
        }
    })
})

