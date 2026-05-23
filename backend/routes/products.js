const express = require('express');
const {
  getProducts,
  getProductsByDealer,
  createProduct,
  getProductById,
  updateProduct,
  deleteProduct,
} = require('../controllers/dbController');

const router = express.Router();

// Get all products
router.get('/', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 50;
    const products = await getProducts(limit);
    res.json({ products });
  } catch (error) {
    console.error('Get products error:', error);
    res.status(500).json({ error: error.message || 'Failed to get products' });
  }
});

// Get products by dealer
router.get('/dealer/:dealerId', async (req, res) => {
  try {
    const products = await getProductsByDealer(req.params.dealerId);
    res.json({ products });
  } catch (error) {
    console.error('Get dealer products error:', error);
    res.status(500).json({ error: error.message || 'Failed to get dealer products' });
  }
});

// Get product by ID
router.get('/:id', async (req, res) => {
  try {
    const product = await getProductById(req.params.id);
    
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json({ product });
  } catch (error) {
    console.error('Get product error:', error);
    res.status(500).json({ error: error.message || 'Failed to get product' });
  }
});

// Create product
router.post('/', async (req, res) => {
  try {
    const { dealer_id, name, description, price, moq, image_urls } = req.body;
    const product = await createProduct({
      dealer_id,
      name,
      description,
      price,
      moq,
      image_urls,
    });
    res.status(201).json({ product });
  } catch (error) {
    console.error('Create product error:', error);
    res.status(500).json({ error: error.message || 'Failed to create product' });
  }
});

// Update product
router.put('/:id', async (req, res) => {
  try {
    const updated = await updateProduct(req.params.id, req.body);
    
    if (!updated) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json({ product: updated });
  } catch (error) {
    console.error('Update product error:', error);
    res.status(500).json({ error: error.message || 'Failed to update product' });
  }
});

// Delete product
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await deleteProduct(req.params.id);
    
    if (!deleted) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json({ message: 'Product deleted' });
  } catch (error) {
    console.error('Delete product error:', error);
    res.status(500).json({ error: error.message || 'Failed to delete product' });
  }
});

module.exports = router;
