import { toast } from "react-toastify";
import styles from "./Attendance.module.css";
import { useEffect, useState } from "react";

export default function Attendance() {
  const [attendance, setAttendance] = useState<any>([]);

  const [date, setDate] = useState<string>(
    new Date().toISOString().split("T")[0]
  );

  function dateStringToTimestamp(dateStr: string): number {
    // Create a Date object from the string
    const date = new Date(dateStr);

    // Return as timestamp (milliseconds since Jan 1, 1970)
    return date.getTime();
  }

  const fetchAndUpdateAttendance = async (date: string) => {
    try {
      const dateAsTimeStamp = dateStringToTimestamp(date);
      const res = await fetch(
        `https://fingerprint-attendance-qr45.onrender.com/api/attendance?date=${dateAsTimeStamp}`,
        {
          method: "GET",
        }
      );
      if (res.ok) {
        const payload = (await res.json()).attendance;
        setAttendance(payload);
        console.log(payload);
      } else {
        setAttendance([]);
        throw Error;
      }
    } catch (error) {
      console.error(error);
      setAttendance([]);
      toast.error("No Attendance Data");
    }
  };

  useEffect(() => {
    fetchAndUpdateAttendance(date);
  }, [date]);

  return (
    <div className={styles.attendance}>
      {" "}
      <div className={styles.heading}>
        <h3 className="fade-down">Attendance</h3>
        <p className="fade-right">Select date to preview attendance</p>
      </div>
      <div className={styles.main}>
        <div className={styles.title}>
          {/* <h3>Date: 13th October 2024</h3> */}
          {/* <CalendarIcon onClick={getDateChoice} /> */}
          <input
            type="date"
            className={styles.calendarInput}
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
        <div className={styles.tableHeading + " " + styles.tableContent}>
          <div className={styles.tableItem + " " + styles.tableSN}>S/N</div>
          <div className={styles.tableItem + " " + styles.tableImage}>
            Image
          </div>
          <div className={styles.tableItem + " " + styles.tableName}>Name</div>
          <div className={styles.tableItem + " " + styles.tableMatric}>
            Matric Number
          </div>
          <div className={styles.tableItem + " " + styles.tableDate}>
            Capture Time
          </div>
        </div>
        <div className={styles.tableValueWrapper}>
          {attendance.map((data: any, index: number) => (
            <div className={styles.tableValue + " " + styles.tableContent}>
              <div className={styles.tableItem + " " + styles.tableSN}>
                {index + 1}
              </div>
              <div className={styles.tableItem + " " + styles.tableImage}>
                <img src={data.image} alt="/student" />
              </div>
              <div className={styles.tableItem + " " + styles.tableName}>
                {data.name}
              </div>
              <div className={styles.tableItem + " " + styles.tableMatric}>
                {data.matric}
              </div>
              <div className={styles.tableItem + " " + styles.tableDate}>
                {data.time}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
