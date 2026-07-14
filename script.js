// ===== ESPERA A PÁGINA CARREGAR COMPLETAMENTE =====
document.addEventListener('DOMContentLoaded', () => {
    console.log('Página carregada, iniciando JavaScript...')

    // ===== VARIÁVEIS GLOBAIS =====
    let carrinho = []

    // ===== PEGA ELEMENTOS DO HTML =====
    const campoBusca = document.getElementById('campoBusca')
    const produtos = document.querySelectorAll('.produto')
    const botoesCategoria = document.querySelectorAll('.categoria')
    const btnCarrinho = document.getElementById('btnCarrinho')
    const contadorCarrinho = document.getElementById('contadorCarrinho')

    // ===== FUNÇÃO: ATUALIZAR NÚMERO DO CARRINHO =====
    function atualizarContador() {
        if (contadorCarrinho) {
            contadorCarrinho.textContent = carrinho.length
        }
    }

    // ===== FUNÇÃO: BUSCAR PRODUTOS =====
    if (campoBusca) {
        campoBusca.addEventListener('input', (evento) => {
            const textoDigitado = evento.target.value.toLowerCase()

            produtos.forEach(produto => {
                const nome = produto.querySelector('h4').textContent.toLowerCase()

                if (nome.includes(textoDigitado)) {
                    produto.style.display = 'block'
                } else {
                    produto.style.display = 'none'
                }
            })
        })
    }

    // ===== FUNÇÃO: FILTRAR POR CATEGORIA =====
    botoesCategoria.forEach(botao => {
        botao.addEventListener('click', () => {
            const categoriaClicada = botao.textContent.toLowerCase()

            // Marca o botão clicado
            botoesCategoria.forEach(btn => btn.classList.remove('ativo'))
            botao.classList.add('ativo')

            produtos.forEach(produto => {
                const categoriaProduto = produto.getAttribute('data-categoria') || ''

                if (categoriaClicada === 'todos') {
                    produto.style.display = 'block'
                } else if (categoriaProduto === categoriaClicada) {
                    produto.style.display = 'block'
                } else {
                    produto.style.display = 'none'
                }
            })
        })
    })

    // ===== FUNÇÃO: ADICIONAR AO CARRINHO =====
    const botoesAdicionar = document.querySelectorAll('.btn-adicionar')

    botoesAdicionar.forEach(botao => {
        botao.addEventListener('click', (evento) => {
            const produtoDiv = evento.target.closest('.produto')
            const nomeProduto = produtoDiv.querySelector('h4').textContent
            const precoProduto = produtoDiv.querySelector('.preco').textContent

            carrinho.push({ nome: nomeProduto, preco: precoProduto })

            atualizarContador()

            alert(`${nomeProduto} adicionado ao carrinho!`)

            console.log('Carrinho atual:', carrinho)
        })
    })

    // ===== FUNÇÃO: ABRIR CARRINHO =====
    if (btnCarrinho) {
        btnCarrinho.addEventListener('click', () => {
            if (carrinho.length === 0) {
                alert('Seu carrinho está vazio!')
                return
            }

            let mensagem = '=== SEU CARRINHO ===\n\n'

            carrinho.forEach((item, indice) => {
                mensagem += `${indice + 1}. ${item.nome} - ${item.preco}\n`
            })

            mensagem += `\nTotal de itens: ${carrinho.length}`

            alert(mensagem)
        })
    }

    // ===== FUNÇÃO: LIMPAR CARRINHO =====
    window.limparCarrinho = function() {
        carrinho = []
        atualizarContador()
        alert('Carrinho limpo com sucesso!')
    }

    console.log('JavaScript iniciado com sucesso!')
})
