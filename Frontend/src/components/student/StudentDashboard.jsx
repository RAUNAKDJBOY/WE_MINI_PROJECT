import React from 'react';
import Navbar from '../components_lite/Navbar';
import AppliedJob from '../components_lite/AppliedJob';
import useGetAppliedJobs from '@/hooks/useGetAllAppliedJobs';

const StudentDashboard = () => {
    // Fetch applied jobs when this dashboard mounts
    useGetAppliedJobs();

    return (
        <div className="bg-gray-50 min-h-screen">
            <Navbar />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <h1 className="text-2xl font-bold text-gray-900 mb-6">My Applications</h1>
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 overflow-hidden">
                    <AppliedJob />
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;
