const bcrypt = require('bcrypt');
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

app.post('/api/signup', async (req, res) => {
    try{
        const {username, email, password} = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const result = await pool.query(
            'INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING id, username, email',
            [username, email, hashedPassword]           
        );
        res.status(201).json(result.rows[0]);
    }catch(err){
        if(err.code === '23505'){
            res.status(400).json({error: 'Username or Email already exists'});
        }else{
            res.status(500).json({error: 'Server Error'});
        }
    }
});

app.post('/api/signin', async (req, res) => {
    try{
        const {username, password} = req.body;
        const result = await pool.query('SELECT * FROM users WHERE username = $1', [username]);

        if(result.rows.length === 0){
            return res.status(401).json({error: 'Invalid Username or Password'});
        }

        const validPassword = await bcrypt.compare(password, result.rows[0].password);
        if(!validPassword){
            res.status(401).json({error: 'Invalid Password'});
        }else{
            res.json({id: result.rows[0].id, username: result.rows[0].username, email: result.rows[0].email});
        }
    }catch(err){
        console.error(err.message);
        res.status(500).json({error: 'Server Error'});

    }
});

app.listen(PORT, () => {
    console.log(`Listening on port: ${PORT}`);
});