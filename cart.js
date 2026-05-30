const express = require('express');
const router = express.Router();

router.get('/:userId', (req, res) => {
  res.send(`Fetching cart for user with id: ${req.params.userId}`);
});

router.post('/:userId', (req, res) => {
  res.send(`Add product to cart for user with id: ${req.params.userId}` );
});

module.exports = router;