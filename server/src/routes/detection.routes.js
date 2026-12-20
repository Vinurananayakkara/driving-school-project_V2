const express = require('express');
const router = express.Router();
const {
    saveDetection,
    getDetections,
    getDetectionById,
    deleteDetection,
    deleteAllDetections,
    getDetectionStats
} = require('../controller/detection.controller');

// =====================================================
// IMPORTANT
// /all MUST COME BEFORE /:id
// =====================================================
router.delete(
  '/all',
  deleteAllDetections
);

// POST   /api/detections          — save a detection
router.post('/', saveDetection);

// GET    /api/detections          — list all (with optional ?userId=&signLabel=&page=&limit=)
router.get('/', getDetections);

// GET    /api/detections/stats    — aggregated stats
router.get('/stats', getDetectionStats);

// GET    /api/detections/:id      — single record
router.get('/:id', getDetectionById);

// DELETE /api/detections/:id      — delete a record
router.delete('/:id', deleteDetection);


module.exports = router;
