import os
import urllib.request

def download_file(url, dest):
    if not os.path.exists(dest):
        print(f"Downloading {url} to {dest}...")
        urllib.request.urlretrieve(url, dest)
        print("Download complete.")
    else:
        print(f"File {dest} already exists.")

if __name__ == "__main__":
    ml_models_dir = os.path.join(os.path.dirname(__file__), "..", "ml_models")
    os.makedirs(ml_models_dir, exist_ok=True)
    
    # Haarcascade for OpenCV
    haarcascade_url = "https://raw.githubusercontent.com/opencv/opencv/master/data/haarcascades/haarcascade_frontalface_default.xml"
    download_file(haarcascade_url, os.path.join(ml_models_dir, "haarcascade_frontalface_default.xml"))

    # Lightweight FER2013 ONNX (Emotion FERPlus 8)
    # This model outputs 8 emotions: neutral, happiness, surprise, sadness, anger, disgust, fear, contempt
    fer_onnx_url = "https://github.com/onnx/models/raw/main/validated/vision/body_analysis/emotion_ferplus/model/emotion-ferplus-8.onnx"
    download_file(fer_onnx_url, os.path.join(ml_models_dir, "emotion-ferplus-8.onnx"))
    
    print("All models downloaded successfully.")
