import io
import base64

import cv2
import numpy as np
from PIL import Image

from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from ultralytics import YOLO


# =========================================================
# FastAPI
# =========================================================

app = FastAPI(
    title="Sri Lanka Road Sign Detection API",
    description="YOLO11n based road sign detection service",
    version="1.1.0"
)


# =========================================================
# CORS
# =========================================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174",
        "http://localhost:3000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# =========================================================
# Model
# =========================================================

MODEL_PATH = "models/best.pt"

model = YOLO(MODEL_PATH)


# =========================================================
# Classes
# =========================================================

CLASS_NAMES = {
    0: "busstop",
    1: "crosswalk",
    2: "noparking",
    3: "roadsign",
    4: "speedlimit",
    5: "trafficlight",
    6: "stop"
}


# =========================================================
# Detection Settings
# =========================================================

# General minimum confidence.
# Anything below this will be ignored.
GLOBAL_CONFIDENCE_THRESHOLD = 0.40

# Class-specific thresholds.
# Traffic lights have a higher threshold because
# they are currently producing too many false positives.
CLASS_CONFIDENCE_THRESHOLDS = {
    "busstop": 0.10,
    "crosswalk": 0.30,
    "noparking": 0.30,
    "roadsign": 0.40,
    "speedlimit": 0.30,
    "trafficlight": 0.99,
    "stop": 0.30
}

IMAGE_SIZE = 640


# =========================================================
# Get confidence threshold for each class
# =========================================================

def get_class_threshold(class_name: str) -> float:
    return CLASS_CONFIDENCE_THRESHOLDS.get(
        class_name,
        GLOBAL_CONFIDENCE_THRESHOLD
    )


# =========================================================
# Detection
# =========================================================

def detect_image(image: Image.Image):

    # Original image dimensions
    img_width, img_height = image.size

    # YOLO prediction
    #
    # We use 0.40 here as the initial global filter.
    # Class-specific filtering happens below.
    results = model.predict(
        source=image,
        imgsz=IMAGE_SIZE,
        conf=GLOBAL_CONFIDENCE_THRESHOLD,
        verbose=False
    )

    result = results[0]

    detections = []

    if result.boxes is not None:

        for box in result.boxes:

            cls_id = int(box.cls[0])
            confidence = float(box.conf[0])

            class_name = CLASS_NAMES.get(
                cls_id,
                str(cls_id)
            )

            # -------------------------------------------------
            # Class-specific confidence filtering
            # -------------------------------------------------

            required_confidence = get_class_threshold(
                class_name
            )

            if confidence < required_confidence:
                continue

            # -------------------------------------------------
            # Bounding box
            # -------------------------------------------------

            x1, y1, x2, y2 = map(
                int,
                box.xyxy[0].tolist()
            )

            detections.append({
                "classId": cls_id,

                "label": class_name,

                "confidence": round(
                    confidence,
                    4
                ),

                # Frontend-compatible bbox
                "bbox": {
                    "x": x1,
                    "y": y1,
                    "width": x2 - x1,
                    "height": y2 - y1
                }
            })

    # =====================================================
    # Create annotated image
    # =====================================================

    # IMPORTANT:
    # result.plot() can contain detections that were
    # rejected by our class-specific threshold.
    #
    # Therefore we create our own annotation using only
    # the accepted detections.

    annotated = cv2.cvtColor(
        np.array(image),
        cv2.COLOR_RGB2BGR
    )

    for detection in detections:

        x = detection["bbox"]["x"]
        y = detection["bbox"]["y"]
        width = detection["bbox"]["width"]
        height = detection["bbox"]["height"]

        x2 = x + width
        y2 = y + height

        label = (
            f"{detection['label']} "
            f"{detection['confidence'] * 100:.0f}%"
        )

        # Box
        cv2.rectangle(
            annotated,
            (x, y),
            (x2, y2),
            (0, 255, 0),
            2
        )

        # Label background
        (text_width, text_height), baseline = cv2.getTextSize(
            label,
            cv2.FONT_HERSHEY_SIMPLEX,
            0.6,
            2
        )

        label_y = max(
            y,
            text_height + baseline + 4
        )

        cv2.rectangle(
            annotated,
            (
                x,
                label_y - text_height - baseline - 4
            ),
            (
                x + text_width + 8,
                label_y
            ),
            (0, 255, 0),
            -1
        )

        # Label text
        cv2.putText(
            annotated,
            label,
            (
                x + 4,
                label_y - baseline - 2
            ),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.6,
            (0, 0, 0),
            2,
            cv2.LINE_AA
        )

    # =====================================================
    # Encode annotated image
    # =====================================================

    success, encoded_image = cv2.imencode(
        ".jpg",
        annotated
    )

    if not success:
        raise RuntimeError(
            "Failed to encode annotated image"
        )

    image_base64 = base64.b64encode(
        encoded_image.tobytes()
    ).decode("utf-8")

    return (
        detections,
        image_base64,
        img_width,
        img_height
    )


# =========================================================
# Health
# =========================================================

@app.get("/health")
def health():

    return {
        "status": "ok",
        "model": "YOLO11n",
        "classes": CLASS_NAMES,
        "global_confidence_threshold": GLOBAL_CONFIDENCE_THRESHOLD,
        "class_confidence_thresholds": CLASS_CONFIDENCE_THRESHOLDS
    }


# =========================================================
# Image Detection
# =========================================================

@app.post("/detect")
async def detect(file: UploadFile = File(...)):

    try:

        contents = await file.read()

        image = Image.open(
            io.BytesIO(contents)
        ).convert("RGB")

        (
            detections,
            annotated_image,
            frame_width,
            frame_height
        ) = detect_image(image)

        return {
            "success": True,
            "detections": detections,
            "count": len(detections),
            "frame_width": frame_width,
            "frame_height": frame_height,
            "annotated_image": annotated_image
        }

    except Exception as e:

        return JSONResponse(
            status_code=500,
            content={
                "success": False,
                "error": str(e)
            }
        )


# =========================================================
# Base64 Detection
# =========================================================

@app.post("/detect-base64")
async def detect_base64(data: dict):

    try:

        image_base64 = data.get(
            "image_base64"
        )

        if not image_base64:

            return JSONResponse(
                status_code=400,
                content={
                    "success": False,
                    "error": "image_base64 is required"
                }
            )

        # Remove data URL prefix
        if "," in image_base64:

            image_base64 = image_base64.split(
                ",",
                1
            )[1]

        image_bytes = base64.b64decode(
            image_base64
        )

        image = Image.open(
            io.BytesIO(image_bytes)
        ).convert("RGB")

        (
            detections,
            annotated_image,
            frame_width,
            frame_height
        ) = detect_image(image)

        return {
            "success": True,
            "detections": detections,
            "count": len(detections),
            "frame_width": frame_width,
            "frame_height": frame_height,
            "annotated_image": annotated_image
        }

    except Exception as e:

        return JSONResponse(
            status_code=500,
            content={
                "success": False,
                "error": str(e)
            }
        )


# =========================================================
# Run
# =========================================================

if __name__ == "__main__":

    import uvicorn

    uvicorn.run(
        app,
        host="0.0.0.0",
        port=8000
    )