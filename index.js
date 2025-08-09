const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

let data = []; // ذخیره داده در حافظه موقت

// گرفتن داده
app.get('/data', (req, res) => {
    res.json(data);
});

// ذخیره داده
app.post('/data', (req, res) => {
    data.push(req.body);
    res.json({ message: 'داده ذخیره شد', data });
});

app.listen(process.env.PORT || 3000, () => {
    console.log('Server running...');
});
