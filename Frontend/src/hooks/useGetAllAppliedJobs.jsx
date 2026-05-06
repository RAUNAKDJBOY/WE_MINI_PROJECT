import { setAllAppliedJobs } from "@/redux/jobSlice";
import { APPLICATION_API_ENDPOINT } from "@/utils/data";
import axios from "axios";
import { useEffect } from "react";
import { useDispatch } from "react-redux";

const useGetAppliedJobs = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    const fetchAppliedJobs = async () => {
      try {
        const res = await axios.get(`${APPLICATION_API_ENDPOINT}/get`, {
          withCredentials: true,
        });
        console.log("useGetAllAppliedJobs: API Response:", res.data); // DEBUG LOG
        if (res.data.success) {
          console.log("useGetAllAppliedJobs: Dispatching setAllAppliedJobs", res.data.application); // DEBUG LOG
          dispatch(setAllAppliedJobs(res.data.application));
        }
      } catch (error) {
        console.error("useGetAllAppliedJobs: Error", error); // DEBUG LOG
      }
    };
    fetchAppliedJobs();
  }, [dispatch]);
  return null;
};

export default useGetAppliedJobs;
