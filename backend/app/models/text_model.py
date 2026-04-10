from transformers import pipeline

class TextModel:
    def __init__(self):
        # We use a lightweight distilled model fine-tuned for emotion
        # Maps to: anger, disgust, fear, joy (happy), neutral, sadness, surprise
        print("Loading Text Model...")
        try:
            self.classifier = pipeline("text-classification", model="j-hartmann/emotion-english-distilroberta-base", top_k=1)
        except Exception as e:
            print(f"Error loading text model: {e}")
            self.classifier = None
            
        self.label_mapping = {
            "joy": "happy",
            "sadness": "sad",
            "anger": "angry",
            "neutral": "neutral",
            "fear": "fear",
            "surprise": "surprise",
            "disgust": "disgust"
        }

    def predict(self, text: str):
        if not self.classifier or not text.strip():
            return "neutral", 0.0
            
        try:
            results = self.classifier(text)
            # pipeline top_k=1 returns [[{'label': 'joy', 'score': 0.99}]]
            if isinstance(results, list) and isinstance(results[0], list):
                top_result = results[0][0]
            else:
                top_result = results[0]
                
            raw_label = top_result['label']
            score = top_result['score']
            
            emotion = self.label_mapping.get(raw_label, "neutral")
            return emotion, score
        except Exception as e:
            print(f"Text prediction error: {e}")
            return "neutral", 0.0
