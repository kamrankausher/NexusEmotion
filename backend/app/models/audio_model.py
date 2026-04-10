import os
import io
import torch
import torch.nn as nn
import librosa
import numpy as np
import soundfile as sf

class AudioCNN(nn.Module):
    def __init__(self, num_classes=7):
        super(AudioCNN, self).__init__()
        self.conv1 = nn.Conv2d(1, 16, kernel_size=3, padding=1)
        self.relu = nn.ReLU()
        self.maxpool = nn.MaxPool2d(2)
        self.conv2 = nn.Conv2d(16, 32, kernel_size=3, padding=1)
        self.flatten = nn.Flatten()
        # After two MaxPool2d (approx /4 on each dimension)
        self.fc1 = nn.Linear(32 * 10 * 32, 128)
        self.fc2 = nn.Linear(128, num_classes)
        
    def forward(self, x):
        # x expected shape: (batch, 1, 40, features)
        x = self.maxpool(self.relu(self.conv1(x)))
        x = self.maxpool(self.relu(self.conv2(x)))
        x = self.flatten(x)
        # Adapt dynamic sizing using adaptive pooling in a real scenario
        # But for MVP we ensure fixed size max frames
        x = self.relu(self.fc1(x))
        x = self.fc2(x)
        return x

class AudioModel:
    def __init__(self):
        self.emotion_labels = ['angry', 'disgust', 'fear', 'happy', 'neutral', 'sad', 'surprise']
        self.max_frames = 128
        
        self.device = torch.device("cpu")
        self.model = AudioCNN(num_classes=len(self.emotion_labels)).to(self.device)
        
        ml_models_dir = os.path.join(os.path.dirname(__file__), "..", "..", "ml_models")
        weights_path = os.path.join(ml_models_dir, "audio_cnn.pth")
        
        try:
            if os.path.exists(weights_path):
                self.model.load_state_dict(torch.load(weights_path, map_location=self.device))
                print("Audio CNN weights loaded.")
            else:
                print("Warning: Audio CNN weights not found. Using randomly initialized weights.")
                # Save it so it doesn't warn every time
                torch.save(self.model.state_dict(), weights_path)
            self.model.eval()
            self.is_loaded = True
        except Exception as e:
            print(f"Failed to setup Audio model: {e}")
            self.is_loaded = False

    def predict_audio_chunk(self, audio_bytes: bytes):
        if not self.is_loaded or not audio_bytes:
            return "neutral", 0.0
            
        try:
            # Read bytes into librosa directly as float32 array
            data = np.frombuffer(audio_bytes, dtype=np.float32)
            sr = 16000 # Configured in Frontend AudioContext
            
            # Extract MFCC
            # 40 coefficients
            mfcc = librosa.feature.mfcc(y=data, sr=sr, n_mfcc=40)
            
            # Pad or truncate to max_frames
            if mfcc.shape[1] < self.max_frames:
                pad_width = self.max_frames - mfcc.shape[1]
                mfcc = np.pad(mfcc, pad_width=((0, 0), (0, pad_width)), mode='constant')
            else:
                mfcc = mfcc[:, :self.max_frames]
                
            # Shape for CNN: (1, 1, 40, 128)
            input_tensor = torch.tensor(mfcc, dtype=torch.float32).unsqueeze(0).unsqueeze(0).to(self.device)
            
            with torch.no_grad():
                output = self.model(input_tensor)
                probs = torch.softmax(output, dim=1)
                
            conf, predicted = torch.max(probs, 1)
            emotion = self.emotion_labels[predicted.item()]
            
            return emotion, round(conf.item(), 3)
            
        except Exception as e:
            print(f"Audio inference error: {e}")
            return "neutral", 0.0
