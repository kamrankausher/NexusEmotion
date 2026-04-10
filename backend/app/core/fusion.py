from typing import Dict, Tuple, Optional

# Supported Emotions mapping to ensure consistency
EMOTION_MAPPING = ["happy", "sad", "angry", "neutral", "fear", "surprise", "disgust"]

def late_fusion(face: Optional[Dict] = None, 
                audio: Optional[Dict] = None, 
                text: Optional[Dict] = None) -> Tuple[str, float, dict]:
    """
    Combines predictions from multiple modalities to final emotion.
    Applies a weighted average approach.
    Modality Weights:
    - Face: 0.45 (Usually very expressive)
    - Audio: 0.35 (Tone and pitch hold significant emotional weight)
    - Text: 0.20 (Contextual, but less reliable in short interactions)
    """
    
    weights = {"face": 0.45, "audio": 0.35, "text": 0.20}
    scores_aggregation = {e: 0.0 for e in EMOTION_MAPPING}
    active_weights_sum = 0.0
    
    components = {"face": face, "audio": audio, "text": text}
    
    for mod_name, res in components.items():
        if res and res.get("emotion") in EMOTION_MAPPING:
            emotion = res.get("emotion")
            conf = res.get("confidence", 0.0)
            
            # Apply weight
            weight = weights[mod_name]
            scores_aggregation[emotion] += conf * weight
            active_weights_sum += weight
            
    # Normalize
    if active_weights_sum == 0:
        return "neutral", 1.0, {e: (1.0 if e == "neutral" else 0.0) for e in EMOTION_MAPPING}
        
    for e in scores_aggregation:
        scores_aggregation[e] = scores_aggregation[e] / active_weights_sum
        
    # Find max
    final_emotion = max(scores_aggregation, key=scores_aggregation.get)
    final_conf = scores_aggregation[final_emotion]
    
    return final_emotion, round(final_conf, 3), {e: round(s, 3) for e, s in scores_aggregation.items()}
