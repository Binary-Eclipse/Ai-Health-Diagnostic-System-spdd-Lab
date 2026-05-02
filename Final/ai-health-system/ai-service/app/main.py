from fastapi import FastAPI, UploadFile, File
from app.processors.cnn_inference import detect_anomalies
import uvicorn

app = FastAPI(title="AI Health Diagnostic - CNN Service")

@app.get("/")
def read_root():
    return {"status": "AI Service Running"}

@app.post("/diagnose-xray")
async def diagnose_xray(file: UploadFile = File(...)):
    # Read file content
    contents = await file.read()
    
    # Process image with CNN
    result = detect_anomalies(contents)
    
    return {
        "filename": file.filename,
        "prediction": result["prediction"],
        "confidence": result["confidence"],
        "anomalies": result["anomalies"]
    }

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
