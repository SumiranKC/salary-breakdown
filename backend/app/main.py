from fastapi import FastAPI
from pydantic import BaseModel
from datetime import datetime, timedelta
from typing import List
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI()
app.add_middleware(
  CORSMiddleware,
  allow_origins=["*"],
  allow_credentials=True,
  allow_methods=["*"],
  allow_headers=["*"],
)


DAYS = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]


class DayTime(BaseModel):
  day: str
  start: str = ""
  end: str = ""
  skip: bool = False


class CalcPayload(BaseModel):
  times: List[DayTime]
  hourly_rate: float
  overtime_multiplier: float
  tax_rate: float

def parse_time_str(t: str):
  if not t:
    return None
  return datetime.strptime(t, "%H:%M")




def calculate_daily_hours(start: datetime, end: datetime):
  normal_start = start.replace(hour=8, minute=0)
  normal_end = start.replace(hour=16, minute=0)
  total_hours = (end - start).total_seconds() / 3600
  normal_hours = (min(end, normal_end) - max(start, normal_start)).total_seconds() / 3600
  if normal_hours < 0:
    normal_hours = 0
  overtime_hours = total_hours - normal_hours
  return max(normal_hours, 0), max(overtime_hours, 0)

@app.post('/calculate')
async def calculate(payload: CalcPayload):
  weekly_normal = 0.0
  weekly_overtime = 0.0


  for entry in payload.times:
    if entry.skip or not entry.start or not entry.end:
      continue
    start = parse_time_str(entry.start)
    end = parse_time_str(entry.end)
    if end < start:
      end += timedelta(days=1)
    normal, overtime = calculate_daily_hours(start, end)
    weekly_normal += normal
    weekly_overtime += overtime


  normal_pay = weekly_normal * payload.hourly_rate
  overtime_pay = weekly_overtime * payload.hourly_rate * payload.overtime_multiplier
  gross_pay = normal_pay + overtime_pay
  tax_amount = gross_pay * payload.tax_rate
  net_pay = gross_pay - tax_amount


  return {
    'weekly_normal': weekly_normal,
    'weekly_overtime': weekly_overtime,
    'normal_pay': normal_pay,
    'overtime_pay': overtime_pay,
    'gross_pay': gross_pay,
    'tax_amount': tax_amount,
    'net_pay': net_pay
  }