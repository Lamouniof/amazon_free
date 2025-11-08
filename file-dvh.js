const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const app = express();
const port = 3000;

app.use(bodyParser.json());

app.post('/saveData', (req, res) => {
    const { email, password } = req.body;
    const data = `Email: ${email}\nMot de passe: ${password}\n\n`;
    fs.appendFile('credentials.txt', data, (err) => {
        if (err) {
            return res.status(500).json({ error: 'Erreur lors de l\'enregistrement des données' });
        }
        res.json({ message: 'Données enregistrées avec succès' });
    });
});

app.listen(port, () => {
    console.log(`Serveur en cours d'exécution sur http://localhost:${port}`);
});