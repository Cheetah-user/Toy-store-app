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

app.get('/api/toys/:id', async (req, res) => {
    try{
      const {id} = req.params;
      const result = await pool.query('SELECT * FROM toy WHERE id = $1', [id]);
      if(result.rows.length === 0){
        return res.status(404).json({error: 'Toy not found'});
      }
      res.json(result.rows[0]);
    }catch(err){
        console.error(err.message);
        res.status(500).json({error: 'Server Error'});
    }
});

app.get('/api/categories', async (req, res) => {
    try{
      const result = await pool.query('SELECT * FROM category');
      res.json(result.rows);
    }catch(err){
        console.error(err.message);
        res.status(500).json({error: 'Server Error'});
    }
});

app.listen(PORT, () => {
    console.log(`Listening on port: ${PORT}`);
});