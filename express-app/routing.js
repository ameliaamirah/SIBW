const express = require('express');
const app = express();
const port = 3000;

app.use((req, res, next) => {
    console.log('Time:', Date.now());
    next();
});

app.get('/', (req, res) => {
    res.send('Selamat datang...');
});

app.get('/home', (req, res) => {
    res.send('Halaman Beranda (Home)..');
});

app.get('/profil', (req, res) => {
    res.send('Halaman Profil ..');
});

app.get('/user/snack', (req, res) => {
    res.send('Halaman Produk Snack..');
});

app.get('/user/drink', (req, res) => {
    res.send('Halaman Produk Soft Drink..');
});

app.get('/user/snack/:Id', (req, res) => {
    const Id = req.params.Id;
    res.send(`Halaman Produk Snack... ${Id}`);
});

app.get('/user/drink/:Id', (req, res) => {
    const Id = req.params.Id;
    res.send(`Halaman Produk Soft Drink... ${Id}`);
});

app.listen(port, () => {
    console.log(`Aplikasi berjalan di http://localhost:${port}`);
});

