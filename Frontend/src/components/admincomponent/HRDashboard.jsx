import React, { useState } from "react";
import Navbar from "../components_lite/Navbar";
import { Avatar, AvatarImage, AvatarFallback } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Button } from "../ui/button";

const employees = [
    {
        id: 1,
        name: "Aarav Patel",
        position: "Senior Software Engineer",
        experience: "5 years",
        age: 29,
        skillset: ["React", "Node.js", "MongoDB"],
        education: "B.Tech in Computer Science, IIT Bombay",
        image: "https://randomuser.me/api/portraits/men/1.jpg",
        team: "Development Team",
    },
    {
        id: 2,
        name: "Zara Khan",
        position: "Product Manager",
        experience: "7 years",
        age: 34,
        skillset: ["Agile", "Jira", "Product Strategy"],
        education: "MBA, IIM Ahmedabad",
        image: "https://randomuser.me/api/portraits/women/2.jpg",
        team: "Development Team",
    },
    {
        id: 3,
        name: "Ishaan Gupta",
        position: "UI/UX Designer",
        experience: "3 years",
        age: 26,
        skillset: ["Figma", "Adobe XD", "Sketch"],
        education: "B.Des, NID",
        image: "https://randomuser.me/api/portraits/men/3.jpg",
        team: "UI/UX Team",
    },
    {
        id: 4,
        name: "Riya Sharma",
        position: "QA Engineer",
        experience: "4 years",
        age: 28,
        skillset: ["Selenium", "Junit", "Manual Testing"],
        education: "M.Sc. Computer Science, DU",
        image: "https://randomuser.me/api/portraits/women/4.jpg",
        team: "Testing Team",
    },
    {
        id: 5,
        name: "Vikram Singh",
        position: "DevOps Engineer",
        experience: "6 years",
        age: 31,
        skillset: ["AWS", "Docker", "Kubernetes"],
        education: "B.Tech IT, VIT",
        image: "https://randomuser.me/api/portraits/men/5.jpg",
        team: "DevOps Team",
    },
    {
        id: 6,
        name: "Ananya Das",
        position: "Frontend Developer",
        experience: "2 years",
        age: 24,
        skillset: ["React", "Tailwind CSS"],
        education: "B.Tech CSE, JNU",
        image: "https://randomuser.me/api/portraits/women/6.jpg",
        team: "Development Team",
    },
    {
        id: 7,
        name: "Rohan Verma",
        position: "Manual Tester",
        experience: "3 years",
        age: 25,
        skillset: ["Test Cases", "Bugzilla", "Jira"],
        education: "BCA, Pune University",
        image: "https://randomuser.me/api/portraits/men/7.jpg",
        team: "Testing Team",
    },
];

