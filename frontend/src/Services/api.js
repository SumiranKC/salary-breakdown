import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000'

export function calculate(payload) {
  return axios.post(`${API_BASE}/calculate`, payload).then((r) => r.data)
}