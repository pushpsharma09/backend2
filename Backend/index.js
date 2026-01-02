const express = require('express');
const app = express();
let port = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send("hello world")
})
app.get('/api/jokes', (req, res) => {
    const jokes = [
        {
            id: 1,
            title: 'A joke',
            content: "This is a joke"
        },
        {
            id: 2,
            title: 'sec joke',
            content: "This  2 is a joke"
        },
        {
            id: 3,
            title: ' third joke',
            content: "This  3 is a joke"
        }
    ]
    res.send(jokes);
})
app.listen(port, () => {
    console.log(`server is serving at http://localhost:${port}`);
});