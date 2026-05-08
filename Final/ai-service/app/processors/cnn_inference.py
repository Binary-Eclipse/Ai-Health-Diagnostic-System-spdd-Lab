import torch
import torchvision.models as models
import torchvision.transforms as transforms
from PIL import Image
import io

# ---------------------------------------------------------------------------
# MOCK CNN INFERENCE — Pre-trained ResNet-50 (ImageNet weights as proxy)
#
# CURRENT STATE:
#   Uses a real ResNet-50 model with ImageNet pretrained weights to extract
#   feature probabilities. The top predicted class is mapped to a clinically
#   relevant chest X-ray finding using a heuristic label map.
#   This is NOT a medically validated model.
#
# PRODUCTION UPGRADE:
#   Replace model loading below with a fine-tuned chest X-ray model, e.g.:
#     - CheXNet (DenseNet-121 fine-tuned on ChestX-ray14 dataset from NIH)
#     - Or a custom ResNet-50 trained on Bangladeshi radiology data
#   Steps:
#     1. Obtain model weights (.pth file) and place in app/models/
#     2. Replace `models.resnet50(weights=...)` with your custom model class
#     3. Load weights: model.load_state_dict(torch.load("app/models/xray_model.pth"))
#     4. Update LABEL_MAP to match your model's output classes
# ---------------------------------------------------------------------------

# Load pretrained ResNet-50 (uses ImageNet weights as proxy for feature extraction)
try:
    model = models.resnet50(weights=models.ResNet50_Weights.IMAGENET1K_V1)
    model.eval()
    MODEL_LOADED = True
except Exception as e:
    print(f"[CNN] Warning: Could not load ResNet-50 model: {e}")
    MODEL_LOADED = False

# Image preprocessing pipeline (standard ImageNet normalization)
TRANSFORM = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225]),
])

# Heuristic mapping from top ImageNet class index ranges to X-ray findings
# NOTE: This is a proxy mapping for demonstration only — not medically validated.
# Real model would output proper chest pathology classes.
def map_index_to_xray_finding(top_index, confidence):
    """
    Maps ImageNet class index to a mock chest X-ray finding.
    In production, replace with actual model output classes.
    """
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
    Runs CNN inference on a chest X-ray image.
    Returns prediction label, confidence score, and list of anomalies.
    """
    try:
        # Decode and preprocess image
        image = Image.open(io.BytesIO(image_bytes)).convert('RGB')
        img_tensor = TRANSFORM(image).unsqueeze(0)  # Add batch dimension

        if not MODEL_LOADED:
            raise RuntimeError("ResNet-50 model failed to load at startup.")

        # Run inference (no gradient computation needed)
        with torch.no_grad():
            output = model(img_tensor)
            probabilities = torch.nn.functional.softmax(output[0], dim=0)
            confidence = probabilities.max().item()
            top_index = probabilities.argmax().item()

        prediction, anomalies, conf = map_index_to_xray_finding(top_index, confidence)

        return {
            "prediction": prediction,
            "confidence": conf,
            "anomalies": anomalies,
            "model": "ResNet-50 (ImageNet proxy — not medically validated)",
            "disclaimer": "This result is for demonstration only. Clinical radiology review required."
        }

    except Exception as e:
        print(f"[CNN] Inference error: {e}")
        return {
            "prediction": "Error",
            "confidence": 0.0,
            "anomalies": [str(e)],
            "model": "ResNet-50",
            "disclaimer": "Inference failed. Please retry or consult a radiologist."
        }
