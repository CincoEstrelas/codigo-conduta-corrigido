const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const USER = process.env.USER || "colaborador";
const PASS = process.env.PASS || "1234";

app.post('/login', (req, res) => {
    const { user, pass } = req.body;
    if (user === USER && pass === PASS) {
        res.json({ success: true });
    } else {
        res.json({ success: false });
    }
});

app.post('/sugestao', (req, res) => {
    const { mensagem } = req.body;

    let dados = [];
    if (fs.existsSync('sugestoes.json')) {
        dados = JSON.parse(fs.readFileSync('sugestoes.json'));
    }

    dados.push({ mensagem, data: new Date() });

    fs.writeFileSync('sugestoes.json', JSON.stringify(dados, null, 2));

    res.json({ success: true });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Servidor rodando"));
