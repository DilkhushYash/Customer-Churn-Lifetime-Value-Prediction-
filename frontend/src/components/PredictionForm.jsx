import React, { useState } from 'react';
import { predict } from '../api';
import { Loader2, Send } from 'lucide-react';

const churnFeatureMetadata = {
    numeric: ['tenure', 'MonthlyCharges', 'TotalCharges'],
    binary: [
        'SeniorCitizen', 'gender_Male', 'Partner_Yes', 'Dependents_Yes',
        'PhoneService_Yes', 'MultipleLines_No phone service', 'MultipleLines_Yes',
        'InternetService_Fiber optic', 'InternetService_No',
        'OnlineSecurity_No internet service', 'OnlineSecurity_Yes',
        'OnlineBackup_No internet service', 'OnlineBackup_Yes',
        'DeviceProtection_No internet service', 'DeviceProtection_Yes',
        'TechSupport_No internet service', 'TechSupport_Yes',
        'StreamingTV_No internet service', 'StreamingTV_Yes',
        'StreamingMovies_No internet service', 'StreamingMovies_Yes',
        'Contract_One year', 'Contract_Two year', 'PaperlessBilling_Yes',
        'PaymentMethod_Credit card (automatic)', 'PaymentMethod_Electronic check', 'PaymentMethod_Mailed check'
    ]
};

const ltvFeatures = ['Recency', 'Frequency', 'Monetary', 'AvgOrderValue', 'CustomerLifetime', 'PurchaseRate'];

const PredictionForm = ({ onPrediction, setIsLoading, isLoading, setError }) => {
    const [formData, setFormData] = useState({
        churn: churnFeatureMetadata.numeric.reduce((acc, f) => ({ ...acc, [f]: 0 }),
            churnFeatureMetadata.binary.reduce((acc, f) => ({ ...acc, [f]: 0 }), {})),
        ltv: ltvFeatures.reduce((acc, f) => ({ ...acc, [f]: 0 }), {})
    });

    const handleInputChange = (section, field, value) => {
        setFormData(prev => ({
            ...prev,
            [section]: {
                ...prev[section],
                [field]: value
            }
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);
        try {
            const result = await predict({
                churn_input: formData.churn,
                ltv_input: formData.ltv
            });
            onPrediction(result);
        } catch (err) {
            setError(err.response?.data?.detail || err.message || "Something went wrong");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="animate-fade-in space-y-8 pb-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Churn Section */}
                <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
                    <h3 className="text-xl font-bold text-gray-800 border-b pb-4">Churn Analysis Inputs</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {churnFeatureMetadata.numeric.map(feature => (
                            <div key={feature} className="space-y-1">
                                <label className="text-sm font-semibold text-gray-600 capitalize">
                                    {feature.replace(/([A-Z])/g, ' $1').trim()}
                                </label>
                                <input
                                    type="number"
                                    step="0.01"
                                    required
                                    className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
                                    value={formData.churn[feature]}
                                    onChange={(e) => handleInputChange('churn', feature, parseFloat(e.target.value))}
                                />
                            </div>
                        ))}
                    </div>

                    <div className="space-y-3">
                        <p className="text-sm font-bold text-gray-500 uppercase tracking-wider">Features & Flags</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                            {churnFeatureMetadata.binary.map(feature => (
                                <label key={feature} className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl cursor-pointer hover:bg-gray-100 transition-colors">
                                    <input
                                        type="checkbox"
                                        className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500"
                                        checked={formData.churn[feature] === 1}
                                        onChange={(e) => handleInputChange('churn', feature, e.target.checked ? 1 : 0)}
                                    />
                                    <span className="text-xs font-medium text-gray-700 truncate" title={feature}>
                                        {feature.replace('_', ': ')}
                                    </span>
                                </label>
                            ))}
                        </div>
                    </div>
                </div>

                {/* LTV Section */}
                <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
                    <h3 className="text-xl font-bold text-gray-800 border-b pb-4">LTV Prediction Inputs</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {ltvFeatures.map(feature => (
                            <div key={feature} className="space-y-1">
                                <label className="text-sm font-semibold text-gray-600 uppercase tracking-tight">
                                    {feature.replace(/([A-Z])/g, ' $1').trim()}
                                </label>
                                <input
                                    type="number"
                                    step="0.01"
                                    required
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
                                    value={formData.ltv[feature]}
                                    onChange={(e) => handleInputChange('ltv', feature, parseFloat(e.target.value))}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="flex justify-center">
                <button
                    disabled={isLoading}
                    className="bg-indigo-600 text-white px-12 py-4 rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all flex items-center gap-3 shadow-xl hover:shadow-indigo-500/20 disabled:opacity-50"
                >
                    {isLoading ? (
                        <Loader2 className="animate-spin" />
                    ) : (
                        <Send size={20} />
                    )}
                    {isLoading ? 'Processing Intelligence...' : 'Generate Prediction'}
                </button>
            </div>
        </form>
    );
};

export default PredictionForm;
