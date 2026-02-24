import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { DollarSign, ShieldAlert, Target, Wallet, RotateCcw, AlertTriangle, CheckCircle2 } from 'lucide-react';

const ResultsDisplay = ({ result, onReset }) => {
    const chartData = [
        { name: 'Churn Risk', value: result.churn_probability * 100, color: '#f97316' },
        { name: 'Purchase Propensity', value: result.purchase_probability * 100, color: '#22c55e' }
    ];

    const getSegmentStyles = (segment) => {
        if (segment.includes('High Value - Low Risk')) return 'bg-green-100 text-green-800 border-green-200';
        if (segment.includes('High Value - High Risk')) return 'bg-blue-100 text-blue-800 border-blue-200';
        if (segment.includes('Low Value - High Risk')) return 'bg-red-100 text-red-800 border-red-200';
        return 'bg-orange-100 text-orange-800 border-orange-200';
    };

    return (
        <div className="animate-fade-in space-y-8">
            {/* Top Results Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-xl font-bold text-gray-800">Intelligence Summary</h3>
                        <span className={`px-4 py-1.5 rounded-full text-xs font-bold border uppercase tracking-wider ${getSegmentStyles(result.segment)}`}>
                            {result.segment}
                        </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-orange-50 text-orange-600 rounded-lg">
                                    <ShieldAlert size={20} />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-gray-500 uppercase">Churn Probability</p>
                                    <p className="text-2xl font-bold text-gray-800">{(result.churn_probability * 100).toFixed(1)}%</p>
                                </div>
                            </div>
                            <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-orange-500 rounded-full transition-all duration-1000"
                                    style={{ width: `${result.churn_probability * 100}%` }}
                                ></div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-green-50 text-green-600 rounded-lg">
                                    <Target size={20} />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-gray-500 uppercase">Purchase Probability</p>
                                    <p className="text-2xl font-bold text-gray-800">{(result.purchase_probability * 100).toFixed(1)}%</p>
                                </div>
                            </div>
                            <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-green-500 rounded-full transition-all duration-1000"
                                    style={{ width: `${result.purchase_probability * 100}%` }}
                                ></div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-gray-100">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
                                <Wallet size={24} />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-500">Exp. Order Amount</p>
                                <p className="text-2xl font-bold text-gray-800">${result.expected_purchase_amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-indigo-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-200">
                                <DollarSign size={24} />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-500">Predicted LTV</p>
                                <p className="text-3xl font-bold text-indigo-600">${result.predicted_ltv.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Action Card */}
                <div className="bg-indigo-900 text-white p-8 rounded-3xl shadow-xl flex flex-col justify-between">
                    <div>
                        <h4 className="text-lg font-bold mb-4">Recommended Action</h4>
                        <div className="space-y-4">
                            {result.churn_probability > 0.5 ? (
                                <div className="flex gap-3">
                                    <AlertTriangle className="text-orange-400 flex-shrink-0" size={20} />
                                    <p className="text-sm text-indigo-100">Immediate retention offer needed. High risk of attrition identified.</p>
                                </div>
                            ) : (
                                <div className="flex gap-3">
                                    <CheckCircle2 className="text-green-400 flex-shrink-0" size={20} />
                                    <p className="text-sm text-indigo-100">Customer is stable. Focus on upsell opportunities and loyalty rewards.</p>
                                </div>
                            )}
                            {result.predicted_ltv > 500 && (
                                <div className="flex gap-3">
                                    <Target className="text-indigo-300 flex-shrink-0" size={20} />
                                    <p className="text-sm text-indigo-100">High-value target. Assign premium support and personalized engagement.</p>
                                </div>
                            )}
                        </div>
                    </div>

                    <button
                        onClick={onReset}
                        className="w-full mt-8 bg-white/10 hover:bg-white/20 py-3 rounded-xl border border-white/20 transition-all flex items-center justify-center gap-2 font-bold"
                    >
                        <RotateCcw size={18} />
                        New Analysis
                    </button>
                </div>
            </div>

            {/* Charts Section */}
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                <h3 className="text-xl font-bold text-gray-800 mb-8">Risk vs. Oppourtunity Comparison</h3>
                <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData} margin={{ top: 0, right: 30, left: 0, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dx={-10} domain={[0, 100]} />
                            <Tooltip
                                cursor={{ fill: '#f8fafc' }}
                                contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                            />
                            <Bar dataKey="value" radius={[8, 8, 0, 0]} barSize={60}>
                                {chartData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <div className="mt-8 flex justify-center gap-12">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                        <span className="text-sm font-medium text-gray-600">Churn Risk %</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        <span className="text-sm font-medium text-gray-600">Purchase Propensity %</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ResultsDisplay;
