const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const pool = require('./db');
const { use } = require('react');

const app = express();
const PORT = process.env.PORT || 3000;
app.use(cors());
app.use(express.json());

//Authentication Middleware 
function authenticateToken(req, res, next){
  const authHeader = req.headers['authorization'];
  //Extracts token string after "Bearer "
  const token = authHeader && authHeader.split(' ')[1];
  if(!token){
    return res.status(401).json({error: 'Access Denied'});
  }    
  //Checks if token is still valid. then attaches decoded user to req.user
  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if(err){
        return res.status(403).json({error: 'Invalid Token'});
    }else{
        req.user = decoded;
        next();
    }
  })
}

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
        //Checks to make sure user fills in all fields 
        if(!username || !email || !password) return res.status(400).json({error:'Username, password and email are required'});

        //Make sure no weird spaces in username or email
        const cleanUsername = username.trim();
        const cleanEmail = email.trim();

        const hashedPassword = await bcrypt.hash(password, 10);
        const result = await pool.query(
            'INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING id, username, email',
            [cleanUsername, cleanEmail, hashedPassword]           
        );
    
        const user = result.rows[0];
        //creates a signed JWT token for 2 hours so can authenticate future requests
        const token = jwt.sign(
            {id: user.id, username: user.username},
            process.env.JWT_SECRET,
            {expiresIn: '2h'}
        );
        res.status(201).json({user, token});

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

        if(!username || !password) return res.status(400).json({error:'Invalid username or password'});
        //Make sure no weird spaces in username
        const cleanUsername = username.trim();

        const result = await pool.query('SELECT * FROM users WHERE username = $1', [cleanUsername]);

        if(result.rows.length === 0){
            return res.status(401).json({error: 'Invalid Username or Password'});
        }

        const validPassword = await bcrypt.compare(password, result.rows[0].password);
        if(!validPassword){
            res.status(401).json({error: 'Invalid username or password'});
        }else{
          //gives the user a token 
          const user = result.rows[0];
           //creates a signed JWT token for 2 hours so can authenticate future requests
          const token = jwt.sign(
            {id: user.id, username: user.username},
            process.env.JWT_SECRET,
            {expiresIn: '2h'}
           );
        res.status(200).json({user: {id: user.id, username: user.username, email: user.email}, token});
        }
    }catch(err){
        console.error(err.message);
        res.status(500).json({error: 'Server Error'});

    }
});

app.post('/api/checkout', authenticateToken, async (req, res) => {
    try{
        const {address, country, zip, order_method, user_id, total_price, cart} = req.body;
        if(!cart || cart.length === 0){
            return res.status(400).json({error: 'Cart cannot be empty'})
        }
        //Checks to makes sure all fields are entered
        if(!address || !country || !zip || !order_method){
          return res.status(400).json({error: 'All shipping fields are required'});
        }
        const orderResult = await pool.query(
            'INSERT INTO checkout (user_id, address, zip, country, order_method, total_price) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id',
            [user_id || null, address, zip, country, order_method, total_price]
        );
        const checkoutId = orderResult.rows[0].id;
        for(const item of cart){
            //check if can subtract from stock
            if(item.quantity > 0){
                const updateStock = await pool.query(
                'UPDATE toy SET stock = stock - $1 WHERE id = $2',
                [item.quantity, item.id]
                );
            
                const checkoutResult = await pool.query(
                'INSERT INTO checked_out_toy (toy_id, checkout_id, quantity) VALUES ($1, $2, $3)',
                [item.id, checkoutId, item.quantity]
                );
            }
        }
        res.status(201).json({message: 'Order placed!', checkoutId});
    }catch(err){
        console.error(err.message);
        res.status(500).json({error: 'Server Error'});
    }
});

/*To retrieve mailing info given by user */
app.get('/api/checkout/latest/:userId', authenticateToken, async (req, res) => {
    try{
      const {userId} = req.params;
      const result = await pool.query(
        'SELECT address, country, zip FROM checkout WHERE user_id = $1 ORDER BY id DESC LIMIT 1',
        [userId]
      );
      if(result.rows.length > 0){
        return res.json(result.rows[0]);
      }else{
        return res.json(null);
      }
    } catch(err){
      console.error(err.message);
      res.status(500).json({error: 'Server Error'});
    }
});

if(require.main === module){
  app.listen(PORT, () => {
    console.log(`Listening on port: ${PORT}`);
  });
};
module.exports = app;