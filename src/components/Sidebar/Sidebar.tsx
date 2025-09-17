import {
  ArchiveBoxIcon,
  CheckBadgeIcon,
  HomeIcon,
  QueueListIcon,
} from "@heroicons/react/24/solid";
import styles from "./Sidebar.module.css";
import { useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();
  return (
    <div className={styles.sidebar}>
      <img src="/logo.png" alt="" />

      <section className={styles.navigationWrapper}>
        <div className={styles.navItem} onClick={() => navigate("/")}>
          <HomeIcon />
          <p>Dashboard</p>
        </div>
        <div className={styles.navItem} onClick={() => navigate("/attendance")}>
          <QueueListIcon />
          <p>Attendance</p>
        </div>
        <div
          className={styles.navItem}
          onClick={() => navigate("/eligibility")}
        >
          <CheckBadgeIcon />
          <p>Status</p>
        </div>
        {/* <div
          className={styles.navItem}
          onClick={() => navigate("?addStudentId=4")}
        >
          <ArchiveBoxIcon />
          <p>Trigger</p>
        </div> */}
      </section>
    </div>
  );
}
