# House Price Prediction System (HousePredict AI)

> **Modern, interactive, and full-stack machine learning web platform demonstrating Multiple Linear Regression (MLR), Feature Selection, Model Training, Model Evaluation, and Real-Time Price Estimation with a dedicated Node.js Express REST API backend.**

---

## 🏗️ Full-Stack System Architecture

```text
┌────────────────────────────────────────────────────────┐
│               Frontend (React 19 + Vite 8)             │
│        http://localhost:5173 (Port 5173)               │
│                                                        │
│  - Dashboard & Visual Analytics (Recharts)             │
│  - 500 Record Dataset Explorer with Windowed Pager    │
│  - Correlation Heatmap & Feature Selection Matrix      │
│  - OLS Multiple Linear Regression Workflow Visualizer  │
│  - Real-Time Price Predictor with Waterfall Influence  │
│  - Transparent Status Badge: "API: Express Online"     │
└───────────────────────────┬────────────────────────────┘
                            │ /api/* (Vite Proxy & CORS)
┌───────────────────────────▼────────────────────────────┐
│          Backend Server (Node.js + Express 5)          │
│        http://localhost:5000 (Port 5000)               │
│                                                        │
│  - OLS Matrix Solver: β = (XᵀX)⁻¹ Xᵀ Y                 │
│  - Statistical Engine: R², Adjusted R², MAE, MSE, RMSE │
│  - JSON Database Repositories (500 Housing Records)    │
│  - Persistent History Storage (server/data/)           │
└────────────────────────────────────────────────────────┘
```

---

## 📡 Backend REST API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Backend heartbeat check, uptime, dataset count, and engine status |
| `GET` | `/api/dataset` | Search, filter (1-5 BHK), sort, and paginate 500 housing records with summary statistics |
| `GET` | `/api/features` | Returns all 8 independent variables with correlation coefficients and importance |
| `POST` | `/api/features/select` | Sets active feature subsets and triggers server-side model retraining |
| `POST` | `/api/model/train` | Executes the Ordinary Least Squares solver on the 80% training partition |
| `GET` | `/api/model/evaluation` | Returns test partition performance metrics, 45° scatter data, and residual distribution |
| `POST` | `/api/predict` | Computes property valuation $\hat{Y} = \beta_0 + \sum \beta_i X_i$, confidence intervals, and waterfall breakdown |
| `GET` | `/api/predictions` | Fetches persistent prediction history records from server storage |
| `DELETE` | `/api/predictions/:id` | Deletes a specific prediction entry |
| `DELETE` | `/api/predictions` | Clears all stored predictions |

---

## 🚀 Running the Full-Stack Application

### Option A: Run Both Frontend and Backend Simultaneously (Recommended)
```powershell
npm run dev:all
```

### Option B: Run Servers Independently in Separate Terminals
```powershell
# Terminal 1: Start Express Backend Server (Port 5000)
npm run server

# Terminal 2: Start Vite React Frontend (Port 5173)
npm run dev
```

---

## 🌐 Active Local Addresses

- **Frontend Web UI**: [http://localhost:5173/](http://localhost:5173/)
- **Backend Health Check**: [http://localhost:5000/api/health](http://localhost:5000/api/health)
- **Backend Dataset API**: [http://localhost:5000/api/dataset](http://localhost:5000/api/dataset)
