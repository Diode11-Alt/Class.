from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="HackLab Challenge Engine")

class HealthResponse(BaseModel):
    status: str
    service: str

@app.get("/health", response_model=HealthResponse)
def health_check():
    return HealthResponse(status="ok", service="hacklab-engine")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
