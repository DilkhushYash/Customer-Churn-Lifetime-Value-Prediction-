import React from 'react';
import { Users, TrendingUp, AlertTriangle, DollarSign, ArrowUpRight, BarChart3, PieChart } from 'lucide-react';

const Dashboard = ({ onStartPredict }) => {
    const stats = [
        { label: 'Avg Churn Risk', value: '24.8%', icon: AlertTriangle, color: 'text-orange-500', bg: 'bg-orange-50' },
        { label: 'Median LTV', value: '$1,240', icon: DollarSign, color: 'text-green-500', bg: 'bg-green-50' },
        { label: 'Active Customers', value: '4,821', icon: Users, color: 'text-blue-500', bg: 'bg-blue-50' },
        { label: 'Growth Rate', value: '+12.5%', icon: TrendingUp, color: 'text-indigo-500', bg: 'bg-indigo-50' },
    ];

    return (
        <div className="animate-fade-in space-y-8">
            {/* Welcome Section */}
            <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
                <div className="relative z-10 max-w-2xl">
                    <h2 className="text-3xl font-bold mb-4">Welcome to Customer Intelligence</h2>
                    <p className="text-indigo-100 text-lg mb-6 leading-relaxed">
                        Gain deep insights into customer behavior by predicting lifetime value,
                        identifying churn risks, and optimizing retention strategies using advanced ML.
                    </p>
                    <button
                        onClick={onStartPredict}
                        className="bg-white text-indigo-700 px-6 py-3 rounded-xl font-bold hover:bg-indigo-50 transition-all flex items-center gap-2 group"
                    >
                        Start New Prediction
                        <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </button>
                </div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex items-center gap-4">
                            <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center`}>
                                <stat.icon size={24} />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                                <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Info Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                            <BarChart3 size={20} className="text-indigo-500" />
                            Intelligence Framework
                        </h3>
                    </div>
                    <div className="space-y-4">
                        <div className="flex gap-4 p-4 rounded-2xl bg-gray-50">
                            <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-lg flex-shrink-0 flex items-center justify-center font-bold">1</div>
                            <div>
                                <h4 className="font-bold text-gray-800">ML-Powered Churn Detection</h4>
                                <p className="text-sm text-gray-600">XGBoost models analyze 30+ features to predict likelihood of customer attrition.</p>
                            </div>
                        </div>
                        <div className="flex gap-4 p-4 rounded-2xl bg-gray-50">
                            <div className="w-10 h-10 bg-green-100 text-green-600 rounded-lg flex-shrink-0 flex items-center justify-center font-bold">2</div>
                            <div>
                                <h4 className="font-bold text-gray-800">Predictive LTV Analysis</h4>
                                <p className="text-sm text-gray-600">Propensity models combined with regression provide accurate revenue projections.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                    <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                        <PieChart size={20} className="text-indigo-500" />
                        Segmentation Guide
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="p-3 rounded-2xl bg-green-50 border border-green-100 text-center">
                            <p className="text-xs font-bold text-green-600 uppercase mb-1">High Value</p>
                            <p className="text-xs text-green-800">Low Risk</p>
                        </div>
                        <div className="p-3 rounded-2xl bg-blue-50 border border-blue-100 text-center">
                            <p className="text-xs font-bold text-blue-600 uppercase mb-1">High Value</p>
                            <p className="text-xs text-blue-800">High Risk</p>
                        </div>
                        <div className="p-3 rounded-2xl bg-orange-50 border border-orange-100 text-center">
                            <p className="text-xs font-bold text-orange-600 uppercase mb-1">Low Value</p>
                            <p className="text-xs text-orange-800">Low Risk</p>
                        </div>
                        <div className="p-3 rounded-2xl bg-red-50 border border-red-100 text-center">
                            <p className="text-xs font-bold text-red-600 uppercase mb-1">Low Value</p>
                            <p className="text-xs text-red-800">High Risk</p>
                        </div>
                    </div>
                    <p className="mt-6 text-sm text-gray-500 italic">
                        Automated segmentation allows for tailored marketing and retention strategies based on risk and value.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
