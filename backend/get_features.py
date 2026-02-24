import joblib
import os

models_dir = "models"
churn_features_path = os.path.join(models_dir, "churn_feature_columns.pkl")
ltv_features_path = os.path.join(models_dir, "ltv_feature_columns.pkl")

try:
    churn_features = joblib.load(churn_features_path)
    print("CHURN_FEATURES:")
    print(churn_features)
except Exception as e:
    print(f"Error loading churn features: {e}")

try:
    ltv_features = joblib.load(ltv_features_path)
    print("LTV_FEATURES:")
    print(ltv_features)
except Exception as e:
    print(f"Error loading ltv features: {e}")
