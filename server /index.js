require('dotenv').config();
const express = require('express');
const cors = require('cors');
const pool = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;
app.use(cors());
app.use(express.json());

app.get('/api/toys', async (req, res) => {
    try{
      const result = await pool.query('SELECT * FROM toy');
      res.json(result.rows);
    }catch(err){
        console.error(err.message);
        res.status(500).json({error: 'Server Error'});
    }
});

app.listen(PORT, () => {
    console.log(`Listening on port: ${PORT}`);
});