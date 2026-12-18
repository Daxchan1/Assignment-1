const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

let products = [];

const {randomUUID} = require('crypto');
app.post('/products', (req, res) => {
  const {name, price, description} = req.body;

  if (!name || !price || typeof price !== 'number' || price < 0) {
    return res.status(400).json({error: 'Invalid product data'});
  }
  const newproduct = {
    id: randomUUID(),
    name,
    price,
    description: description || ''
    };

    products.push(newproduct);

    res.status(201).json({message: 'Product created successfully', product: newproduct});

});

app.get('/products', (req, res) => {

    res.status(200).json({
        message: 'Products retrieved successfully',
        products: products
    });
});

app.put('/products/:id', (req, res) => {

    const productindex = products.findIndex(product => product.id === req.params.id);
    if (productindex === -1) {
        return res.status(404).json({error: 'Product not found'});
    }

    const {name, price, description} = req.body;

    if (
        (name !== undefined && typeof name !== 'string') ||
        (price !== undefined && (typeof price !== 'number' || price < 0)) ||
        (description !== undefined && typeof description !== 'string')
    ) {
        return res.status(400).json({error: 'Invalid product data'});
    }
    products[productindex] = {...products[productindex], 
        ...req.body};
    res.status(200).json({message: 'Product updated successfully', product: products[productindex]});

});

app.delete('/products/:id', (req, res) => {
    const productindex = products.findIndex(product => product.id === req.params.id);
    if (productindex === -1) {
        return res.status(404).json({error: 'Product not found'});
    }
    const deletedProduct = products.splice(productindex, 1);
    res.status(200).json({message: 'Product deleted successfully', product: deletedProduct});

});


app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});