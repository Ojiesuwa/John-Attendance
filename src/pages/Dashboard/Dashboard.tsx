import { useEffect, useState } from "react";
import styles from "./Dashboard.module.css";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { toast } from "react-toastify";
import { type QuickStats } from "../../models/QuickStats";
import type { GraphData } from "../../models/GraphData";

export default function Dashboard() {
  const [quickStats, setQuickStats] = useState<QuickStats | null>({
    numberOfStudents: 0,
    numberOfAttendance: 0,
    numberOfEligibleStudents: 0,
  });

  const [graphData, setGraphData] = useState<GraphData[] | null>([
    { name: "17th September", value: 200 },
    { name: "18th September", value: 300 },
    { name: "19th September", value: 100 },
    { name: "20th September", value: 50 },
  ]);

  const fetchQuickStats = async () => {
    try {
      const res = await fetch(
        "https://fingerprint-attendance-qr45.onrender.com/api/quickstats",
        {
          method: "GET",
        }
      );

      if (res.ok) {
        const payload = (await res.json()) as unknown as QuickStats;
        console.log(payload);

        setQuickStats(payload);
      }
    } catch (error) {
      console.error(error);
      toast.error("Error fetching stats");
    }
  };

  const fetchGraphData = async () => {
    try {
      const res = await fetch(
        "https://fingerprint-attendance-qr45.onrender.com/api/graphData",
        {
          method: "GET",
        }
      );

      if (res.ok) {
        const payload = (await res.json()).data as unknown as GraphData[];
        console.log(payload);
        setGraphData(payload);
      }
    } catch (error) {
      console.error(error);
      toast.error("Error fetching stats");
    }
  };

  useEffect(() => {
    fetchGraphData();
    fetchQuickStats();
  }, []);

  return (
    <div className={styles.dashboard}>
      <div className={styles.heading}>
        <h3 className="fade-down">Dashboard</h3>
        <p className="fade-right">Welcome to the attendance dashboard</p>
      </div>
      <div className={styles.main}>
        <div className={styles.statPreview}>
          <div className={styles.statItem + " fade"}>
            <p className={styles.statTitle}>Number of Students</p>
            <p className={styles.statValue}>{quickStats?.numberOfStudents}</p>
          </div>
          <div className={styles.statItem + " fade"}>
            <p className={styles.statTitle}>Available Attendance</p>
            <p className={styles.statValue}>{quickStats?.numberOfAttendance}</p>
          </div>
          <div className={styles.statItem + " fade"}>
            <p className={styles.statTitle}>Eligible Students</p>
            <p className={styles.statValue}>
              {quickStats?.numberOfEligibleStudents}
            </p>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={350} className={"fade-up"}>
          <LineChart data={graphData ?? []}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#2563eb"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
