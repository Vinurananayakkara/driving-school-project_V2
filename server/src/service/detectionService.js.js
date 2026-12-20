const Detection = require('../model/detection.model');

// Create
const createDetection = async (data) => {
    return await Detection.create(data);
};

// Get all / paginated
const getDetections = async ({
    userId,
    signLabel,
    page = 1,
    limit = 10
}) => {

    const filter = {};

    if (userId) {
        filter.userId = userId;
    }

    if (signLabel) {
        filter.signLabel = {
            $regex: signLabel,
            $options: 'i'
        };
    }

    const skip = (page - 1) * limit;

    const [detections, total] = await Promise.all([
        Detection.find(filter)
            .sort({ timestamp: -1 })
            .skip(skip)
            .limit(Number(limit))
            .populate('userId', 'username email'),

        Detection.countDocuments(filter)
    ]);

    return {
        detections,
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / limit)
    };
};

// Get one
const getDetectionById = async (id) => {
    return await Detection.findById(id)
        .populate('userId', 'username email');
};

// Update
const updateDetection = async (id, data) => {
    return await Detection.findByIdAndUpdate(
        id,
        data,
        {
            new: true,
            runValidators: true
        }
    ).populate('userId', 'username email');
};

// Delete one
const deleteDetection = async (id) => {
    return await Detection.findByIdAndDelete(id);
};

// Delete all
const deleteAllDetections = async (userId = null) => {

    const filter = {};

    // If userId exists, delete only that user's records.
    // If null, delete everything.
    if (userId) {
        filter.userId = userId;
    }

    return await Detection.deleteMany(filter);
};

module.exports = {
    createDetection,
    getDetections,
    getDetectionById,
    updateDetection,
    deleteDetection,
    deleteAllDetections
};