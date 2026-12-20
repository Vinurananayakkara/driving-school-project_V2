import React, { useRef, useState, useEffect, useCallback, useContext } from 'react';
import axios from 'axios';
import { UserContext } from '../../App';

const AI_SERVICE_URL = 'http://localhost:8000';
const SERVER_URL = 'http://localhost:3000';

const DETECT_INTERVAL_MS = 1000;
const FEED_COOLDOWN = 5000;
const AUTO_SAVE_COOLDOWN = 8000;
const ALERT_COOLDOWN = 5000;

// ── Confidence thresholds ─────────────────────────────────────────────────────
const MIN_CONFIDENCE = 0.30;
const CLASS_MIN_CONFIDENCE = {
  busstop: 0.30,
  crosswalk: 0.30,
  noparking: 0.30,
  roadsign: 0.30,
  speedlimit: 0.30,
  trafficlight: 0.55,
  stop: 0.30
};

// ── Helpers ───────────────────────────────────────────────────────────────────
const confClass = (c) => (c >= 0.7 ? 'ai-conf-high' : c >= 0.45 ? 'ai-conf-mid' : 'ai-conf-low');
const fmtTime = (d) => new Date(d).toLocaleTimeString();
const prettyLabel = (label) => displayNames[label] || label;

const displayNames = {
  busstop: 'Bus Stop',
  crosswalk: 'Crosswalk',
  noparking: 'No Parking',
  roadsign: 'Road Sign',
  speedlimit: 'Speed Limit',
  trafficlight: 'Traffic Light',
  stop: 'Stop'
};

const signIcons = {
  busstop: '🚌',
  crosswalk: '🚸',
  noparking: '🚫',
  roadsign: '🛣️',
  speedlimit: '🔢',
  trafficlight: '🚦',
  stop: '🛑'
};

const alertMessages = {
  busstop: 'Bus stop detected.',
  crosswalk: 'Crosswalk detected.',
  noparking: 'No parking sign detected.',
  roadsign: 'Road sign detected.',
  speedlimit: 'Speed limit sign detected.',
  trafficlight: 'Traffic light detected.',
  stop: 'Stop sign detected.'
};

