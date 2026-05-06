import React, { useState } from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { MoreHorizontal, Calendar, Clock } from "lucide-react";
import { useSelector } from "react-redux";
import { toast } from "sonner";
import axios from "axios";
import { APPLICATION_API_ENDPOINT } from "@/utils/data";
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
import { Label } from "../ui/label";
import { Input } from "../ui/input";

const shortlistingStatus = ["Accepted", "Rejected"];

const ApplicantsTable = () => {
  const { applicants } = useSelector((store) => store.application);
  const [selectedApplicant, setSelectedApplicant] = useState(null);
  const [isScheduleOpen, setIsScheduleOpen] = useState(false);
  const [slots, setSlots] = useState([{ date: "", time: "" }]);
  const [loading, setLoading] = useState(false);

  const statusHandler = async (status, id) => {
    try {
      axios.defaults.withCredentials = true;
      const res = await axios.post(
        `${APPLICATION_API_ENDPOINT}/status/${id}/update`,
        { status }
      );
      if (res.data.success) {
        toast.success(res.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Error updating status");
    }
  };

  const handleAddSlot = () => {
    setSlots([...slots, { date: "", time: "" }]);
  };

  const handleSlotChange = (index, field, value) => {
    const newSlots = [...slots];
    newSlots[index][field] = value;
    setSlots(newSlots);
  };

  const handleScheduleSubmit = async () => {
    // Validate slots
    const validSlots = slots.filter(s => s.date && s.time).map(s => new Date(`${s.date}T${s.time}`));

    if (validSlots.length === 0) {
      toast.error("Please add at least one valid slot");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(
        `${APPLICATION_API_ENDPOINT}/schedule/recruiter/${selectedApplicant._id}`,
        { slots: validSlots },
        { withCredentials: true }
      );
      if (res.data.success) {
        toast.success(res.data.message);
        setIsScheduleOpen(false);
        setSlots([{ date: "", time: "" }]);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to schedule");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Table>
        <TableCaption>A list of your recent applied user</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>FullName</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Contact</TableHead>
            <TableHead>Resume</TableHead>
            <TableHead>Date</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {applicants &&
            applicants?.applications?.map((item) => (
              <tr key={item._id}>
                <TableCell>{item?.applicant?.fullname}</TableCell>
                <TableCell>{item?.applicant?.email}</TableCell>
                <TableCell>{item?.applicant?.phoneNumber}</TableCell>
                <TableCell>
                  {item.applicant?.profile?.resume ? (
                    <a
                      className="text-blue-600 cursor-pointer"
                      href={item?.applicant?.profile?.resume}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Download
                    </a>
                  ) : (
                    <span>NA</span>
                  )}
                </TableCell>
                <TableCell>{item?.createdAt.split("T")[0]}</TableCell>
                <TableCell className="float-right cursor-pointer flex items-center gap-2">
                  {/* Schedule Interview Button for Accepted Candidates */}
                  {item.status === 'accepted' && (
                    <Button
                      size="icon"
                      variant="outline"
                      onClick={() => {
                        setSelectedApplicant(item);
                        setIsScheduleOpen(true);
                      }}
                      title="Schedule Interview"
                    >
                      <Calendar className="w-4 h-4 text-blue-600" />
                    </Button>
                  )}

                  <Popover>
                    <PopoverTrigger>
                      <MoreHorizontal />
                    </PopoverTrigger>
                    <PopoverContent className="w-32">
                      {shortlistingStatus.map((status, index) => {
                        return (
                          <div
                            onClick={() => statusHandler(status, item?._id)}
                            key={index}
                            className="flex w-fit items-center my-2 cursor-pointer"
                          >
                            <input
                              type="radio"
                              name="shortlistingStatus"
                              value={status}
                              checked={item.status === status.toLowerCase()}
                              readOnly
                            />{" "}
                            {status}
                          </div>
                        );
                      })}
                    </PopoverContent>
                  </Popover>
                </TableCell>
              </tr>
            ))}
        </TableBody>
      </Table>

      {/* Schedule Interview Dialog */}
      <Dialog open={isScheduleOpen} onOpenChange={setIsScheduleOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Schedule Interview</DialogTitle>
            <DialogDescription>
              Propose available time slots for {selectedApplicant?.applicant?.fullname}. The candidate will select one.
            </DialogDescription>
          </DialogHeader>

          <div className="py-4 space-y-4">
            {slots.map((slot, index) => (
              <div key={index} className="flex gap-2 items-end">
                <div className="flex-1">
                  <Label>Date</Label>
                  <Input
                    type="date"
                    value={slot.date}
                    onChange={(e) => handleSlotChange(index, 'date', e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div className="flex-1">
                  <Label>Time</Label>
                  <Input
                    type="time"
                    value={slot.time}
                    onChange={(e) => handleSlotChange(index, 'time', e.target.value)}
                  />
                </div>
              </div>
            ))}
            <Button variant="outline" size="sm" onClick={handleAddSlot} className="w-full mt-2">
              + Add Another Slot
            </Button>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsScheduleOpen(false)}>Cancel</Button>
            <Button onClick={handleScheduleSubmit} disabled={loading}>
              {loading ? "Sending..." : "Send Slots"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ApplicantsTable;
