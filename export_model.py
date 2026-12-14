# Run this in a NEW Google Colab cell AFTER training dt_model, scaler and label_encoder.
# It exports the original Decision Tree and preprocessing to a browser-readable JSON.
import json
from google.colab import files

tr = dt_model.tree_
export = {
    'feature_names': list(X.columns),
    'classes': [str(x) for x in label_encoder.classes_],
    'scaler': {'mean': scaler.mean_.tolist(), 'scale': scaler.scale_.tolist()},
    'tree': {
        'children_left': tr.children_left.tolist(),
        'children_right': tr.children_right.tolist(),
        'feature': tr.feature.tolist(),
        'threshold': tr.threshold.tolist(),
        'value': [row[0].tolist() for row in tr.value]
    }
}
with open('model.json', 'w', encoding='utf-8') as f:
    json.dump(export, f, ensure_ascii=False)
print('model.json created successfully')
files.download('model.json')
