import { useState } from "react";
import { Link } from "react-router-dom";
import Footer from "./Footer";

function RegisterForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
    message: "",
    role: "intern", // default role
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/applicants", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        alert("Form submitted successfully!");
        setFormData({
          name: "",
          email: "",
          contact: "",
          message: "",
          role: "intern",
        });
      } else {
        alert("Submission failed. Please try again.");
      }
    } catch (err) {
      console.error("Error:", err);
      alert("An error occurred. Check the console.");
    }
  };

  return (
    <div
      className="flex flex-col min-h-screen bg-cover bg-center relative"
      style={{
        backgroundImage:
          "url('https://png.pngtree.com/thumb_back/fh260/background/20201028/pngtree-abstract-technology-background-technical-electric-image_443494.jpg')",
      }}
    >
      <main className="flex-grow px-4 py-6 z-10 relative">
        <h2 className="text-3xl font-bold text-center text-slate-100 underline mb-6">
          Intern & Volunteer Registration
        </h2>

        <form
          className="max-w-md w-full mx-auto p-6 rounded-xl shadow-xl space-y-4 bg-white/80 scheme-dark"
          onSubmit={handleSubmit}
        >
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Full Name"
            className="w-full px-4 py-2 border border-gray-300 rounded"
            required
          />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            className="w-full px-4 py-2 border border-gray-300 rounded"
            required
          />
          <input
            type="text"
            name="contact"
            value={formData.contact}
            onChange={handleChange}
            placeholder="Phone Number"
            className="w-full px-4 py-2 border border-gray-300 rounded"
            required
          />

          {/* Role Dropdown */}
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded"
            required
          >
            <option value="intern">Intern</option>
            <option value="volunteer">Volunteer</option>
          </select>

          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Why do you want to join?"
            className="w-full px-4 py-2 border border-gray-300 rounded"
            rows="4"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded"
          >
            Submit
          </button>
        </form>

        <div className="text-center mt-4">
          <Link
            to="/"
            className="text-slate-100 underline hover:text-slate-400 transition"
          >
            ← Back to Home
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default RegisterForm;