// ── Unique session id ─────────────────────────────────────────────────────────
const makeSession = () => `sess_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

const LiveCamera = () => {
  const { user } = useContext(UserContext);

  // Refs
  const videoRef = useRef(null);
  const canvasRef = useRef(null);   // overlay (bounding boxes)
  const captureRef = useRef(null);  // hidden canvas for frame capture
  const streamRef = useRef(null);
  const sessionRef = useRef(makeSession());
  const busyRef = useRef(false);    // prevents overlapping inference requests

  const lastAlertRef = useRef({});  // voice alert cooldown per label
  const lastFeedRef = useRef({});   // live feed cooldown per label
  const lastSavedRef = useRef({});  // auto-save cooldown per label

  // State
  const [isLive, setIsLive] = useState(false);
  const [detecting, setDetecting] = useState(false);
  const [autoSave, setAutoSave] = useState(false);
  const [detections, setDetections] = useState([]); // live feed list
  const [savedCount, setSavedCount] = useState(0);
  const [latency, setLatency] = useState(0);
  const [toast, setToast] = useState(null);
  const [serviceOk, setServiceOk] = useState(null); // null=unknown true/false
  const [error, setError] = useState(null);

  // ── Check AI service health ─────────────────────────────────────────────────
  useEffect(() => {
    axios.get(`${AI_SERVICE_URL}/health`)
      .then(() => setServiceOk(true))
      .catch(() => setServiceOk(false));
  }, []);

  // ── Show toast helper ───────────────────────────────────────────────────────
  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  }, []);

  // ── Voice alert (cooldown per label) ────────────────────────────────────────
  const speakAlert = useCallback((label) => {
    const now = Date.now();

    if (lastAlertRef.current[label] && now - lastAlertRef.current[label] < ALERT_COOLDOWN) {
      return;
    }
    lastAlertRef.current[label] = now;

    const utterance = new SpeechSynthesisUtterance(alertMessages[label] || `${label} detected.`);
    utterance.rate = 0.9;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;

    const englishVoice = window.speechSynthesis
      .getVoices()
      .find((v) => v.lang && v.lang.startsWith('en'));
    if (englishVoice) utterance.voice = englishVoice;

    // No cancel() here: when several signs appear in one frame, cancelling
    // would cut off all but the last one. The browser queues them instead.
    window.speechSynthesis.speak(utterance);
  }, []);

  // ── Clear overlay canvas ────────────────────────────────────────────────────
  const clearOverlay = () => {
    const canvas = canvasRef.current;
    if (canvas) canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height);
  };

  // ── Draw bounding boxes on the overlay canvas ───────────────────────────────
  const drawBoxes = useCallback((detectedItems, imgW, imgH) => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!canvas || !video) return;

    const vw = video.videoWidth || video.clientWidth;
    const vh = video.videoHeight || video.clientHeight;

    canvas.width = vw;
    canvas.height = vh;

    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, vw, vh);

    const scaleX = vw / (imgW || vw);
    const scaleY = vh / (imgH || vh);

    detectedItems.forEach((d) => {
      const { x, y, width, height } = d.bbox;

      const sx = x * scaleX;
      const sy = y * scaleY;
      const sw = width * scaleX;
      const sh = height * scaleY;

      const confidence = d.confidence || 0;

      // Confidence-based colour
      let color = '#10b981';
      if (confidence < 0.45) color = '#ef4444';
      else if (confidence < 0.70) color = '#f59e0b';

      // Bounding box
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = 3;
      ctx.lineJoin = 'round';
      ctx.shadowColor = 'rgba(0, 0, 0, 0.65)';
      ctx.shadowBlur = 5;
      ctx.strokeRect(sx, sy, sw, sh);
      ctx.restore();

      // Label
      const label =
        `${prettyLabel(d.label).toUpperCase()} • ` +
        `${(confidence * 100).toFixed(0)}%`;

      ctx.font = '600 13px Inter, Arial, sans-serif';
      const textWidth = ctx.measureText(label).width;

      const paddingX = 9;
      const labelHeight = 26;
      const labelWidth = textWidth + paddingX * 2;

      // Keep label inside the video if box is near the top
      const labelX = Math.max(0, sx);
      const labelY = sy - labelHeight >= 0 ? sy - labelHeight : sy;

      ctx.save();
      ctx.fillStyle = color;
      ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
      ctx.shadowBlur = 4;
      ctx.beginPath();
      if (ctx.roundRect) {
        ctx.roundRect(labelX, labelY, labelWidth, labelHeight, 5);
      } else {
        ctx.rect(labelX, labelY, labelWidth, labelHeight); // older browsers
      }
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = '#ffffff';
      ctx.font = '600 13px Inter, Arial, sans-serif';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, labelX + paddingX, labelY + labelHeight / 2);

      // Corner markers
      const corner = Math.min(12, sw * 0.15, sh * 0.15);

      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';

      // Top-left
      ctx.beginPath();
      ctx.moveTo(sx, sy + corner);
      ctx.lineTo(sx, sy);
      ctx.lineTo(sx + corner, sy);
      ctx.stroke();

      // Top-right
      ctx.beginPath();
      ctx.moveTo(sx + sw - corner, sy);
      ctx.lineTo(sx + sw, sy);
      ctx.lineTo(sx + sw, sy + corner);
      ctx.stroke();

      // Bottom-left
      ctx.beginPath();
      ctx.moveTo(sx, sy + sh - corner);
      ctx.lineTo(sx, sy + sh);
      ctx.lineTo(sx + corner, sy + sh);
      ctx.stroke();

      // Bottom-right
      ctx.beginPath();
      ctx.moveTo(sx + sw - corner, sy + sh);
      ctx.lineTo(sx + sw, sy + sh);
      ctx.lineTo(sx + sw, sy + sh - corner);
      ctx.stroke();

      ctx.restore();
    });
  }, []);

  // ── Save a detection to the server ──────────────────────────────────────────
  const saveDetectionRecord = useCallback(async (detection, snapshot) => {
    if (!user) return;
    try {
      await axios.post(`${SERVER_URL}/api/detections`, {
        userId: user._id,
        username: user.username,
        signLabel: detection.label,
        confidence: detection.confidence,
        bbox: detection.bbox,
        snapshot,
        sessionId: sessionRef.current
      });
      setSavedCount((prev) => prev + 1);
      showToast(`Saved: ${detection.label}`);
    } catch (err) {
      console.error('[Save]', err);
    }
  }, [user, showToast]);

  // ── Capture a frame and send to AI ──────────────────────────────────────────
  const captureAndDetect = useCallback(async () => {
    const video = videoRef.current;
    const cap = captureRef.current;

    if (!video || !cap || video.readyState < 2) return;
    if (busyRef.current) return; // previous request still running

    busyRef.current = true;

    try {
      const vw = video.videoWidth;
      const vh = video.videoHeight;

      cap.width = vw;
      cap.height = vh;
      cap.getContext('2d').drawImage(video, 0, 0, vw, vh);

      const b64 = cap.toDataURL('image/jpeg', 0.85);

      const t0 = performance.now();
      const res = await axios.post(`${AI_SERVICE_URL}/detect-base64`, { image_base64: b64 });
      setLatency(Math.round(performance.now() - t0));

      const { detections: rawDets = [], frame_width, frame_height } = res.data;

      // Apply per-class confidence thresholds
      const dets = rawDets.filter(
        (d) => d.confidence >= (CLASS_MIN_CONFIDENCE[d.label] ?? MIN_CONFIDENCE)
      );

      if (dets.length === 0) {
        clearOverlay();
        return;
      }

      drawBoxes(dets, frame_width, frame_height);

      const now = Date.now();

      dets.forEach((detection) => {
        const label = detection.label;

        // Voice alert
        speakAlert(label);

        // Live feed (same sign won't flood the list)
        if (now - (lastFeedRef.current[label] || 0) >= FEED_COOLDOWN) {
          lastFeedRef.current[label] = now;
          setDetections((prev) => [{ ...detection, ts: now }, ...prev].slice(0, 50));
        }

        // Auto-save (same sign won't be saved every cycle)
        if (autoSave && now - (lastSavedRef.current[label] || 0) >= AUTO_SAVE_COOLDOWN) {
          lastSavedRef.current[label] = now;
          saveDetectionRecord(detection, b64);
        }
      });
    } catch (err) {
      console.error('[AI Detection]', err);
    } finally {
      busyRef.current = false;
    }
  }, [autoSave, drawBoxes, speakAlert, saveDetectionRecord]);

  // ── Detection loop: (re)starts whenever captureAndDetect changes ────────────
  useEffect(() => {
    if (!detecting) return undefined;
    const id = setInterval(captureAndDetect, DETECT_INTERVAL_MS);
    return () => clearInterval(id);
  }, [detecting, captureAndDetect]);

  // ── Sync stream to video element whenever live state changes ────────────────
  useEffect(() => {
    if (isLive && streamRef.current && videoRef.current) {
      if (videoRef.current.srcObject !== streamRef.current) {
        videoRef.current.srcObject = streamRef.current;
      }
      videoRef.current.play().catch((err) => {
        console.warn('Video play failed or interrupted:', err);
      });
    }
  }, [isLive]);

  // ── Start camera ────────────────────────────────────────────────────────────
  const startCamera = async () => {
    setError(null);
    try {
      let stream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: 'environment' },
          audio: false
        });
      } catch {
        // Fallback without facingMode if the environment camera is unsupported
        stream = await navigator.mediaDevices.getUserMedia({
          video: { width: { ideal: 1280 }, height: { ideal: 720 } },
          audio: false
        });
      }
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play().catch((err) => {
          console.warn('Video play error on start:', err);
        });
      }
      setIsLive(true);
    } catch (err) {
      console.error('[Start Camera Error]', err);
      setError('Camera access denied or unavailable. Please check permissions and try again.');
    }
  };

  // ── Stop camera ─────────────────────────────────────────────────────────────
  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) videoRef.current.srcObject = null;

    window.speechSynthesis.cancel();

    lastFeedRef.current = {};
    lastSavedRef.current = {};
    lastAlertRef.current = {};

    clearOverlay();

    setIsLive(false);
    setDetecting(false); // the loop effect clears the interval
    setLatency(0);
  };

  // ── Toggle detection loop ───────────────────────────────────────────────────
  const toggleDetecting = () => setDetecting((prev) => !prev);

  // Cleanup on unmount (refs only, no setState)
  useEffect(() => () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    window.speechSynthesis.cancel();
  }, []);

  return (
    <>
      <div className="ai-camera-grid">
        {/* ── Main video card ──────────────────────────────────── */}
        <div className="ai-video-card">
          <div className="ai-video-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span className={`ai-status-badge ${isLive ? 'live' : 'offline'}`}>
                <span className={`ai-status-dot ${isLive ? 'pulse' : ''}`} />
                {isLive ? 'LIVE' : 'OFFLINE'}
              </span>
              {detecting && (
                <span className="ai-status-badge live" style={{ background: 'rgba(139,92,246,0.15)', color: '#a78bfa', borderColor: 'rgba(139,92,246,0.3)' }}>
                  <span className="ai-status-dot pulse" style={{ color: '#a78bfa' }} />
                  DETECTING
                </span>
              )}
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              {serviceOk === false && (
                <span style={{ fontSize: '0.72rem', color: '#ef4444', padding: '2px 8px', background: 'rgba(239,68,68,0.1)', borderRadius: '6px', border: '1px solid rgba(239,68,68,0.3)' }}>
                  ⚠ AI Service offline
                </span>
              )}
              {serviceOk === true && (
                <span style={{ fontSize: '0.72rem', color: '#10b981', padding: '2px 8px', background: 'rgba(16,185,129,0.1)', borderRadius: '6px', border: '1px solid rgba(16,185,129,0.3)' }}>
                  ✓ AI Service online
                </span>
              )}
              {latency > 0 && (
                <span style={{ fontSize: '0.72rem', fontFamily: 'JetBrains Mono, monospace', color: '#64748b' }}>
                  {latency} ms
                </span>
              )}
            </div>
          </div>

          <div className="ai-video-wrapper" style={{ position: 'relative' }}>
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              style={{
                width: '100%',
                maxHeight: '520px',
                objectFit: 'contain',
                display: isLive ? 'block' : 'none'
              }}
            />
            <canvas
              ref={canvasRef}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                pointerEvents: 'none',
                width: '100%',
                height: '100%',
                display: isLive ? 'block' : 'none'
              }}
            />
            {!isLive && (
              <div className="ai-video-placeholder">
                <svg width="72" height="72" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
                    d="M15 10l4.553-2.069A1 1 0 0121 8.87v6.26a1 1 0 01-1.447.894L15 14M4 8a2 2 0 00-2 2v4a2 2 0 002 2h8a2 2 0 002-2v-4a2 2 0 00-2-2H4z" />
                </svg>
                <p style={{ margin: 0 }}>Camera not started</p>
                <p style={{ margin: 0, fontSize: '0.78rem' }}>Click <strong>Start Camera</strong> below to begin</p>
              </div>
            )}
            {error && (
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.7)', color: '#ef4444', padding: '1rem', textAlign: 'center', fontSize: '0.875rem' }}>
                {error}
              </div>
            )}
          </div>

          {/* Hidden capture canvas */}
          <canvas ref={captureRef} style={{ display: 'none' }} />

          {/* Controls */}
          <div className="ai-controls">
            {!isLive ? (
              <button className="ai-btn ai-btn-primary" onClick={startCamera}>
                <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
                Start Camera
              </button>
            ) : (
              <>
                <button className="ai-btn ai-btn-danger" onClick={stopCamera}>
                  <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
                    <rect x="6" y="6" width="12" height="12" />
                  </svg>
                  Stop Camera
                </button>
                <button
                  className={`ai-btn ${detecting ? 'ai-btn-danger' : 'ai-btn-primary'}`}
                  onClick={toggleDetecting}
                  disabled={serviceOk === false}
                >
                  {detecting ? (
                    <>
                      <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16" /><rect x="14" y="4" width="4" height="16" /></svg>
                      Pause Detection
                    </>
                  ) : (
                    <>
                      <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
                      </svg>
                      Start Detection
                    </>
                  )}
                </button>
              </>
            )}

            {/* Auto-save toggle */}
            {isLive && (
              <button
                className={`ai-btn ${autoSave ? 'ai-btn-success' : 'ai-btn-ghost'}`}
                onClick={() => setAutoSave((prev) => !prev)}
                style={{ marginLeft: 'auto', minWidth: '150px' }}
              >
                {autoSave ? (
                  <>
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    Auto-save ON
                  </>
                ) : (
                  <>
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                    </svg>
                    Auto-save OFF
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* ── Sidebar ──────────────────────────────────────────── */}
        <div className="ai-sidebar">
          {/* Stats */}
          <div className="ai-card">
            <h3>Session Stats</h3>
            <div className="ai-stats-grid">
              <div className="ai-stat-mini">
                <div className="val" style={{ color: '#60a5fa' }}>{detections.length}</div>
                <div className="lbl">Detected</div>
              </div>
              <div className="ai-stat-mini">
                <div className="val" style={{ color: '#10b981' }}>{savedCount}</div>
                <div className="lbl">Saved</div>
              </div>
              <div className="ai-stat-mini">
                <div className="val" style={{ color: '#f59e0b' }}>{latency || '—'}</div>
                <div className="lbl">AI Latency (ms)</div>
              </div>
              <div className="ai-stat-mini">
                <div className="val" style={{ color: '#a78bfa' }}>
                  {new Set(detections.map((d) => d.label)).size}
                </div>
                <div className="lbl">Unique signs</div>
              </div>
            </div>
          </div>

          {/* Live feed */}
          <div className="ai-card">
            <h3>Live Detection Feed</h3>
            <div className="ai-detection-feed">
              {detections.length === 0 && (
                <div style={{ color: '#475569', fontSize: '0.8rem', textAlign: 'center', padding: '1.5rem 0' }}>
                  No detections yet.<br />Start the camera and detection.
                </div>
              )}
              {detections.map((d) => (
                <div key={`${d.label}-${d.ts}`} className="ai-detection-item">
                  <span className="ai-sign-icon">{signIcons[d.label] || '⚠️'}</span>
                  <span className="ai-detection-label">{prettyLabel(d.label)}</span>
                  <span className={`ai-conf-badge ${confClass(d.confidence)}`}>
                    {(d.confidence * 100).toFixed(0)}%
                  </span>
                  <span className="ai-detection-time">{fmtTime(d.ts)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* How to use */}
          <div className="ai-card">
            <h3>How to Use</h3>
            <ol style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.78rem', color: '#64748b', lineHeight: 1.8 }}>
              <li>Click <strong style={{ color: '#94a3b8' }}>Start Camera</strong></li>
              <li>Allow camera access in browser</li>
              <li>Click <strong style={{ color: '#94a3b8' }}>Start Detection</strong></li>
              <li>Point camera at road signs</li>
              <li>Voice alerts will sound</li>
              <li>Enable <strong style={{ color: '#94a3b8' }}>Auto-save</strong> to store detections</li>
              <li>View history in the <strong style={{ color: '#94a3b8' }}>History</strong> tab</li>
            </ol>
          </div>
        </div>
      </div>

      {/* Toast */}
      {toast && (
        <div className="ai-toast">
          <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {toast}
        </div>
      )}
    </>
  );
};

export default LiveCamera;
