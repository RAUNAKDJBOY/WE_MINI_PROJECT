import React, { useEffect } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import useGetAllJobs from "@/hooks/useGetAllJobs";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Button } from "../ui/button";
import { Search } from "lucide-react";
import axios from "axios";
import { ANNOUNCEMENT_API_ENDPOINT } from "@/utils/data";

const Home = () => {
  useGetAllJobs();
  const { user } = useSelector((store) => store.auth);
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.role === "Recruiter") {
      navigate("/admin/companies");
    } else if (user?.role === "Student") {
      navigate("/student/dashboard");
    }
  }, [user, navigate]);

  const [announcements, setAnnouncements] = React.useState([]);

  useEffect(() => {
    const fetchAnnouncements = async () => {
      try {
        const res = await axios.get(`${ANNOUNCEMENT_API_ENDPOINT}/get`, { withCredentials: true });
        if (res.data.success) {
          setAnnouncements(res.data.announcements);
        }
      } catch (error) {
        console.error("Failed to fetch announcements", error);
      }
    };
    fetchAnnouncements();
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />

      {/* Dynamic Hero Section */}
      <section className="relative py-8 lg:py-12 overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 left-0 w-full h-full bg-white z-0">
          <div className="absolute top-[-10%] right-[-5%] w-[800px] h-[800px] bg-gradient-to-br from-[#6B3AC2]/20 to-transparent rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-[-10%] left-[-5%] w-[800px] h-[800px] bg-gradient-to-tr from-[#FA4F09]/15 to-transparent rounded-full blur-[120px] animate-pulse delay-1000"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 mt-4">
          {/* Brand Intro Text */}
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-4">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#6B3AC2] to-[#FA4F09]">NH-44</span> HR Solutions
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 font-medium max-w-2xl mx-auto leading-relaxed">
              Making it easy. <span className="text-[#6B3AC2]">Your strategic partner</span> in building and managing world-class teams.
            </p>
          </div>

          {/* Quick Access Navigation - Replaces Search Bar & Heading */}
          <div className="flex flex-wrap justify-center items-center gap-6 mb-16">
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 w-72 text-center hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer group">
              <div className="w-14 h-14 bg-[#FA4F09]/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-[#FA4F09] transition-colors">
                <Search className="w-7 h-7 text-[#FA4F09] group-hover:text-white" />
              </div>
              <h3 className="font-bold text-gray-800 text-xl mb-2">Browse Candidates</h3>
              <p className="text-sm text-gray-500 mb-4">View and filter potential candidates for your open roles.</p>
              <Button variant="outline" className="w-full border-[#FA4F09] text-[#FA4F09] hover:bg-[#FA4F09] hover:text-white" onClick={() => navigate("/Browse")}>Browse Talents</Button>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 w-72 text-center hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer group">
              <div className="w-14 h-14 bg-[#6B3AC2]/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-[#6B3AC2] transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#6B3AC2] group-hover:text-white"><rect x="2" y="7" width="20" height="14" rx="2" ry="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>
              </div>
              <h3 className="font-bold text-gray-800 text-xl mb-2">Internal Jobs</h3>
              <p className="text-sm text-gray-500 mb-4">Check open positions within NH-44 organizations.</p>
              <Button variant="outline" className="w-full border-[#6B3AC2] text-[#6B3AC2] hover:bg-[#6B3AC2] hover:text-white" onClick={() => navigate("/Jobs")}>View Openings</Button>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 w-72 text-center hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer group">
              <div className="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-gray-800 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600 group-hover:text-white"><circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" /></svg>
              </div>
              <h3 className="font-bold text-gray-800 text-xl mb-2">About Platform</h3>
              <p className="text-sm text-gray-500 mb-4">Learn more about our HR policies and mission.</p>
              <Button variant="outline" className="w-full hover:bg-gray-800 hover:text-white" onClick={() => navigate("/Creator")}>About Us</Button>
            </div>
          </div>

          {/* HR Content Section: Announcements & Notices */}
          {/* Combined HR Updates Section */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden mb-2">
            <div className="bg-[#6B3AC2] p-4 md:p-6 text-white flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold flex items-center gap-3">
                  <span className="p-2 bg-white/20 rounded-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" /></svg>
                  </span>
                  HR Updates & Announcements
                </h2>
                <p className="text-white/80 text-sm mt-1 ml-14 hidden md:block">Stay updated with the latest company news and policies.</p>
              </div>
              <Button variant="secondary" size="sm" className="hidden md:flex">View Archive</Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-gray-100">
              {/* Left Side: Priority Announcements (2/3 width) */}
              <div className="lg:col-span-2 p-6 md:p-8">
                <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#FA4F09] rounded-full animate-pulse"></span>
                  Latest News
                </h3>

                <div className="space-y-6">
                  {announcements.filter(a => a.type === "Announcement").length > 0 ? (
                    announcements.filter(a => a.type === "Announcement").slice(0, 3).map((item) => (
                      <div key={item._id} className="flex gap-4 items-start group">
                        <div className="flex-shrink-0 w-16 text-center bg-gray-50 rounded-lg p-2 border border-gray-100">
                          <span className="block text-xl font-bold text-[#6B3AC2]">{new Date(item.createdAt).getDate()}</span>
                          <span className="block text-[10px] uppercase font-bold text-gray-400">{new Date(item.createdAt).toLocaleString('default', { month: 'short' })}</span>
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-gray-800 text-lg group-hover:text-[#6B3AC2] transition-colors">{item.title}</h4>
                          <p className="text-gray-600 text-sm mt-2 line-clamp-2">{item.content}</p>
                          {item.fileUrl && (
                            <a href={item.fileUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs font-bold text-[#FA4F09] mt-3 hover:underline">
                              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><polyline points="14 2 14 8 20 8" /></svg>
                              View Attachment
                            </a>
                          )}
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-10 text-gray-400">
                      <p>No recent announcements to display.</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Side: Quick Notices List (1/3 width) */}
              <div className="p-6 md:p-8 bg-gray-50/50">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-gray-800">Notice Board</h3>
                  <span className="text-xs font-medium px-2 py-1 bg-white border rounded-full text-gray-500">
                    {announcements.filter(a => a.type === "Notice").length} New
                  </span>
                </div>

                <div className="space-y-4">
                  {announcements.filter(a => a.type === "Notice").length > 0 ? (
                    announcements.filter(a => a.type === "Notice").slice(0, 5).map((item) => (
                      <div key={item._id} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                        <div className="flex items-start justify-between mb-2">
                          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{new Date(item.createdAt).toLocaleDateString()}</span>
                          <div className="w-1.5 h-1.5 bg-[#6B3AC2] rounded-full"></div>
                        </div>
                        <h4 className="font-semibold text-gray-800 text-sm leading-snug hover:text-[#6B3AC2] transition-colors">{item.title}</h4>
                        {item.fileUrl && (
                          <a href={item.fileUrl} target="_blank" rel="noreferrer" className="block mt-3 text-xs text-blue-600 font-medium hover:underline">
                            Download JSON/PDF
                          </a>
                        )}
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-gray-400 text-center py-4">No active notices.</p>
                  )}
                </div>
                <Button variant="outline" className="w-full mt-6 bg-white hover:bg-gray-100">View All Policies</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
