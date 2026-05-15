import hashlib
import random

# ---------------------------------------------------------------------------
# LIGHTWEIGHT MOCK CNN INFERENCE
#
# CURRENT STATE:
#   This replaces the heavy PyTorch ResNet-50 dependency.
#   It uses a simple hash of the image file to generate deterministic but 
#   pseudo-random mock diagnosis results.
#   This is NOT a medically validated model.
# ---------------------------------------------------------------------------

def map_index_to_xray_finding(top_index, confidence):
    if confidence > 0.85:
        return "Normal", [], confidence
    elif top_index % 5 == 0:
        return "Anomalous", ["Consolidation (Possible Pneumonia)"], round(confidence, 3)
    elif top_index % 5 == 1:
        return "Anomalous", ["Pleural Effusion"], round(confidence, 3)
    elif top_index % 5 == 2:
        return "Anomalous", ["Cardiomegaly"], round(confidence, 3)
    elif top_index % 5 == 3:
        return "Anomalous", ["Nodule Detected — Possible TB or Malignancy"], round(confidence, 3)
    else:
        return "Normal", [], round(confidence, 3)

def detect_anomalies(image_bytes: bytes) -> dict:
    """
    Mock inference using file hash to simulate deterministic CNN output.
    """
    try:
        if not image_bytes:
             raise ValueError("Empty image")

        # Create a deterministic pseudo-random result based on image content
        file_hash = hashlib.md5(image_bytes).hexdigest()
        # Use first few characters of hash to seed random
        random.seed(file_hash)
        
        confidence = random.uniform(0.65, 0.99)
        top_index = random.randint(0, 100)
        
        # Reset seed
        random.seed()

        prediction, anomalies, conf = map_index_to_xray_finding(top_index, confidence)

        return {
            "prediction": prediction,
            "confidence": conf,
            "anomalies": anomalies,
            "model": "Mock-Hash-Model (No PyTorch)",
            "disclaimer": "This result is for demonstration only. Clinical radiology review required."
        }

    except Exception as e:
        print(f"[CNN] Inference error: {e}")
        return {
            "prediction": "Error",
            "confidence": 0.0,
            "anomalies": [str(e)],
            "model": "Mock Error",
            "disclaimer": "Inference failed."
        }
