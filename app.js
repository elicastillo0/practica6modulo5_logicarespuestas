const express = require(`express`);
const app = express();
const port = 3000;


app.get('/users/:id', (req, res) => {
    try {
        if (isNaN(parseInt(req.params.id))) {
            return res.status(400).json({
                message: 'El id debe ser un valor numérico'
            });
        }

        const usersSelected = users.filter(elem => elem.id === parseInt(req.params.id));
        if (usersSelected.length === 0) {
            return res.status(200).json({
                message: 'No existe ningún usuario con ese id',
            });
        }

        res.status(200).json({
            message: 'OK',
            user: usersSelected[0]
        });

    } catch (error) {
        return res.status(500).json({ error: error.toString() });
    }
});


app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);
})