const HRDashboard = () => {
    const [searchTerm, setSearchTerm] = useState("");

    const filteredEmployees = employees.filter((employee) => {
        const term = searchTerm.toLowerCase();
        const nameMatch = employee.name.toLowerCase().includes(term);
        const skillMatch = employee.skillset.some((skill) =>
            skill.toLowerCase().includes(term)
        );
        const expMatch = employee.experience.toLowerCase().includes(term);

        return nameMatch || skillMatch || expMatch;
    });

    const teams = ["Development Team", "Testing Team", "DevOps Team", "UI/UX Team"];

    return (
        <div className="bg-white min-h-screen">
            <Navbar />

            {/* Page Header */}
            <div className="relative bg-gradient-to-r from-[#1a1a2e] to-[#16213e] text-white py-12">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <h1 className="text-4xl font-bold mb-2 tracking-tight">Employee Directory</h1>
                    <p className="text-blue-100 opacity-80 max-w-2xl">Manage your organization's talent pool. Search, filter, and view detailed profiles of all active employees across departments.</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto -mt-8 px-6 relative z-20">
                {/* Search & Filter Bar */}
                <div className="bg-white rounded-xl shadow-xl border border-gray-100 p-4 flex flex-col md:flex-row gap-4 items-center">
                    <div className="relative flex-1 w-full">
                        <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                        <Input
                            type="text"
                            placeholder="Search by name, skill, position..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 h-12 border-gray-200 bg-gray-50 focus:bg-white transition-all text-base"
                        />
                    </div>
                    <div className="flex gap-2">
                        <div className="bg-blue-50 text-blue-700 px-4 py-3 rounded-lg font-semibold text-sm">
                            {filteredEmployees.length} Employees Found
                        </div>
                    </div>
                </div>

                {/* Content Area */}
                <div className="py-10">
                    {filteredEmployees.length === 0 ? (
                        <div className="text-center py-20 bg-gray-50 rounded-2xl border border-dashed border-gray-300">
                            <p className="text-gray-500 text-lg">No employees found matching your search.</p>
                            <Button className="mt-4" onClick={() => setSearchTerm("")} variant="outline">Clear Search</Button>
                        </div>
                    ) : (
                        <div className="space-y-12">
                            {teams.map((teamName) => {
                                const teamEmployees = filteredEmployees.filter(emp => emp.team === teamName);
                                if (teamEmployees.length === 0) return null;

                                return (
                                    <div key={teamName} className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                                        <div className="flex items-center gap-4 mb-6">
                                            <h2 className="text-2xl font-bold text-gray-800">{teamName}</h2>
                                            <div className="h-[1px] flex-1 bg-gray-200"></div>
                                            <span className="text-sm font-medium text-gray-400 bg-gray-50 px-3 py-1 rounded-full">{teamEmployees.length} Members</span>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
                                            {teamEmployees.map((employee) => (
                                                <div
                                                    key={employee.id}
                                                    className="group bg-white rounded-2xl p-6 border border-gray-150 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all duration-300 relative overflow-hidden"
                                                >
                                                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>

                                                    <div className="flex items-start justify-between mb-6">
                                                        <Avatar className="h-16 w-16 border-4 border-gray-50 shadow-sm group-hover:scale-105 transition-transform">
                                                            <AvatarImage src={employee.image} alt={employee.name} />
                                                            <AvatarFallback className="bg-blue-100 text-blue-700 font-bold text-xl">{employee.name.charAt(0)}</AvatarFallback>
                                                        </Avatar>
                                                        <Badge variant="outline" className={`
                                                            ${employee.experience.includes('5') || employee.experience.includes('6') || employee.experience.includes('7') ? 'bg-purple-50 text-purple-700 border-purple-100' : 'bg-green-50 text-green-700 border-green-100'}
                                                        `}>
                                                            {employee.experience}
                                                        </Badge>
                                                    </div>

                                                    <div>
                                                        <h3 className="font-bold text-xl text-gray-900 mb-1 group-hover:text-blue-700 transition-colors">{employee.name}</h3>
                                                        <p className="text-sm font-medium text-gray-500 mb-4">{employee.position}</p>

                                                        {/* Mini details */}
                                                        <div className="flex flex-wrap gap-2 text-xs text-gray-500 mb-5">
                                                            <div className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded">
                                                                <span>🎓</span> {employee.education.split(',')[0]}
                                                            </div>
                                                            <div className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded">
                                                                <span>🎂</span> {employee.age} yrs
                                                            </div>
                                                        </div>

                                                        {/* Skills */}
                                                        <div className="flex flex-wrap gap-2 mt-auto">
                                                            {employee.skillset.slice(0, 3).map((skill, index) => (
                                                                <span key={index} className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-[10px] font-semibold uppercase tracking-wider">
                                                                    {skill}
                                                                </span>
                                                            ))}
                                                            {employee.skillset.length > 3 && (
                                                                <span className="px-2 py-1 bg-gray-50 text-gray-400 rounded text-[10px] font-semibold">+{employee.skillset.length - 3}</span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default HRDashboard;
