# MindScope: Mental Health Risk Showcase

Static GitHub Pages website with seven dataset-based questions and browser-side Decision Tree inference.

## Files
- `index.html`: homepage, information and questionnaire
- `style.css`: visual design
- `script.js`: questionnaire, 0-10 scale conversion, and Decision Tree inference
- `model.json`: **must be generated from your trained Colab model** (not included here)
- `export_model.py`: code to paste into a new Colab cell after training

## Setup
1. Run your existing Decision Tree training in Google Colab.
2. Copy the code from `export_model.py` into a new Colab code cell and run it.
3. Download `model.json` and upload it to the GitHub repository root, alongside `index.html`.
4. Upload `index.html`, `style.css`, and `script.js` to the same repository root.
5. In GitHub: Settings > Pages > Deploy from a branch > main > /(root) > Save.
6. Test predictions against Python `label_encoder.inverse_transform(dt_model.predict(scaler.transform(...)))` using matching input data.

**Input scale:** Class_Attendance and Stress_Levels are displayed as 0-10 and multiplied by 10 before model inference. All other inputs are passed through unchanged. This assumes those two training columns are on a 0-100 scale.

**Important:** This is a data demonstration, not a mental health diagnosis. Avoid uploading private student data.
