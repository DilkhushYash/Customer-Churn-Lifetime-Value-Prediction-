import joblib
import pandas as pd
import numpy as np
import os
from schema import PredictionResponse

# Model paths
MODELS_DIR = "models"
CHURN_MODEL_PATH = os.path.join(MODELS_DIR, "churn_xgboost_final.pkl")
CHURN_COLS_PATH = os.path.join(MODELS_DIR, "churn_feature_columns.pkl")
LTV_CLF_PATH = os.path.join(MODELS_DIR, "ltv_purchase_classifier.pkl")
LTV_REG_PATH = os.path.join(MODELS_DIR, "ltv_amount_regressor.pkl")
LTV_COLS_PATH = os.path.join(MODELS_DIR, "ltv_feature_columns.pkl")

# Load models and columns
churn_model = joblib.load(CHURN_MODEL_PATH)
churn_cols = joblib.load(CHURN_COLS_PATH)
ltv_clf = joblib.load(LTV_CLF_PATH)
ltv_reg = joblib.load(LTV_REG_PATH)
ltv_cols = joblib.load(LTV_COLS_PATH)

def predict_all(churn_input: dict, ltv_input: dict) -> PredictionResponse:
    # 1. Churn Prediction
    churn_df = pd.DataFrame([churn_input], columns=churn_cols).fillna(0)
    # Ensure all columns are present and in correct order
    for col in churn_cols:
        if col not in churn_df.columns:
            churn_df[col] = 0
    churn_df = churn_df[churn_cols]
    
    churn_prob = float(churn_model.predict_proba(churn_df)[0][1])

    # 2. LTV Prediction
    ltv_df = pd.DataFrame([ltv_input], columns=ltv_cols).fillna(0)
    ltv_df = ltv_df[ltv_cols]
    
    purchase_prob = float(ltv_clf.predict_proba(ltv_df)[0][1])
    amount_log = float(ltv_reg.predict(ltv_df)[0])
    amount = float(np.expm1(amount_log))
    
    final_ltv = purchase_prob * amount

    # 3. Segmentation Logic
    # High LTV if predicted_ltv > median_ltv (Using a placeholder for median_ltv if not provided)
    # The user said: "High LTV if predicted_ltv > median_ltv"
    # Since I don't have the dataset to calculate median, I'll use a reasonable fallback or 
    # the user might want me to define a threshold.
    # Let's assume a threshold for illustration or try to find median from a dataset if available.
    # For now, I'll use a fixed threshold or a relative one.
    
    MEDIAN_LTV_THRESHOLD = 500  # Placeholder, should ideally be dynamic
    
    is_high_ltv = final_ltv > MEDIAN_LTV_THRESHOLD
    is_high_risk = churn_prob > 0.5
    
    segment = ""
    if is_high_ltv and is_high_risk:
        segment = "High Value - High Risk"
    elif is_high_ltv and not is_high_risk:
        segment = "High Value - Low Risk"
    elif not is_high_ltv and is_high_risk:
        segment = "Low Value - High Risk"
    else:
        segment = "Low Value - Low Risk"

    return PredictionResponse(
        churn_probability=churn_prob,
        purchase_probability=purchase_prob,
        expected_purchase_amount=amount,
        predicted_ltv=final_ltv,
        segment=segment
    )
