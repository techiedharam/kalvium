const express = require('express');
const connectDB = require('./config/db');
const productRoutes = require('./routes/product.route.js');

const app = express();
const port = 3000;

// Middleware
app.use(express.json());

// Routes
app.use("/api/products", productRoutes);

app.get('/', (req, res) => res.send('Hello from Node API'));

app.listen(port, async () => {
  await connectDB();
  console.log(`crud-app listening on port ${port}!`);
});
