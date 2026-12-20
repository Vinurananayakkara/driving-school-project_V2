const Detection = require('../model/detection.model');


// ── Save a new detection record ───────────────────────────────────────────────
const saveDetection = async (req, res) => {
    try {
        const { userId, username, signLabel, confidence, bbox, snapshot, location, sessionId } = req.body;

        if (!userId || !signLabel || confidence === undefined) {
            return res.status(400).json({ message: 'userId, signLabel, and confidence are required.' });
        }

        const detection = new Detection({
            userId,
            username,
            signLabel,
            confidence,
            bbox,
            snapshot,
            location,
            sessionId
        });

        const saved = await detection.save();
        return res.status(201).json({ message: 'Detection saved.', detection: saved });

    } catch (err) {
        console.error('[Detection] Save error:', err);
        return res.status(500).json({ message: 'Failed to save detection.', error: err.message });
    }
};

// ── Get all detections (admin: all, user: own) ────────────────────────────────
const getDetections = async (req, res) => {
    try {
        const { userId, signLabel, limit = 100, page = 1 } = req.query;

        const filter = {};
        if (userId) filter.userId = userId;
        if (signLabel) filter.signLabel = { $regex: signLabel, $options: 'i' };

        const skip = (parseInt(page) - 1) * parseInt(limit);
        const total = await Detection.countDocuments(filter);

        const detections = await Detection
            .find(filter)
            .sort({ timestamp: -1 })
            .skip(skip)
            .limit(parseInt(limit))
            .populate('userId', 'username firstname lastname');

        return res.status(200).json({
            total,
            page: parseInt(page),
            limit: parseInt(limit),
            detections
        });

    } catch (err) {
        console.error('[Detection] Fetch error:', err);
        return res.status(500).json({ message: 'Failed to fetch detections.', error: err.message });
    }
};

// ── Get a single detection by ID ──────────────────────────────────────────────
const getDetectionById = async (req, res) => {
    try {
        const detection = await Detection.findById(req.params.id)
            .populate('userId', 'username firstname lastname');

        if (!detection) {
            return res.status(404).json({ message: 'Detection not found.' });
        }
        return res.status(200).json(detection);

    } catch (err) {
        return res.status(500).json({ message: 'Error fetching detection.', error: err.message });
    }
};

// ── Delete a detection ────────────────────────────────────────────────────────
const deleteDetection = async (req, res) => {
    try {
        const deleted = await Detection.findByIdAndDelete(req.params.id);
        if (!deleted) {
            return res.status(404).json({ message: 'Detection not found.' });
        }
        return res.status(200).json({ message: 'Detection deleted successfully.' });

    } catch (err) {
        return res.status(500).json({ message: 'Error deleting detection.', error: err.message });
    }
};

// ── Delete all detection ────────────────────────────────────────────────────────
const deleteAllDetections = async (req, res) => {
  try {

    const { userId } = req.query;

    const filter = userId
      ? { userId }
      : {};

    const result =
      await Detection.deleteMany(filter);

    return res.status(200).json({
      success: true,
      message: userId
        ? 'User detection records deleted successfully.'
        : 'All detection records deleted successfully.',
      deletedCount: result.deletedCount
    });

  } catch (error) {

    console.error(
      '[Delete All Detections]',
      error
    );

    return res.status(500).json({
      success: false,
      message: 'Failed to delete detection records.'
    });
  }
};

// ── Statistics endpoint ───────────────────────────────────────────────────────
const getDetectionStats = async (req, res) => {
    try {
        const { userId } = req.query;
        const matchStage = userId ? { $match: { userId: new require('mongoose').Types.ObjectId(userId) } } : { $match: {} };

        const stats = await Detection.aggregate([
            matchStage,
            {
                $group: {
                    _id: '$signLabel',
                    count: { $sum: 1 },
                    avgConfidence: { $avg: '$confidence' }
                }
            },
            { $sort: { count: -1 } },
            { $limit: 10 }
        ]);

        const total = await Detection.countDocuments(userId ? { userId } : {});

        return res.status(200).json({ total, byLabel: stats });

    } catch (err) {
        return res.status(500).json({ message: 'Stats error.', error: err.message });
    }
};

module.exports = {
    saveDetection,
    getDetections,
    getDetectionById,
    deleteDetection,
    deleteAllDetections,
    getDetectionStats
};
