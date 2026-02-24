# 🔮 Customer Churn & Lifetime Value Prediction

A full-stack Machine Learning application that predicts **customer churn probability** and **lifetime value (LTV)** in real time. Built with a FastAPI backend and a React + TailwindCSS frontend.

---

## 📌 Features

- **Churn Prediction** — Estimates the probability that a customer will churn using an XGBoost classifier.
- **LTV Prediction** — Predicts expected purchase amount and lifetime value using a two-stage model (classifier + regressor).
- **Customer Segmentation** — Automatically segments customers into four strategic quadrants:
  - 🟥 High Value – High Risk
  - 🟩 High Value – Low Risk
  - 🟨 Low Value – High Risk
  - ⬜ Low Value – Low Risk
- **Interactive Dashboard** — Clean React UI for inputting features and viewing predictions.

---

## 🗂 Project Structure

```
├── backend/                  # FastAPI backend
│   ├── main.py               # API entry point
│   ├── schema.py             # Pydantic request/response models
│   ├── utils.py              # Model loading & prediction logic
│   ├── save_features.py      # Feature column extraction utility
│   ├── get_features.py       # Feature schema helpers
│   ├── features.json         # Saved feature column names
│   ├── requirements.txt      # Python dependencies
│   └── models/               # Trained .pkl model files (not tracked in Git)
│
├── frontend/                 # React + Vite + TailwindCSS frontend
│   ├── src/
│   │   ├── App.jsx           # Root component & routing
│   │   ├── api.js            # Axios API client
│   │   └── components/       # UI components (PredictionForm, etc.)
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
│
├── models/                   # Root-level model store (not tracked in Git)
├── Churn_dataset/            # Raw churn dataset (not tracked in Git)
├── Online_retail_datatset/   # Raw retail dataset (not tracked in Git)
└── README.md
```

---

## ⚙️ Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | React 18, Vite, TailwindCSS       |
| Backend   | FastAPI, Uvicorn, Pydantic        |
| ML Models | XGBoost, Scikit-learn, Joblib     |
| Data      | Pandas, NumPy                     |

---

## 🚀 Getting Started

### Prerequisites

- Python 3.9+
- Node.js 18+
- `pip` and `npm` (or `pnpm`)

---

### 🔧 Backend Setup

```bash
# Navigate to the backend directory
cd backend

# Create and activate a virtual environment
python -m venv .venv
.venv\Scripts\activate       # Windows
# source .venv/bin/activate  # macOS / Linux

# Install dependencies
pip install -r requirements.txt

# Start the FastAPI server
python main.py
# Server runs at: http://localhost:8000
```

> **Note:** Ensure the trained model `.pkl` files are placed inside `backend/models/` before starting the server. These are not tracked in Git due to their size.

---

### 🎨 Frontend Setup

```bash
# Navigate to the frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
# App runs at: http://localhost:5173
```

---

## 📡 API Reference

| Method | Endpoint   | Description                          |
|--------|------------|--------------------------------------|
| GET    | `/`        | Health check — confirms API is live  |
| POST   | `/predict` | Returns churn & LTV predictions      |

### POST `/predict` — Request Body

```json
{
  "churn_input": {
    "feature_1": value,
    "feature_2": value
  },
  "ltv_input": {
    "feature_1": value,
    "feature_2": value
  }
}
```

### POST `/predict` — Response

```json
{
  "churn_probability": 0.73,
  "purchase_probability": 0.61,
  "expected_purchase_amount": 842.5,
  "predicted_ltv": 514.0,
  "segment": "High Value - High Risk"
}
```

---

## 🤖 Models

| Model File                    | Purpose                              |
|-------------------------------|--------------------------------------|
| `churn_xgboost_final.pkl`     | Churn probability classifier         |
| `churn_feature_columns.pkl`   | Feature columns for churn model      |
| `ltv_purchase_classifier.pkl` | Predicts likelihood of next purchase |
| `ltv_amount_regressor.pkl`    | Predicts log-transformed order value |
| `ltv_feature_columns.pkl`     | Feature columns for LTV models       |

> Model files are excluded from version control. Use Git LFS or a model registry (e.g., MLflow, DVC) to manage them.

---

## 📄 License

This project is for educational and portfolio purposes.
