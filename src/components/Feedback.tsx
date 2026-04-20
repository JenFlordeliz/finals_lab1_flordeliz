import { useState, type FormEvent, type ChangeEvent } from "react";

interface FeedbackData {
  studentName: string;
  course: string;
  rating: string;
  comments: string;
}

function Feedback() {
  const [formData, setFormData] = useState<FeedbackData>({
    studentName: "",
    course: "",
    rating: "",
    comments: "",
  });

  const [message, setMessage] = useState<string>("");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    // Validation
    if (
      !formData.studentName ||
      !formData.course ||
      !formData.rating ||
      !formData.comments
    ) {
      alert("All fields are required!");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      setMessage(data.message);

      // Clear form
      setFormData({
        studentName: "",
        course: "",
        rating: "",
        comments: "",
      });
    } catch (error) {
      console.error(error);
      setMessage("Error submitting feedback.");
    }
  };

  return (
    <div>
      <h2>Course Feedback Form</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Student Name:</label>
          <input
            type="text"
            name="studentName"
            value={formData.studentName}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Course:</label>
          <select
            name="course"
            value={formData.course}
            onChange={handleChange}
          >
            <option value="">Select Course</option>
            <option value="Programming">Programming</option>
            <option value="Database">Database</option>
            <option value="Networking">Networking</option>
          </select>
        </div>

        <div>
          <label>Rating:</label>
          <br />

          <label>
            <input
              type="radio"
              name="rating"
              value="1"
              checked={formData.rating === "1"}
              onChange={handleChange}
            />
            1
          </label>

          <label>
            <input
              type="radio"
              name="rating"
              value="2"
              checked={formData.rating === "2"}
              onChange={handleChange}
            />
            2
          </label>

          <label>
            <input
              type="radio"
              name="rating"
              value="3"
              checked={formData.rating === "3"}
              onChange={handleChange}
            />
            3
          </label>

          <label>
            <input
              type="radio"
              name="rating"
              value="4"
              checked={formData.rating === "4"}
              onChange={handleChange}
            />
            4
          </label>

          <label>
            <input
              type="radio"
              name="rating"
              value="5"
              checked={formData.rating === "5"}
              onChange={handleChange}
            />
            5
          </label>
        </div>

        <div>
          <label>Comments:</label>
          <br />
          <textarea
            name="comments"
            value={formData.comments}
            onChange={handleChange}
          />
        </div>

        <button type="submit">Submit Feedback</button>
      </form>

      <p>{message}</p>
    </div>
  );
}

export default Feedback;