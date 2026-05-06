import React from 'react';
import Navbar from '../components_lite/Navbar';

const Creator = () => {
    const companies = [
        { name: "TechCorp", color: "bg-blue-500" },
        { name: "InnovateX", color: "bg-green-500" },
        { name: "AlphaSol", color: "bg-purple-500" },
        { name: "Global HR", color: "bg-yellow-500" },
        { name: "NexGen", color: "bg-red-500" },
        { name: "FutureWorks", color: "bg-indigo-500" },
        { name: "SkyHigh", color: "bg-teal-500" },
        { name: "Urban Tech", color: "bg-orange-500" },
        { name: "Matrix Systems", color: "bg-pink-500" },
        { name: "Quantum Leap", color: "bg-cyan-500" },
    ];

    return (
        <div className="min-h-screen bg-gray-50 font-sans">
            <Navbar />
            
            {/* Hero Section */}
            <div className="bg-white py-16 px-6 lg:px-20 text-center shadow-sm">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                    Revolutionizing <span className="text-[#6B3AC2]">HR Management</span>
                </h1>
                <p className="max-w-3xl mx-auto text-lg text-gray-600 leading-relaxed">
                    Our platform is designed to streamline your Human Resources operations, from recruitment to onboarding and employee management. 
                    We believe in making work easier, more efficient, and people-centric.
                </p>
            </div>

            {/* What We Do Section */}
            <div className="py-16 px-6 lg:px-20 max-w-7xl mx-auto">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
                        <div className="space-y-4 text-gray-700">
                            <p>
                                At NH-44 HR Solutions, we empower businesses with top-tier tools to manage their workforce. 
                                Our system offers seamless integration for job posting, applicant tracking, mental health monitoring, and comprehensive analytics.
                            </p>
                            <p>
                                Whether you are a startup or an enterprise, our goal is to help you build world-class teams 
                                by removing the friction from traditional HR processes.
                            </p>
                        </div>
                    </div>
                    <div className="bg-[#6B3AC2]/5 p-8 rounded-2xl border border-[#6B3AC2]/20">
                        <h3 className="text-xl font-bold text-[#6B3AC2] mb-4">Why Choose Us?</h3>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-3">
                                <span className="w-2 h-2 bg-[#FA4F09] rounded-full"></span>
                                <span>Automated Recruitment Pipelines</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="w-2 h-2 bg-[#FA4F09] rounded-full"></span>
                                <span>Employee Wellbeing & Health Reports</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="w-2 h-2 bg-[#FA4F09] rounded-full"></span>
                                <span>Real-time Analytics & Stats</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="w-2 h-2 bg-[#FA4F09] rounded-full"></span>
                                <span>Seamless Onboarding Experience</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Company Logos Section */}
            <div className="bg-white py-16 px-6 lg:px-20 border-t border-gray-100">
                <div className="max-w-7xl mx-auto text-center">
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Trusted by Industry Leaders</h2>
                    <p className="text-gray-500 mb-12">Powering HR for top companies around the world.</p>
                    
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
                        {companies.map((company, index) => (
                            <div key={index} className="flex flex-col items-center justify-center p-6 bg-gray-50 rounded-xl hover:bg-white hover:shadow-lg transition-all border border-transparent hover:border-gray-200 group">
                                <div className={`w-16 h-16 ${company.color} rounded-lg flex items-center justify-center mb-4 text-white font-bold text-2xl shadow-md group-hover:scale-110 transition-transform`}>
                                    {company.name.charAt(0)}
                                </div>
                                <span className="font-semibold text-gray-700 group-hover:text-[#6B3AC2] transition-colors">{company.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Creator;
