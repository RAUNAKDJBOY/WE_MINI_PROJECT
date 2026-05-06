import React from "react";
import Navbar from "../components_lite/Navbar";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    LineChart,
    Line,
} from "recharts";

const MentalHealthReport = () => {
    // Dummy Data for Charts

    // Stress Levels by Department
    const stressData = [
        { name: "Development", level: 85 },
        { name: "Testing", level: 70 },
        { name: "DevOps", level: 90 },
        { name: "UI/UX", level: 60 },
        { name: "HR", level: 50 },
    ];

    // Work-Life Balance Satisfaction
    const workLifeData = [
        { name: "Satisfied", value: 400 },
        { name: "Neutral", value: 300 },
        { name: "Dissatisfied", value: 200 },
        { name: "Burned Out", value: 100 },
    ];

    const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

    // Monthly Burnout Trends
    const burnoutTrendData = [
        { month: "Jan", cases: 5 },
        { month: "Feb", cases: 8 },
        { month: "Mar", cases: 12 },
        { month: "Apr", cases: 7 },
        { month: "May", cases: 15 },
        { month: "Jun", cases: 10 },
    ];

    return (
        <div className="bg-gray-50 min-h-screen">
            <Navbar />
            <div className="max-w-7xl mx-auto my-10 px-4">
                <h1 className="text-3xl font-bold mb-6 text-gray-800">
                    Mental Health Survey Report
                </h1>
                <p className="text-gray-600 mb-8">
                    An overview of employee well-being, stress levels, and work-life
                    balance metrics based on recent anonymous surveys.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Chart 1: Stress Levels */}
                    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
                        <h2 className="text-xl font-semibold mb-4 text-gray-700">
                            Average Stress Level by Department (%)
                        </h2>
                        <div className="h-72">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart
                                    data={stressData}
                                    margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                                >
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="name" />
                                    <YAxis />
                                    <Tooltip />
                                    <Legend />
                                    <Bar dataKey="level" fill="#8884d8" name="Stress Level" />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Chart 2: Work-Life Balance */}
                    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
                        <h2 className="text-xl font-semibold mb-4 text-gray-700">
                            Work-Life Balance Satisfaction
                        </h2>
                        <div className="h-72">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={workLifeData}
                                        cx="50%"
                                        cy="50%"
                                        outerRadius={80}
                                        fill="#8884d8"
                                        dataKey="value"
                                        label
                                    >
                                        {workLifeData.map((entry, index) => (
                                            <Cell
                                                key={`cell-${index}`}
                                                fill={COLORS[index % COLORS.length]}
                                            />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                    <Legend />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Chart 3: Burnout Trends */}
                    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 col-span-1 md:col-span-2">
                        <h2 className="text-xl font-semibold mb-4 text-gray-700">
                            Monthly Burnout Reported Cases
                        </h2>
                        <div className="h-72">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart
                                    data={burnoutTrendData}
                                    margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                                >
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="month" />
                                    <YAxis />
                                    <Tooltip />
                                    <Legend />
                                    <Line
                                        type="monotone"
                                        dataKey="cases"
                                        stroke="#ff7300"
                                        activeDot={{ r: 8 }}
                                        name="Burnout Cases"
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MentalHealthReport;
