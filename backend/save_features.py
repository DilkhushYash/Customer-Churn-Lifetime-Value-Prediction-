import joblib
import json
import os

models_dir = "models"
churn_features_path = os.path.join(models_dir, "churn_feature_columns.pkl")
ltv_features_path = os.path.join(models_dir, "ltv_feature_columns.pkl")

features = {
    "churn": [],
    "ltv": []
}

if os.path.exists(churn_features_path):
    features["churn"] = list(joblib.load(churn_features_path))

if os.path.exists(ltv_features_path):
    features["ltv"] = list(joblib.load(ltv_features_path))

with open("features.json", "w") as f:
    json.dump(features, f, indent=4)

print("Features saved to features.json")
