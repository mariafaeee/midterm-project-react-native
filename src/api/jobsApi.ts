import uuid from "react-native-uuid";
import { Job } from "../types/job";

interface EmplloJob {
  guid?: string;
  title?: string;
  companyName?: string;
  mainCategory?: string;
  minSalary?: number | null;
  maxSalary?: number | null;
  currency?: string;
  locations?: string[];
  tags?: string[];
  description?: string;
}

interface EmplloResponse {
  jobs?: EmplloJob[];
}

const formatSalary = (
  minSalary: number | null | undefined,
  maxSalary: number | null | undefined,
  currency?: string
): string => {
  if (minSalary == null && maxSalary == null) {
    return "Not specified";
  }

  const code = currency || "USD";

  if (minSalary != null && maxSalary != null) {
    return `${code} ${minSalary.toLocaleString()} - ${maxSalary.toLocaleString()}`;
  }

  if (minSalary != null) {
    return `${code} ${minSalary.toLocaleString()}+`;
  }

  return `${code} ${maxSalary!.toLocaleString()}`;
};

export const fetchJobs = async (): Promise<Job[]> => {
  const response = await fetch("https://empllo.com/api/v1");

  if (!response.ok) {
    throw new Error("Failed to fetch jobs");
  }

  const data: EmplloResponse = await response.json();
  const jobs = data.jobs || [];

  return jobs.map(job => {
    return {
      id: uuid.v4().toString(),
      title: job.title || "Untitled Role",
      company: job.companyName || "Unknown Company",
      salary: formatSalary(job.minSalary, job.maxSalary, job.currency),
      location: job.locations?.join(", ") || "Remote",
      description: job.description || "",
      mainCategory: job.mainCategory || "",
      tags: job.tags || []
    };
  });
};
