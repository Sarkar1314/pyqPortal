const express = require('express');
const router = express.Router();
const pyqController = require('../controllers/pyqController');
const upload = require('../middleware/upload');
const { authenticateToken, canUpload, canDelete } = require('../middleware/auth');

// Public routes (no authentication required)
router.get('/search', pyqController.searchPyqs);
router.get('/all', pyqController.getAllPyqs);
router.get('/download/:id', pyqController.downloadPyq);

// Protected routes (authentication required)
router.post('/upload', authenticateToken, canUpload, upload.single('file'), pyqController.uploadPyq);
router.delete('/:id', authenticateToken, canDelete, pyqController.deletePyq);

module.exports = router;
