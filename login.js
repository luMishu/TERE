document.getElementById("formLogin").addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;

    const resposta = await fetch("/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, senha })
    });

    const resultado = await resposta.json();

    const msg = document.getElementById("msg");
    msg.innerText = resultado.message || resultado.error;

    if (resultado.success) {
        msg.style.color = "#2ecc71";

        // SALVAR LOGIN
        localStorage.setItem("token", resultado.userId);
        localStorage.setItem("nomeUsuario", resultado.nome);

        setTimeout(() => {
            window.location.href = "index.html";
        }, 1200);
    } else {
        msg.style.color = "red";
    }
});
