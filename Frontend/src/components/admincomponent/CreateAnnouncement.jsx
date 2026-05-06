
import React, { useState } from "react";
import Navbar from "../components_lite/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "../ui/select"; // Assuming you have shadcn Select
import { Textarea } from "../ui/textarea"; // Assuming textarea
import axios from "axios";
import { ANNOUNCEMENT_API_ENDPOINT } from "@/utils/data";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";

// NOTE: You might need to add ANNOUNCEMENT_API_ENDPOINT to your utils/data.js manually if it doesn't exist.
// Assuming it will be `${HOST}/api/announcement`

const CreateAnnouncement = () => {
    const [input, setInput] = useState({
        title: "",
        content: "",
        type: "Announcement",
        file: null
    });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    };

    const handleTypeChange = (value) => {
        setInput({ ...input, type: value });
    }

    const fileChangeHandler = (e) => {
        const file = e.target.files?.[0];
        setInput({ ...input, file });
    };

    const submitHandler = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("title", input.title);
        if (input.content) formData.append("content", input.content);
        if (input.file) formData.append("file", input.file);
        formData.append("type", input.type);

        try {
            setLoading(true);
            const res = await axios.post(`${ANNOUNCEMENT_API_ENDPOINT}/create`, formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
                withCredentials: true,
            });

            if (res.data.success) {
                toast.success(res.data.message);
                navigate("/hr/dashboard"); // Or stay here? Navigate for now.
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    const [announcements, setAnnouncements] = useState([]);

    // Fetch announcements on mount
    React.useEffect(() => {
        fetchAnnouncements();
    }, []);

    const fetchAnnouncements = async () => {
        try {
            const res = await axios.get(`${ANNOUNCEMENT_API_ENDPOINT}/get`);
            if (res.data.success) {
                setAnnouncements(res.data.announcements);
            }
        } catch (error) {
            console.log(error);
        }
    };

    const deleteHandler = async (id) => {
        try {
            const res = await axios.delete(`${ANNOUNCEMENT_API_ENDPOINT}/delete/${id}`, { withCredentials: true });
            if (res.data.success) {
                toast.success(res.data.message);
                fetchAnnouncements(); // Refresh list
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message || "Failed to delete");
        }
    };

    return (
        <div>
            <Navbar />
            <div className="flex flex-col items-center justify-center w-screen my-5 gap-8">
                <form onSubmit={submitHandler} className="p-8 max-w-4xl w-full border border-gray-200 shadow-lg rounded-md bg-white">
                    <h1 className="font-bold text-2xl mb-5 text-[#6B3AC2]">Create {input.type}</h1>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <Label>Title</Label>
                            <Input
                                type="text"
                                name="title"
                                value={input.title}
                                onChange={changeEventHandler}
                                placeholder="Enter title (e.g., Town Hall Q1)"
                                className="focus-visible:ring-offset-0 focus-visible:ring-0 my-1"
                            />
                        </div>

                        <div>
                            <Label>Type</Label>
                            <select
                                name="type"
                                value={input.type}
                                onChange={(e) => handleTypeChange(e.target.value)}
                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 my-1"
                            >
                                <option value="Announcement">Announcement</option>
                                <option value="Notice">Notice</option>
                            </select>
                        </div>

                        <div className="col-span-2">
                            <Label>Content / Message</Label>
                            <Textarea
                                name="content"
                                value={input.content}
                                onChange={changeEventHandler}
                                placeholder="Write your message here..."
                                className="focus-visible:ring-offset-0 focus-visible:ring-0 my-1 min-h-[150px]"
                            />
                        </div>

                        <div className="col-span-2">
                            <Label>Upload Document (PDF/Image - Optional)</Label>
                            <Input
                                accept="application/pdf, image/*"
                                type="file"
                                onChange={fileChangeHandler}
                                className="focus-visible:ring-offset-0 focus-visible:ring-0 my-1 cursor-pointer"
                            />
                        </div>

                    </div>
                    {loading ? (
                        <Button className="w-full my-4 bg-[#6B3AC2]">
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please wait
                        </Button>
                    ) : (
                        <Button type="submit" className="w-full my-4 bg-[#6B3AC2] hover:bg-[#5b30a6]">
                            Post {input.type}
                        </Button>
                    )}
                </form>

                {/* Manage Existing Posts */}
                <div className="max-w-4xl w-full">
                    <h2 className="text-xl font-bold mb-4 text-gray-800">Manage Notices & Announcements</h2>
                    <div className="bg-white rounded-lg shadow border border-gray-100 divide-y">
                        {announcements.length > 0 ? (
                            announcements.map((item) => (
                                <div key={item._id} className="p-4 flex justify-between items-center hover:bg-gray-50">
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${item.type === 'Notice' ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'}`}>
                                                {item.type}
                                            </span>
                                            <span className="text-xs text-gray-400">{new Date(item.createdAt).toLocaleDateString()}</span>
                                        </div>
                                        <h3 className="font-semibold text-gray-800">{item.title}</h3>
                                        {item.fileUrl && <span className="text-xs text-green-600">Attachment present</span>}
                                    </div>
                                    <Button
                                        onClick={() => deleteHandler(item._id)}
                                        variant="destructive"
                                        size="sm"
                                        className="bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700 border border-red-200"
                                    >
                                        Delete
                                    </Button>
                                </div>
                            ))
                        ) : (
                            <p className="p-6 text-center text-gray-500">No active posts found.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CreateAnnouncement;
