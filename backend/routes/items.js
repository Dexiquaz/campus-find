const express = require('express');
const router = express.Router();
const { getItems, createItem, getItemById, deleteItem, getMyItems, getStats } = require('../controllers/itemController');
const { protect, admin } = require('../middleware/authMiddleware');
const upload = require('../config/cloudinary');

router.get('/me', protect, getMyItems);
router.get('/stats', protect, admin, getStats);

router.route('/')
  .get(getItems)
  .post(protect, upload.single('image'), createItem);

router.route('/:id')
  .get(getItemById)
  .delete(protect, deleteItem);

module.exports = router;
