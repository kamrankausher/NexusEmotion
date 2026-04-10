import os
import cv2
import numpy as np
import base64
import onnxruntime as ort

class FaceModel:
    def __init__(self):
        ml_models_dir = os.path.join(os.path.dirname(__file__), "..", "..", "ml_models")
        cascade_path = os.path.join(ml_models_dir, "haarcascade_frontalface_default.xml")
        onnx_path = os.path.join(ml_models_dir, "emotion-ferplus-8.onnx")
        
        self.emotion_labels = ['neutral', 'happy', 'surprise', 'sad', 'angry', 'disgust', 'fear', 'contempt']
        
        try:
            self.face_cascade = cv2.CascadeClassifier(cascade_path)
            self.ort_session = ort.InferenceSession(onnx_path)
            self.input_name = self.ort_session.get_inputs()[0].name
            self.is_loaded = True
        except Exception as e:
            print(f"Failed to load Face Model: {e}")
            self.is_loaded = False

    def predict_base64(self, b64_string: str):
        if not self.is_loaded:
            return "neutral", 0.0
            
        try:
            if "," in b64_string:
                b64_string = b64_string.split(",")[1]
            img_data = base64.b64decode(b64_string)
            np_arr = np.frombuffer(img_data, np.uint8)
            img = cv2.imdecode(np_arr, cv2.IMREAD_COLOR)
            
            if img is None:
                return "neutral", 0.0

            gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
            faces = self.face_cascade.detectMultiScale(gray, scaleFactor=1.1, minNeighbors=3, minSize=(30, 30))
            
            if len(faces) == 0:
                # Debug logging to see if it's missing faces
                return "neutral", 0.0
                
            # Take the largest face
            faces = sorted(faces, key=lambda x: x[2]*x[3], reverse=True)
            (x, y, w, h) = faces[0]
            
            face_roi = gray[y:y+h, x:x+w]
            face_roi = cv2.resize(face_roi, (64, 64))
            
            # Preprocess for Emotion-FERPlus-8 ONNX
            # Model expects 1x1x64x64 float32
            img_data = np.array(face_roi, dtype=np.float32)
            img_data = np.expand_dims(img_data, axis=0) # Add channel info safely
            img_data = np.expand_dims(img_data, axis=0) # Add batch info
            
            # Predict
            ort_inputs = {self.input_name: img_data}
            ort_outs = self.ort_session.run(None, ort_inputs)
            scores = ort_outs[0][0]
            
            # Softmax
            max_val = np.max(scores)
            exp_scores = np.exp(scores - max_val)
            probs = exp_scores / np.sum(exp_scores)
            
            idx = np.argmax(probs)
            emotion = self.emotion_labels[idx]
            
            # Map contempt to neutral to fit our 7-emotion constraint
            if emotion == 'contempt':
                emotion = 'neutral'
                
            confidence = probs[idx]
            return emotion, float(confidence)
            
        except Exception as e:
            print(f"Face inference error: {e}")
            return "neutral", 0.0
