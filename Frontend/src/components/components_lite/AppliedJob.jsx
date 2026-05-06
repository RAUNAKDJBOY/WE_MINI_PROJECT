import React, { useState } from "react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { useSelector } from "react-redux";
import { toast } from "sonner";
import axios from "axios";
import { APPLICATION_API_ENDPOINT } from "@/utils/data";
import { Loader2, CalendarCheck, Clock, CheckCircle } from "lucide-react";

const AppliedJob = () => {
  const { allAppliedJobs } = useSelector((store) => store.job);
  console.log("AppliedJob Render: allAppliedJobs from Redux:", allAppliedJobs); // DEBUG LOG
  const [selectedJob, setSelectedJob] = useState(null);
  const [open, setOpen] = useState(false);
  const [isInterviewOpen, setIsInterviewOpen] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleRefresh = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${APPLICATION_API_ENDPOINT}/get`, {
        withCredentials: true,
      });
      console.log("Manual Refresh Response:", res.data); // DEBUG LOG
      if (res.data.success) {
        // dispatch(setAllAppliedJobs(res.data.application)); // If using dispatch
        // For now, let's just reload the page or trigger the hook? 
        // Better to dispatch if we have access, but we need to import useDispatch and action.
        window.location.reload();
      }
    } catch (error) {
      console.error("Refresh Error:", error);
      toast.error("Failed to refresh");
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async (docNameArgument) => {
    if (!file) {
      toast.error("Please select a file.");
      return;
    }

    const formData = new FormData();
    formData.append("name", docNameArgument);
    formData.append("file", file);

    try {
      setLoading(true);
      const res = await axios.post(
        `${APPLICATION_API_ENDPOINT}/onboarding/${selectedJob._id}/upload`,
        formData,
        {
          headers: { 'Content-Type': 'multipart/form-data' },
          withCredentials: true
        }
      );
      if (res.data.success) {
        toast.success(res.data.message);
        // setOpen(false); // Keep open to upload more docs
        handleRefresh(); // Refresh to show updated status
        setFile(null);
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Failed to upload document");
    } finally {
      setLoading(false);
    }
  };

  const handleInterviewConfirm = async () => {
    if (!selectedSlot) {
      toast.error("Please select a time slot");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(
        `${APPLICATION_API_ENDPOINT}/schedule/applicant/${selectedJob._id}`,
        { slots: [selectedSlot] }, // Sending as array as per controller expectation
        { withCredentials: true }
      );
      if (res.data.success) {
        toast.success(res.data.message);
        setIsInterviewOpen(false);
        handleRefresh();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to confirm interview");
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  // Check if all required onboarding documents are verified
  const requiredDocs = ["Pan Card", "10th Marksheet", "12th Marksheet", "Degree Certificate"];

  const isOnboardingComplete = (appliedJob) => {
    if (!appliedJob?.onboarding?.documents) return false;
    const docs = appliedJob.onboarding.documents;
    return requiredDocs.every(docName => {
      const doc = docs.find(d => d.name === docName);
      return doc && doc.status === 'accepted';
    });
  };

  return (
    <div>
      <div className="flex justify-end mb-4">
        <Button onClick={handleRefresh} variant="outline" size="sm" className="gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 12a9 9 0 11-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
            <path d="M21 3v5h-5" />
          </svg>
          Refresh Status
        </Button>
      </div>

      {allAppliedJobs.length <= 0 ? (
        <div className="text-center py-12 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl border border-gray-200">
          <div className="w-16 h-16 mx-auto mb-4 bg-gray-200 rounded-full flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <p className="text-gray-500 font-medium">You have not applied to any job yet.</p>
          <p className="text-gray-400 text-sm mt-1">Start exploring opportunities!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {allAppliedJobs.map((appliedJob) => (
            <div
              key={appliedJob._id}
              className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-all duration-200 hover:border-gray-300"
            >
              {/* Header with Status Badge */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 text-lg leading-tight">
                    {appliedJob.job?.title}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1 flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    Applied on {appliedJob?.createdAt.split("T")[0]}
                  </p>
                </div>
                <Badge
                  className={`ml-2 capitalize ${appliedJob?.status === "rejected"
                    ? "bg-red-100 text-red-700 border border-red-200"
                    : appliedJob?.status === "accepted"
                      ? "bg-green-100 text-green-700 border border-green-200"
                      : "bg-gray-100 text-gray-700 border border-gray-200"
                    }`}
                >
                  {appliedJob?.status}
                </Badge>
              </div>

              {/* Interview Status */}
              {appliedJob.interviewSchedule?.status === 'scheduled' && (
                <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-100">
                  <div className="flex items-center gap-2 text-blue-700">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm font-medium">Interview Scheduled</span>
                  </div>
                  <p className="text-sm text-blue-600 mt-1">
                    {new Date(appliedJob.interviewSchedule.finalizedDate).toLocaleString()}
                  </p>
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-100">
                {appliedJob.interviewSchedule?.status === 'slots_sent' && (
                  <Button
                    size="sm"
                    className="bg-purple-600 hover:bg-purple-700 flex-1"
                    onClick={() => {
                      setSelectedJob(appliedJob);
                      setIsInterviewOpen(true);
                    }}
                  >
                    <CalendarCheck className="w-4 h-4 mr-1" />
                    Select Slot
                  </Button>
                )}

                {appliedJob.status === "accepted" && (
                  isOnboardingComplete(appliedJob) ? (
                    <div className="flex items-center gap-2 bg-gradient-to-r from-green-50 to-emerald-50 text-green-700 px-4 py-2 rounded-lg border border-green-200 flex-1 justify-center">
                      <CheckCircle className="w-5 h-5" />
                      <span className="font-semibold">Onboarding Completed</span>
                    </div>
                  ) : (
                    <Button
                      size="sm"
                      className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 flex-1"
                      onClick={() => {
                        setSelectedJob(appliedJob);
                        setOpen(true);
                      }}
                    >
                      Start Onboarding
                    </Button>
                  )
                )}

                {!appliedJob.interviewSchedule?.status && appliedJob.status !== "accepted" && appliedJob.status !== "rejected" && (
                  <span className="text-sm text-gray-400 italic">Awaiting response...</span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Onboarding Dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Onboarding Documents</DialogTitle>
            <DialogDescription>
              Please upload the required documents. Accepted formats: JPG, PNG, PDF.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            {["Pan Card", "10th Marksheet", "12th Marksheet", "Degree Certificate"].map((docName) => {
              const existingDoc = selectedJob?.onboarding?.documents?.find(d => d.name === docName);
              return (
                <div key={docName} className="grid grid-cols-4 items-center gap-4 border-b pb-4">
                  <Label className="text-right font-semibold">{docName}</Label>

                  {existingDoc ? (
                    <div className="col-span-3 flex items-center justify-between">
                      <span className="text-sm text-gray-600 truncate max-w-[150px]">
                        <a href={existingDoc.url} target="_blank" className="text-blue-600 hover:underline">View Uploaded</a>
                      </span>
                      <Badge className={
                        existingDoc.status === 'accepted' ? 'bg-green-600' :
                          existingDoc.status === 'rejected' ? 'bg-red-600' : 'bg-yellow-500'
                      }>{existingDoc.status}</Badge>
                    </div>
                  ) : (
                    <div className="col-span-3 flex items-center gap-2">
                      <Input
                        type="file"
                        accept="image/*,application/pdf"
                        onChange={(e) => setFile(e.target.files?.[0])}
                      />
                      <Button
                        size="sm"
                        onClick={() => handleUpload(docName)}
                        disabled={loading || !file}
                      >
                        {loading ? <Loader2 className="animate-spin h-4 w-4" /> : "Upload"}
                      </Button>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Interview Scheduling Dialog */}
      <Dialog open={isInterviewOpen} onOpenChange={setIsInterviewOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Select Interview Slot</DialogTitle>
            <DialogDescription>
              The recruiter has proposed the following times. Please select one that works for you.
            </DialogDescription>
          </DialogHeader>

          <div className="py-4 space-y-3">
            {selectedJob?.interviewSchedule?.recruiterSlots?.map((slot, index) => (
              <div
                key={index}
                className={`p-4 border rounded-lg cursor-pointer transition-all hover:bg-gray-50 flex items-center justify-between ${selectedSlot === slot ? 'border-blue-600 bg-blue-50' : 'border-gray-200'}`}
                onClick={() => setSelectedSlot(slot)}
              >
                <div className="flex items-center gap-3">
                  <CalendarCheck className={`w-5 h-5 ${selectedSlot === slot ? 'text-blue-600' : 'text-gray-400'}`} />
                  <span className="font-medium text-gray-700">{formatDate(slot)}</span>
                </div>
                {selectedSlot === slot && <CheckCircle className="w-5 h-5 text-blue-600" />}
              </div>
            ))}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsInterviewOpen(false)}>Cancel</Button>
            <Button onClick={handleInterviewConfirm} disabled={loading || !selectedSlot}>
              {loading ? "Confirming..." : "Confirm Schedule"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AppliedJob;
