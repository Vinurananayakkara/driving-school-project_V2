const mongoose = require('mongoose');

const detectionSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    username: {
        type: String
    },
    signLabel: {
        type: String,
        required: true
    },
    confidence: {
        type: Number,
        required: true
    },
    bbox: {
        x: { type: Number },
        y: { type: Number },
        width: { type: Number },
        height: { type: Number }
    },
    snapshot: {
        type: String  // base64 JPEG annotated frame
    },
    location: {
        lat: { type: Number, default: null },
        lng: { type: Number, default: null }
    },
    sessionId: {
        type: String  // groups detections in the same camera session
    },
    timestamp: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true });

// Index for fast user-based queries
detectionSchema.index({ userId: 1, timestamp: -1 });
detectionSchema.index({ signLabel: 1 });

const Detection = mongoose.model('Detection', detectionSchema);
module.exports = Detection;
