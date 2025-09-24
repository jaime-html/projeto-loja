// Carrinho em memória
const carrinho = [];
const modal = document.getElementById("carrinho-modal");
const lista = document.getElementById("lista-carrinho");
const totalSpan = document.getElementById("total");
const qtdeSpan = document.getElementById("qtde");

// Função para atualizar o carrinho
function atualizarCarrinho(){
    lista.innerHTML = "";
    let total = 0;
    carrinho.forEach((item,i)=>{
        total += item.preco;
        const li = document.createElement("li");
        li.innerHTML = `${item.nome} - R$ ${item.preco.toFixed(2)}
        <button data-i="${i}" class="remover">✖</button>`;
        lista.appendChild(li);
    });
    totalSpan.textContent = total.toFixed(2);
    qtdeSpan.textContent = carrinho.length;

    // Remove item do carrinho
    document.querySelectorAll(".remover").forEach(btn=>{
        btn.addEventListener("click", ()=>{
            carrinho.splice(btn.dataset.i,1);
            atualizarCarrinho();
        });
    });
}

// Adicionar produtos ao carrinho
document.querySelectorAll(".adicionar").forEach(btn => {
    btn.addEventListener("click", ()=>{
        const card = btn.closest(".card");
        const nome = card.dataset.nome;
        const preco = parseFloat(card.dataset.preco);
        carrinho.push({ nome, preco });
        atualizarCarrinho();
        modal.style.display = "block"; // abre o modal
    });
});

// Abrir e fechar modal
document.getElementById("abrir-carrinho").onclick = e => {
    e.preventDefault();
    modal.style.display = "block";
};
document.querySelector(".fechar").onclick = () => modal.style.display = "none";
window.onclick = e => { if(e.target === modal) modal.style.display = "none"; };

// Finalizar compra
document.getElementById("finalizar").onclick = ()=>{
    alert("Compra finalizada! Itens: " + carrinho.length);
    carrinho.length = 0;
    atualizarCarrinho();
    modal.style.display = "none";
};

