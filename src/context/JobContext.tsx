import React, { createContext, useState } from "react";
import { Job } from "../types/job";
import Toast from "react-native-toast-message";

interface JobContextType {
  savedJobs: Job[];
  appliedJobs: Job[];
  saveJob: (job: Job) => void;
  removeJob: (id: string) => void;
  addAppliedJob: (job: Job) => void;
  removeAppliedJob: (id: string) => void;
}

export const JobContext = createContext<JobContextType>(
  {} as JobContextType
);

export const JobProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [savedJobs, setSavedJobs] = useState<Job[]>([]);
  const [appliedJobs, setAppliedJobs] = useState<Job[]>([]);

  const saveJob = (job: Job) => {
    const exists = savedJobs.find(j => j.id === job.id);
    if (exists) {
      Toast.show({ type: "info", text1: "Job already saved" });
      return;
    }
    setSavedJobs(prev => [...prev, job]);
    Toast.show({ type: "success", text1: "Job saved successfully" });
  };

  const removeJob = (id: string) => {
    setSavedJobs(prev => prev.filter(job => job.id !== id));
    Toast.show({ type: "success", text1: "Job removed" });
  };

  const addAppliedJob = (job: Job) => {
    const exists = appliedJobs.some(applied => applied.id === job.id);
    if (exists) {
      Toast.show({ type: "info", text1: "Application already submitted" });
      return;
    }
    setAppliedJobs(prev => [job, ...prev]);
  };

  const removeAppliedJob = (id: string) => {
    setAppliedJobs(prev => prev.filter(job => job.id !== id));
    Toast.show({ type: "success", text1: "Application deleted" });
  };

  return (
    <JobContext.Provider
      value={{ savedJobs, appliedJobs, saveJob, removeJob, addAppliedJob, removeAppliedJob }}
    >
      {children}
    </JobContext.Provider>
  );
};
