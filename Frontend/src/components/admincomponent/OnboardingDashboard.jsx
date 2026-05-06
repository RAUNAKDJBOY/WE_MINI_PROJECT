import React, { useEffect, useState } from "react";
import Navbar from "../components_lite/Navbar";
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "../ui/table";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { APPLICATION_API_ENDPOINT } from "@/utils/data";
import axios from "axios";
import { toast } from "sonner";
import { Loader2, Check, X, FileText } from "lucide-react";

const OnboardingDashboard = () => {
    const [candidates, setCandidates] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchOnboardingApplications = async () => {
        try {
            setLoading(true);
            const res = await axios.get(
                `${APPLICATION_API_ENDPOINT}/onboarding/applications`,
                { withCredentials: true }
            );
            if (res.data.success) {
                setCandidates(res.data.applications);
            }
        } catch (error) {
            console.error(error);
            // toast.error("Failed to fetch onboarding applications");
        } finally {
            setLoading(false);
        }
    };

    const updateDocumentStatus = async (applicationId, documentId, status) => {
        try {
            const res = await axios.post(
                `${APPLICATION_API_ENDPOINT}/onboarding/${applicationId}/document/${documentId}/update`,
                { status },
                { withCredentials: true }
            );
            if (res.data.success) {
                toast.success(`Document ${status}`);
                fetchOnboardingApplications(); // Refresh data
            }
        } catch (error) {
            console.error(error);
            toast.error("Failed to update document status");
        }
    };

    useEffect(() => {
        fetchOnboardingApplications();
    }, []);

    return (
        <div className="bg-gray-50 min-h-screen">
            <Navbar />
            <div className="max-w-7xl mx-auto my-10 px-4">
                <h1 className="text-3xl font-bold mb-6 text-gray-800">
                    Onboarding Management
                </h1>
                <div className="bg-white rounded-lg shadow p-6">
                    <Table>
                        <TableCaption>Accepted Candidates Onboarding Status</TableCaption>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Candidate Name</TableHead>
                                <TableHead>Job Title</TableHead>
                                <TableHead>Onboarding Status</TableHead>
                                <TableHead>Documents</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {loading ? (
                                <TableRow>
                                    <TableCell colSpan={4} className="text-center py-10">
                                        <Loader2 className="animate-spin h-8 w-8 mx-auto" />
                                    </TableCell>
                                </TableRow>
                            ) : candidates.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={4} className="text-center py-10">
                                        No accepted candidates found.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                candidates.map((app) => (
                                    <TableRow key={app._id} className="align-top">
                                        <TableCell className="font-medium">
                                            {app.applicant?.fullname}
                                        </TableCell>
                                        <TableCell>{app.job?.title}</TableCell>
                                        <TableCell>
                                            <Badge
                                                className={`${app.onboarding?.status === "completed"
                                                        ? "bg-green-600"
                                                        : app.onboarding?.status === "in-progress"
                                                            ? "bg-yellow-500"
                                                            : "bg-gray-500"
                                                    }`}
                                            >
                                                {app.onboarding?.status || "Pending"}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>
                                            {app.onboarding?.documents?.length > 0 ? (
                                                <div className="space-y-4">
                                                    {app.onboarding.documents.map((doc) => (
                                                        <div
                                                            key={doc._id}
                                                            className="border p-2 rounded flex flex-col gap-2"
                                                        >
                                                            <div className="flex items-center justify-between">
                                                                <span className="font-semibold text-sm">
                                                                    {doc.name}
                                                                </span>
                                                                <Badge variant="outline">{doc.status}</Badge>
                                                            </div>
                                                            <div className="flex items-center gap-2">
                                                                <a
                                                                    href={doc.url}
                                                                    target="_blank"
                                                                    rel="noreferrer"
                                                                    className="text-blue-600 hover:underline text-sm flex items-center gap-1"
                                                                >
                                                                    <FileText className="h-4 w-4" /> View File
                                                                </a>
                                                            </div>
                                                            {doc.status !== "accepted" && (
                                                                <div className="flex gap-2 mt-1">
                                                                    <Button
                                                                        size="sm"
                                                                        className="h-7 bg-green-600 hover:bg-green-700"
                                                                        onClick={() =>
                                                                            updateDocumentStatus(
                                                                                app._id,
                                                                                doc._id,
                                                                                "accepted"
                                                                            )
                                                                        }
                                                                    >
                                                                        <Check className="h-4 w-4" /> Accept
                                                                    </Button>
                                                                    <Button
                                                                        size="sm"
                                                                        variant="destructive"
                                                                        className="h-7"
                                                                        onClick={() =>
                                                                            updateDocumentStatus(
                                                                                app._id,
                                                                                doc._id,
                                                                                "rejected"
                                                                            )
                                                                        }
                                                                    >
                                                                        <X className="h-4 w-4" /> Reject
                                                                    </Button>
                                                                </div>
                                                            )}
                                                        </div>
                                                    ))}
                                                </div>
                                            ) : (
                                                <span className="text-gray-500 text-sm">
                                                    No documents uploaded yet.
                                                </span>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </div>
            </div>
        </div>
    );
};

export default OnboardingDashboard;
