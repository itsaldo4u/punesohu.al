// src/context/EmployerContext.tsx - Enhanced Debug Version
import React, { createContext, useContext, useState, useEffect } from "react";
import {
  getAllJobs,
  type JobOffer,
  type EmployerApplication,
} from "../api/jobApi";
import { useAuth } from "../context/AuthContext";

interface EmployerContextType {
  jobs: JobOffer[];
  applications: EmployerApplication[];
  loading: boolean;
  refetch: () => void;
}

const EmployerContext = createContext<EmployerContextType | undefined>(
  undefined
);

export const EmployerProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { user } = useAuth();
  const [jobs, setJobs] = useState<JobOffer[]>([]);
  const [applications, setApplications] = useState<EmployerApplication[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    if (!user || user.userType !== "employer") {
      setJobs([]);
      setApplications([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);

      // Merr të gjitha ofertat dhe aplikimet
      const allJobs = await getAllJobs();
      const allApps = await fetchEmployerApplications().catch(() => []);

      console.log("========================================");
      console.log("🔍 EMPLOYER CONTEXT DEBUG:");
      console.log("User ID:", user.id);
      console.log("User ID (as string):", String(user.id));
      console.log("User Email:", user.email);
      console.log("Total Jobs in DB:", allJobs.length);
      console.log("========================================");

      // Filtro ofertat - me më shumë debug
      const myJobs = allJobs.filter((job) => {
        const jobEmployerIdStr = String(job.employerId || "");
        const userIdStr = String(user.id);
        const jobEmail = (job.employerEmail || "").toLowerCase();
        const userEmail = (user.email || "").toLowerCase();

        const matchesId = jobEmployerIdStr === userIdStr;
        const matchesEmail = jobEmail === userEmail;

        console.log(`📋 Job "${job.title}" (ID: ${job.id}):`, {
          jobEmployerId: job.employerId,
          jobEmployerIdStr,
          userIdStr,
          matchesId,
          jobEmployerEmail: job.employerEmail,
          userEmail: user.email,
          matchesEmail,
          MATCH: matchesId || matchesEmail,
        });

        return matchesId || matchesEmail;
      });

      console.log("========================================");
      console.log("✅ My Jobs (filtered):", myJobs.length);
      console.log("========================================");

      setJobs(myJobs);

      // Filtro aplikacionet
      const myApplications = allApps.filter((app) =>
        myJobs.some((job) => String(job.id) === String(app.jobId))
      );

      setApplications(myApplications);
    } catch (err) {
      console.error("❌ Gabim total në EmployerContext:", err);
      setJobs([]);
      setApplications([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [user]);

  const fetchEmployerApplications = async (): Promise<
    EmployerApplication[]
  > => {
    try {
      const res = await fetch("http://localhost:5000/applications");
      if (!res.ok) {
        console.warn("⚠️ Nuk u gjetën aplikime – kthehet array bosh");
        return [];
      }
      return await res.json();
    } catch (err) {
      console.error("❌ Gabim në fetch të aplikimeve:", err);
      return [];
    }
  };

  return (
    <EmployerContext.Provider
      value={{ jobs, applications, loading, refetch: loadData }}
    >
      {children}
    </EmployerContext.Provider>
  );
};

export const useEmployer = (): EmployerContextType => {
  const context = useContext(EmployerContext);
  if (!context) {
    throw new Error("useEmployer must be used within EmployerProvider");
  }
  return context;
};
