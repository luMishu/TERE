// --- FORMATAR PREÇO EM R$ ---
const inputPreco = document.getElementById("preco");

inputPreco.addEventListener("input", () => {
    let valor = inputPreco.value.replace(/\D/g, "");
    valor = (valor / 100).toFixed(2);
    inputPreco.value = "R$ " + valor.replace(".", ",");
});

// --- CADASTRAR PRODUTO ---
document.getElementById("form-produto").addEventListener("submit", async (e) => {
    e.preventDefault();

    const nome = document.getElementById("nome").value;
    let preco = document.getElementById("preco").value;

    // Remove R$ e transforma para número
    preco = preco.replace("R$ ", "").replace(",", ".");

    const resposta = await fetch("/produto", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ nome, preco })
    });

    const dados = await resposta.json();

    if (dados.success) {
        window.location.href = "vendas.html";
    } else {
        alert(dados.error);
    }
});
