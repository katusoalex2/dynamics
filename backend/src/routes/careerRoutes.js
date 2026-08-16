const express = require('express');
const router = express.Router();
const careerController = require('../controllers/careerController');
const { protect, requireAdmin } = require('../middleware/auth');

// Public routes
router.get('/', careerController.getCareers);
router.get('/:id', careerController.getCareerById);

// Admin routes
router.get('/all', protect, requireAdmin, careerController.getAllCareers);
router.post('/', protect, requireAdmin, careerController.createCareer);
router.put('/:id', protect, requireAdmin, careerController.updateCareer);
router.delete('/:id', protect, requireAdmin, careerController.deleteCareer);

module.exports = router;
