# Drive Safe – AI-Powered Driving School Platform

Drive Safe is a web-based driving education and driving-school management platform with an integrated AI road-sign detection assistant. It brings together learner-facing driving resources, training and booking workflows, administration tools, online payments, and a computer-vision service for detecting common road signs.

## Overview

The project is organised as three services:

| Service | Stack | Purpose |
|---|---|---|
| `client/` | React 18, Vite, React Router, Redux Toolkit, Material UI, Tailwind CSS | Public website, learner experience, dashboards and AI assistant interface |
| `server/` | Node.js, Express, MongoDB, Mongoose | Authentication, users, trainers, training programmes, bookings, cart, contact messages, payments and detection records |
| `ai-service/` | Python, FastAPI, Ultralytics YOLO, OpenCV, Pillow | Road-sign inference from uploaded images or base64 camera frames |

## Features

### Driving education and public website
- Driving-school landing page and information sections.
- Driving rules, driving information, licence guidance, expressway information and highway-offence resources.
- Services, contact form and training-package browsing.

### Accounts and administration
- User registration and login with password hashing using `bcryptjs`.
- JWT-based authentication and role-aware frontend routes.
- Admin area with dashboard, user, trainee, trainer and training-management screens.
- User, role, status, trainer and training data managed through the Express API.

### Training, bookings and payments
- Trainer and training-programme listings.
- Booking creation and booking management endpoints.
- Training-package cart.
- Stripe Checkout session creation and payment success/cancel pages.

### AI road-sign assistant
- Live-camera interface that captures frames from the browser camera and sends them to the AI service.
- YOLO-based object detection with bounding boxes, labels and confidence scores.
- Annotated image response from the inference API.
- Browser voice alerts for detected sign categories.
- Optional automatic saving of detections, plus a detection-history interface.
- Detection records can include user, sign label, confidence, bounding box, snapshot, location, session ID and timestamp.

The AI service defines these seven detection labels:

| Class | Display label |
|---|---|
| `busstop` | Bus Stop |
| `crosswalk` | Crosswalk |
| `noparking` | No Parking |
| `roadsign` | Road Sign |
| `speedlimit` | Speed Limit |
| `trafficlight` | Traffic Light |
| `stop` | Stop |

The inference service uses the weights file at `ai-service/models/best.pt`. The API metadata identifies the detector as YOLO11n. Class-specific confidence filtering is applied after inference.

## Technology

**Frontend:** React, Vite, React Router, Axios, Redux Toolkit, Material UI, React Bootstrap, Tailwind CSS, DaisyUI, Framer Motion, AOS, React Hot Toast, Formik and Yup.

**Backend:** Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs, Multer, Stripe, CORS and dotenv.

**AI:** Python, FastAPI, Uvicorn, Ultralytics, YOLO, OpenCV, NumPy, Pillow and python-multipart.

## Project structure

```text
.
├── client/                 # React + Vite frontend
│   └── src/
│       ├── components/     # Public pages and reusable UI
│       ├── context/        # Authentication/user context
│       ├── hooks/          # Frontend hooks
│       └── modules/        # Admin modules and AI assistant
├── server/                 # Express + MongoDB backend
│   └── src/
│       ├── config/         # Database and superuser configuration
│       ├── controller/     # Request handlers
│       ├── middleware/     # Authentication and permission middleware
│       ├── model/          # Mongoose models
│       ├── repository/     # Data access layer
│       ├── routes/         # REST API routes
│       ├── service/        # Business logic
│       └── utils/          # Shared utilities
└── ai-service/             # FastAPI road-sign detection service
    ├── main.py
    ├── models/
    │   └── best.pt
    └── requirements.txt
```

## Prerequisites

- Node.js and npm
- Python 3.10 or later (the included bytecode files indicate Python 3.12/3.13 have been used; install a version supported by your installed PyTorch/Ultralytics dependencies)
- MongoDB database (local MongoDB or MongoDB Atlas)
- Stripe account and API keys for payment checkout
- A webcam and browser camera permission for live detection

## Getting started

Clone the repository and open three separate terminals from the project root.

```bash
git clone <your-repository-url>
cd <repository-folder>
```

### 1. Configure the backend

```bash
cd server
npm install
```

Create `server/.env`:

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/drive-safe
JWT_SECRET_KEY=replace_with_a_long_random_secret
JWT_TOKEN_PREFIX=Bearer
# Add the Stripe secret key variable expected by the payment controller.
```

Use your own MongoDB connection string and strong JWT secret. The application also runs a superuser initialisation function when the server starts; review `server/src/config/superuser.config.js` and configure its expected values securely before using it.

Start the backend:

```bash
npm start
```

The supplied server entry point reads `PORT` from the environment. With the example configuration above, the API runs at `http://localhost:3000`.

