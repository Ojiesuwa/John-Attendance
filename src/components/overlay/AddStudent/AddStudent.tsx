import { XIcon } from "lucide-react";
import styles from "./AddStudent.module.css";
import { useState, useRef, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";

export default function AddStudent() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [studentId, setStudentId] = useState<number | null>(null);

  // States
  const [name, setName] = useState("");
  const [matric, setMatric] = useState("");
  const [preview, setPreview] = useState("/unknown.png"); // Preview image
  const [imageFile, setImageFile] = useState<File | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const removeQuery = () => {
    setName("");
    setPreview("");
    setImageFile(null);
    setMatric("");
    setStudentId(null);
  };

  // Handle image selection
  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setPreview(URL.createObjectURL(file)); // For preview
    }
  };

  // Handle form submission
  const handleSubmit = async () => {
    if (!name || !matric || !imageFile) {
      alert("Please fill all fields and select an image!");
      return;
    }

    toast.success("Wait for a second, Processing data");

    const formData = new FormData();
    formData.append("name", name);
    formData.append("matric", matric);
    formData.append("image", imageFile);
    formData.append("id", String(studentId));

    try {
      const res = await fetch("https://backendapi.com/api/addStudent", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Failed to create student");

      const data = await res.json();
      alert("Student created successfully!");
      toast.success("User Created Successfully");
      console.log(data);
      removeQuery(); // Close modal after successs
      setName("");
      setPreview("");
      setImageFile(null);
      setMatric("");
    } catch (error) {
      console.error(error);
      alert("Error creating student.");
    }
  };

  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const res = await fetch("https://backendapi.com/api/addStudent");
        const data = await res.json();
        setStudentId(data.id);
      } catch (err) {
        console.error("Polling failed:", err);
      }
    }, 5000); // poll every 5 seconds

    return () => clearInterval(interval); // cleanup on unmount
  }, []);

  return (
    <div
      className={
        styles.addStudent + " " + (studentId ? styles.active : styles.inActive)
      }
    >
      <div
        className={
          styles.main +
          " " +
          (studentId ? styles.activeMain : styles.inActiveMain)
        }
      >
        <div className={styles.heading}>
          <div>
            <h3>Add Student</h3>
            <p>Fingerprint detected, fill form to save data</p>
          </div>
          <XIcon onClick={removeQuery} />
        </div>
        <div className={styles.form}>
          <div className={styles.imageWrapper} onClick={handleImageClick}>
            <img src={preview || "/unknown.png"} alt="student" />
            <input
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              ref={fileInputRef}
              onChange={handleFileChange}
            />
          </div>
          <div className={styles.formWrapper}>
            <div className={styles.formItem}>
              <p>Full Name</p>
              <input
                type="text"
                placeholder="E.g Joshua Chidebere"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className={styles.formItem}>
              <p>Matric Number</p>
              <input
                type="text"
                placeholder="E.g 2020/19877"
                value={matric}
                onChange={(e) => setMatric(e.target.value)}
              />
            </div>
            <button onClick={handleSubmit}>Create Student</button>
          </div>
        </div>
      </div>
    </div>
  );
}
