const express = require('express');
const cors = require('cors');
const eventRoutes = require('./routes/eventRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Event Management API is running');
});

app.use('/', eventRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});