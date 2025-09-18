import { useEffect, useState } from "react";
import styles from "./Eligibility.module.css";
import { toast } from "react-toastify";

interface Student {
  name: string;
  matric: string;
  percentageAttendance: number;
  image: string;
}

export default function Eligibility() {
  const [eligibleStudents, setEligibleStudents] = useState<Student[]>([]);

  useEffect(() => {
    const fetchEligibleStudents = async () => {
      try {
        const res = await fetch(
          "https://fingerprint-attendance-qr45.onrender.com/api/eligibility"
        );
        if (!res.ok) throw new Error("Failed to fetch data");
        const data: Student[] = (await res.json()).eligibility;
        setEligibleStudents(data);
      } catch (err: any) {
        console.error(err);
        toast.error("Error fetching students");
      } finally {
      }
    };

    fetchEligibleStudents();
  }, []);

  return (
    <div className={styles.eligibility}>
      <div className={styles.heading}>
        <h3 className="fade-down">Eligibility</h3>
        <p className="fade-right">View students and their eligibility</p>
      </div>

      <div className={styles.main + " fade-up"}>
        {eligibleStudents.length > 0 ? (
          eligibleStudents.map((student, index) => (
            <div key={index} className={styles.studentItem}>
              <p className={styles.serial}>{index + 1}.</p>
              <img src={student.image} alt={student.name} />
              <p className={styles.name}>{student.name}</p>
              <p className={styles.matric}>{student.matric}</p>
              <p className={styles.percentageAttendance}>
                {student.percentageAttendance}%
              </p>
            </div>
          ))
        ) : (
          <p>No students found</p>
        )}
      </div>
    </div>
  );
}
