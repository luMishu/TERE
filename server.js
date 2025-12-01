import express from "express";
import bcrypt from "bcrypt";
import mysql from "mysql2";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());
app.use(cors());

app.use(express.static(path.join(__dirname)));  

const db = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "michiura12",
    database: "loja"
});

// CADASTRO
app.post("/cadastro", (req, res) => {
    const { nome, email, senha } = req.body;

    if (!nome || !email || !senha) {
        return res.status(400).json({ error: "Preencha todos os campos!" });
    }

    const hash = bcrypt.hashSync(senha, 10);

    db.query(
        "INSERT INTO users (nome, email, senha) VALUES (?, ?, ?)",
        [nome, email, hash],
        (err) => {
            if (err) {
                return res.status(400).json({ error: "Email já cadastrado." });
            }
            res.json({ success: true, message: "Usuário cadastrado!" });
        }
    );
});

// LOGIN
app.post("/login", (req, res) => {
    const { email, senha } = req.body;

    db.query("SELECT * FROM users WHERE email = ?", [email], (err, results) => {
        if (err || results.length === 0) {
            return res.status(400).json({ error: "Email não encontrado!" });
        }

        const user = results[0];
        const valid = bcrypt.compareSync(senha, user.senha);

        if (!valid) {
            return res.status(400).json({ error: "Senha incorreta!" });
        }

        res.json({
            success: true,
            message: "Login realizado!",
            userId: user.id,
            nome: user.nome
        });
    });
});
// CADASTRAR PRODUTO
app.post("/produto", (req, res) => {
    const { nome, preco } = req.body;

    if (!nome || !preco) {
        return res.status(400).json({ error: "Preencha todos os campos!" });
    }

    db.query(
        "INSERT INTO produtos (nome, preco) VALUES (?, ?)",
        [nome, preco],
        (err) => {
            if (err) {
                console.log(err);
                return res.status(500).json({ error: "Erro ao cadastrar produto." });
            }

            res.json({ success: true, message: "Produto cadastrado!" });
        }
    );
});

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});
