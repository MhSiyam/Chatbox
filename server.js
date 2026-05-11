const express = require('express');
const bodyParser = require('body-parser');
const mysql = require('mysql');

const app = express();
const port = process.env.PORT || 5000;

// Parse application/x-www-form-urlencoded
app.use(bodyParser.urlencoded({ extended: false }));

// Parse application/json
app.use(bodyParser.json());

// MySQL connection
const pool = mysql.createPool({
  connectionLimit: 10,
  host: 'localhost',
  user: 'root',
  password: 'root',
  database: 'nodejs_beers'
});

// Get all beers
app.get('/', (req, res) => {
  pool.getConnection((err, connection) => {
    if (err) throw err;
    console.log('connected as id ' + connection.threadId);
    connection.query('SELECT * from beers', (err, rows) => {
      connection.release(); // return the connection to pool
      if (!err) {
        res.send(rows);
      } else {
        console.log(err);
      }
    });
  });
});

// Get an beer
app.get('/:id', (req, res) => {
  pool.getConnection((err, connection) => {
    if (err) throw err;
    connection.query('SELECT * FROM beers WHERE id = ? ', [req.params.id], (err, rows) => {
      connection.release(); // return the connection to pool
      if (!err) {
        res.send(rows);
      } else {
        console.log(err);
      }
    });
  });
});

// Delete a beer
app.delete('/:id', (req, res) => {
  pool.getConnection((err, connection) => {
    if (err) throw err;
    connection.query('DELETE FROM beers WHERE id = ? ', [req.params.id], (err, rows) => {
      connection.release(); // return the connection to pool
      if (!err) {
        res.send(`Beer with the record ID ${[req.params.id]} has been removed.`);
      } else {
        console.log(err);
      }
    });
  });
});

// Add beer
app.post('/', (req, res) => {
  pool.getConnection((err, connection) => {
    if (err) throw err;
    const params = req.body;
    connection.query('INSERT INTO beers SET ? ', params, (err, rows) => {
      connection.release(); // return the connection to pool
      if (!err) {
        res.send(`Beer with the record ID  has been added.`);
      } else {
        console.log(err);
      }
    });
  });
});

// Update beer
app.put('/:id', (req, res) => {
  pool.getConnection((err, connection) => {
    if (err) throw err;
    console.log(`connected as id ${connection.threadId}`);
    const { id, name, tagline, description, image } = req.body;
    connection.query('UPDATE beers SET name = ?, tagline = ?, description = ?, image = ? WHERE id = ? ', [name, tagline, description, image, id], (err, rows) => {
      connection.release(); // return the connection to pool
      if (!err) {
        res.send(`Beer with the name: ${name} has been added.`);
      } else {
        console.log(err);
      }
    });
  });
});

// Listen on environment port or 5000
app.listen(3000, () => console.log(`Listening on port 3000`));