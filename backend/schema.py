from pydantic import BaseModel, Field
from typing import Dict, Any, List

class PredictionRequest(BaseModel):
    # Churn features
    churn_input: Dict[str, Any]
    # LTV features
    ltv_input: Dict[str, float]

class PredictionResponse(BaseModel):
    churn_probability: float
    purchase_probability: float
    expected_purchase_amount: float
    predicted_ltv: float
    segment: str
