import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Avatar, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { LogOut, User2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import axios from "axios"; // Import axios
import { setUser } from "@/redux/authSlice";
import { USER_API_ENDPOINT } from "@/utils/data";

const Navbar = () => {
  const { user } = useSelector((store) => store.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const logoutHandler = async () => {
    try {
      const res = await axios.post(`${USER_API_ENDPOINT}/logout`, {}, {
        withCredentials: true,
      });
      if (res && res.data && res.data.success) {
        dispatch(setUser(null));
        navigate("/");
        toast.success(res.data.message);
      } else {
        console.error("Error logging out:", res.data);
      }
    } catch (error) {
      console.error("Axios error:", error);
      if (error.response) {
        console.error("Error response:", error.response.data);
      }
      toast.error(error.response?.data?.message || "Error logging out. Please try again.");
    }
  };
  return (
    <div className="bg-white/90 backdrop-blur-xl border-b border-gray-100 sticky top-0 z-50 transition-all duration-300 shadow-sm">
      <div className="flex items-center justify-between mx-auto max-w-7xl h-20 px-6 lg:px-8">
        {/* Brand Logo */}
        <div className="flex flex-col group cursor-pointer" onClick={() => navigate("/")}>
          <h1 className="text-3xl font-black tracking-tighter leading-none">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FA4F09] to-[#FA4F09] group-hover:to-[#6B3AC2] transition-all duration-500">NH</span>
            <span className="text-[#6B3AC2] group-hover:text-[#FA4F09] transition-colors duration-500">-44</span>
          </h1>
          <span className="text-[10px] uppercase font-bold text-gray-400 tracking-[0.2em] -mt-0.5 ml-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-1 group-hover:translate-y-0">
            make it easy
          </span>
        </div>

        <div className="flex items-center gap-8">
          {/* Navigation Links */}
          <ul className="hidden md:flex font-medium items-center gap-1 bg-gray-50/50 p-1.5 rounded-full border border-gray-100/50">
            {user && user.role === "Recruiter" ? (
              <>
                <li>
                  <Link to={"/admin/jobs"} className="px-5 py-2 rounded-full text-sm text-gray-600 hover:text-[#6B3AC2] hover:bg-white hover:shadow-sm transition-all block">Jobs</Link>
                </li>
              </>
            ) : user && user.role === "HR" ? (
              <>
                <li>
                  <Link to={"/hr/dashboard"} className="px-5 py-2 rounded-full text-sm text-gray-600 hover:text-[#6B3AC2] hover:bg-white hover:shadow-sm transition-all block">Employees</Link>
                </li>
                <li>
                  <Link to={"/hr/create-announcement"} className="px-5 py-2 rounded-full text-sm text-gray-600 hover:text-[#6B3AC2] hover:bg-white hover:shadow-sm transition-all block">Post Notice</Link>
                </li>
                <li>
                  <Link to={"/hr/stats"} className="px-5 py-2 rounded-full text-sm text-gray-600 hover:text-[#6B3AC2] hover:bg-white hover:shadow-sm transition-all block">Stats</Link>
                </li>
                <li>
                  <Link to={"/hr/mental-health"} className="px-5 py-2 rounded-full text-sm text-gray-600 hover:text-[#6B3AC2] hover:bg-white hover:shadow-sm transition-all block">Mental Health</Link>
                </li>
                <li>
                  <Link to={"/hr/onboarding"} className="px-5 py-2 rounded-full text-sm text-gray-600 hover:text-[#6B3AC2] hover:bg-white hover:shadow-sm transition-all block">Onboarding</Link>
                </li>
              </>
            ) : user && user.role === "Student" ? (
              <>
                <li>
                  <Link to={"/Jobs"} className="px-5 py-2 rounded-full text-sm text-gray-600 hover:text-[#6B3AC2] hover:bg-white hover:shadow-sm transition-all block">Jobs</Link>
                </li>
                <li>
                  <Link to={"/Browse"} className="px-5 py-2 rounded-full text-sm text-gray-600 hover:text-[#6B3AC2] hover:bg-white hover:shadow-sm transition-all block">Browse</Link>
                </li>
              </>
            ) : (
              <>
                <li className="px-4 py-2 text-sm text-gray-400 italic cursor-default">Explore NH-44</li>
              </>
            )}
          </ul>

          {/* Auth Actions */}
          {!user ? (
            <div className="flex items-center gap-3">
              <Link to={"/login"}>
                <Button variant="ghost" className="text-gray-600 hover:text-[#6B3AC2] hover:bg-purple-50">Login</Button>
              </Link>
              <Link to={"/register"}>
                <Button className="bg-[#6B3AC2] hover:bg-[#5b30a6] text-white shadow-lg shadow-purple-200">
                  Get Started
                </Button>
              </Link>
            </div>
          ) : (
            <Popover>
              <PopoverTrigger asChild>
                <div className="relative group cursor-pointer">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#6B3AC2] to-[#FA4F09] rounded-full blur-[2px] opacity-75 group-hover:opacity-100 transition-opacity"></div>
                  <Avatar className="relative border-2 border-white shadow-md h-10 w-10 ring-2 ring-[#6B3AC2]/30 group-hover:ring-[#6B3AC2]/60 transition-all">
                    <AvatarImage
                      src={user?.profile?.profilePhoto}
                      alt="@shadcn"
                      className="object-cover"
                    />
                  </Avatar>
                </div>
              </PopoverTrigger>
              <PopoverContent className="w-80 p-0 border-gray-100 shadow-xl rounded-xl overflow-hidden mr-4">
                <div className="bg-gradient-to-br from-[#1a1a2e] to-[#16213e] p-6 text-white text-center">
                  <Avatar className="cursor-pointer h-20 w-20 mx-auto border-4 border-white/10 shadow-lg mb-3">
                    <AvatarImage
                      src={user?.profile?.profilePhoto}
                      alt="@shadcn"
                      className="object-cover"
                    />
                  </Avatar>
                  <h3 className="font-bold text-lg">{user?.fullname}</h3>
                  <p className="text-xs text-blue-200 uppercase tracking-wider font-semibold mt-1">{user?.role}</p>
                  <p className="text-sm text-gray-400 mt-2 line-clamp-2 px-2">{user?.profile?.bio || "No bio available"}</p>
                </div>

                <div className="p-2 bg-white">
                  {user && user.role === "Student" && (
                    <Link to={"/Profile"} className="flex w-full items-center gap-3 px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
                      <div className="p-2 bg-blue-50 text-blue-600 rounded-md">
                        <User2 size={16} />
                      </div>
                      View Profile
                    </Link>
                  )}

                  <button onClick={logoutHandler} className="flex w-full items-center gap-3 px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors w-full text-left">
                    <div className="p-2 bg-red-50 text-red-600 rounded-md">
                      <LogOut size={16} />
                    </div>
                    Sign Out
                  </button>
                </div>
              </PopoverContent>
            </Popover>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
