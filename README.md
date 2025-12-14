# Salary & Weekly Pay Calculator


React (Vite) frontend + FastAPI backend.


## Local development


### Prerequisites
- Node.js (16+)
- Python 3.10+
- pip

### Frontend


```bash
cd frontend
npm install
npm run dev
```


### Backend


```bash
cd backend
python -m venv .venv
source .venv/bin/activate # or .venv\Scripts\activate on Windows
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```


Frontend expects backend at http://localhost:8000 by default. You can change the URL in `frontend/src/services/api.js`.


## Deployment
- Push repository to GitHub.
- Host frontend on GitHub Pages, Vercel, or Netlify (build the `frontend` folder).
- Host backend on Render, Fly.io, Railway, or any container platform. A sample Dockerfile is provided.
```
```


---