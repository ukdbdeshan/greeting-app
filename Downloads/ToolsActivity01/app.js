const express = require('express');
const app = express();

app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send(`
        <form action="/greet" method="POST">
            <input type="text" name="userName" placeholder="Enter your name" required>
            <button type="submit">Get Greeting</button>
        </form>
    `);
});

app.post('/greet', (req, res) => {
    const name = req.body.userName;
    res.redirect(`/welcome?name=${encodeURIComponent(name)}`);
});

app.get('/welcome', (req, res) => {
    const name = req.query.name || "Guest";
    res.send(`<h1>Hello, ${name}!</h1><a href="/">Go Back</a>`);
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});