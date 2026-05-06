import React from 'react';
import Navbar from '../components_lite/Navbar';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const EmployeeStats = () => {
    // Mock Data
    const attritionData = [
        { name: 'Q1', leavers: 4 },
        { name: 'Q2', leavers: 7 },
        { name: 'Q3', leavers: 2 },
        { name: 'Q4', leavers: 5 },
    ];

    const mastersData = [
        { name: 'Pursuing Masters', value: 12 },
        { name: 'Staying', value: 38 },
    ];
    const COLORS_MASTERS = ['#FA4F09', '#6B3AC2'];

    const noticePeriodData = [
        { name: 'On Notice', value: 8 },
        { name: 'Active', value: 92 },
    ];
    const COLORS_NOTICE = ['#EF4444', '#10B981'];

    const riskData = [
        { name: 'High Risk', value: 5 },
        { name: 'Medium Risk', value: 12 },
        { name: 'Low Risk', value: 83 },
    ];
    const RISK_COLORS = ['#FA4F09', '#F59E0B', '#10B981'];

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="max-w-7xl mx-auto px-4 py-8">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">Workforce Analytics</h1>
                <p className="text-gray-500 mb-8">Real-time insights into employee retention and movements.</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                    {/* Attrition Chart */}
                    <Card className="shadow-lg border-t-4 border-t-[#FA4F09]">
                        <CardHeader>
                            <CardTitle>Left Within 1 Year (By Quarter)</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="h-[300px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={attritionData}>
                                        <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                                        <XAxis dataKey="name" />
                                        <YAxis />
                                        <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                                        <Bar dataKey="leavers" fill="#FA4F09" radius={[4, 4, 0, 0]} barSize={50} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Freshers to Masters */}
                    <Card className="shadow-lg border-t-4 border-t-[#6B3AC2]">
                        <CardHeader>
                            <CardTitle>Freshers Opting for Masters</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="h-[300px] flex items-center justify-center">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={mastersData}
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={60}
                                            outerRadius={100}
                                            fill="#8884d8"
                                            paddingAngle={5}
                                            dataKey="value"
                                            label
                                        >
                                            {mastersData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS_MASTERS[index % COLORS_MASTERS.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                        <Legend verticalAlign="bottom" height={36} />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Notice Period Status */}
                    <Card className="shadow-lg border-t-4 border-t-red-500">
                        <CardHeader>
                            <CardTitle>Employees on Notice Period</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="h-[300px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={noticePeriodData}
                                            cx="50%"
                                            cy="50%"
                                            startAngle={180}
                                            endAngle={0}
                                            innerRadius={80}
                                            outerRadius={120}
                                            fill="#8884d8"
                                            paddingAngle={5}
                                            dataKey="value"
                                        >
                                            {noticePeriodData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS_NOTICE[index % COLORS_NOTICE.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                        <Legend verticalAlign="bottom" />
                                        <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" className="text-2xl font-bold fill-gray-700">
                                            {noticePeriodData[0].value}%
                                        </text>
                                        <text x="50%" y="60%" textAnchor="middle" dominantBaseline="middle" className="text-sm fill-gray-500">
                                            On Notice
                                        </text>
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Flight Risk Prediction */}
                    <Card className="shadow-lg border-t-4 border-t-amber-500">
                        <CardHeader>
                            <CardTitle>Attrition Risk Analysis</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="h-[300px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart layout="vertical" data={riskData} margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                                        <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                                        <XAxis type="number" />
                                        <YAxis dataKey="name" type="category" width={100} />
                                        <Tooltip />
                                        <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                                            {riskData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={RISK_COLORS[index % RISK_COLORS.length]} />
                                            ))}
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </CardContent>
                    </Card>

                </div>
            </div>
        </div>
    );
};

export default EmployeeStats;