### 2. Configure the frontend

In a new terminal:

```bash
cd client
npm install
```

Create or update `client/.env` with the frontend API configuration used by your deployment. The current source contains several hard-coded local service URLs (`http://localhost:3000` and `http://localhost:8000`), so configure those URLs in the relevant frontend files or refactor them to use environment variables before deploying.

Start the Vite development server:

```bash
npm run dev
```

Vite normally serves the app at `http://localhost:5173`.

Create a production build with:

```bash
npm run build
```

### 3. Configure and run the AI service

In a third terminal:

```bash
cd ai-service
python -m venv .venv
```

Activate the virtual environment.

**Windows PowerShell**

```powershell
.\.venv\Scripts\Activate.ps1
```

**macOS / Linux**

```bash
source .venv/bin/activate
```

Install dependencies and start FastAPI:

```bash
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

The AI service is available at `http://localhost:8000`. Interactive API documentation is available at `http://localhost:8000/docs`.

## API reference

### Express backend

The Express application mounts these route groups under `/api`:

| Base path | Purpose |
|---|---|
| `/api/auth` | Signup, login and logout |
| `/api/users` | User management |
| `/api/roles` | Role data |
| `/api/userstatuses` | User-status data |
| `/api/trainers` | Trainer management |
| `/api/trainings` | Training-programme management |
| `/api/bookings` | Booking management |
| `/api/cart` | Shopping-cart operations |
| `/api/payments` | Payment records and Stripe Checkout sessions |
| `/api/contactus` | Contact messages |
| `/api/genders` | Gender lookup data |
| `/api/detections` | Detection records, history and statistics |

The exact request bodies and response formats are defined in `server/src/routes/` and `server/src/controller/`.

### FastAPI AI service

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/health` | Service status, model label, classes and confidence thresholds |
| `POST` | `/detect` | Accepts an uploaded image as multipart form data and returns detections plus an annotated image encoded as base64 |
| `POST` | `/detect-base64` | Accepts JSON containing `image_base64` and returns the same detection result structure |

Example request for `/detect-base64`:

```json
{
  "image_base64": "<base64-encoded-image-or-data-url>"
}
```

Successful detection responses include `success`, `detections`, `count`, `frame_width`, `frame_height` and `annotated_image`. Each detection includes `classId`, `label`, `confidence` and a `bbox` object containing `x`, `y`, `width` and `height`.

## Important configuration and deployment notes

- **Do not commit secrets.** Keep MongoDB credentials, JWT secrets, Stripe keys and all environment files out of Git. Rotate any credentials that may already have been committed or shared.
- The supplied archive contains `.env` files. Remove them from repository history if they contain real credentials, add them to `.gitignore`, and provide safe `.env.example` files instead.
- Update the hard-coded frontend backend and AI-service URLs for the production environment. `localhost` in a deployed browser points to the visitor's own computer, not your hosted server.
- Update the FastAPI CORS allowlist in `ai-service/main.py` to include the actual frontend origin used in deployment.
- Configure Stripe publishable and secret keys using the variable names expected by the frontend and payment controller. The cart source currently contains a placeholder Stripe publishable key, so checkout will not work until it is configured.
- Ensure the AI weights file exists at `ai-service/models/best.pt` and that the runtime can load it.
- The Express routes currently expose several management operations without the authentication and permission middleware shown in commented-out alternatives. Review and secure these routes before production deployment.
- Use HTTPS for deployed frontend and API services, and configure CORS to allow only trusted origins.
- Browser live-camera access generally requires a secure context (HTTPS) outside localhost.

## Development scripts

**Frontend (`client/`)**

```bash
npm run dev       # Start Vite development server
npm run build     # Build production assets
npm run preview   # Preview the production build
npm run lint      # Run ESLint
```

**Backend (`server/`)**

```bash
npm start         # Start Express using nodemon
```

**AI service (`ai-service/`)**

```bash
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

## Future improvements

- Move all frontend service URLs and Stripe configuration into environment variables.
- Apply authentication and role/permission checks consistently to protected backend routes.
- Add automated tests for API endpoints, authentication, booking workflows and AI response handling.
- Add request validation, upload-size limits and clearer production error handling.
- Document Stripe webhook handling and deployment-specific environment variables.

## License

No license file was present in the supplied project archive. Add a `LICENSE` file before distributing the project under an open-source license.
