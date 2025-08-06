import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "./Footer";

function AdminView() {
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Fetch applicants from backend
  const fetchApplicants = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/applicants");
      const data = await res.json();
      setApplicants(data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching applicants:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplicants();
  }, []);

  // Delete handler
  const handleDelete = async (id) => {
    const confirm = window.confirm("Are you sure you want to delete?");
    if (!confirm) return;

    try {
      const res = await fetch(`http://localhost:5000/api/applicants/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        alert("Applicant deleted successfully!");
        fetchApplicants(); // refresh list
      } else {
        alert("Failed to delete.");
      }
    } catch (error) {
      console.error("Error deleting:", error);
      alert("Error occurred while deleting.");
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Background with overlay */}
      <div
        className="flex-grow bg-cover bg-center bg-no-repeat p-6"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1754275052072-da580427b7ff?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')`,
        }}
      >
        <div className="bg-white bg-opacity-40 backdrop-blur-sm p-6 rounded-xl shadow-xl">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold text-gray-800">
              Admin Panel - Applicants List
            </h2>
            <button
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              onClick={() => navigate("/")}
            >
              Back to Home
            </button>
          </div>

          {loading ? (
            <p className="text-center text-gray-700">Loading...</p>
          ) : applicants.length === 0 ? (
            <p className="text-center text-gray-500">No applicants yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full bg-white rounded-xl shadow-md border border-gray-200">
                <thead className="bg-gray-200">
                  <tr>
                    <th className="px-4 py-2">Name</th>
                    <th className="px-4 py-2">Email</th>
                    <th className="px-4 py-2">Contact</th>
                    <th className="px-4 py-2">Role</th>
                    <th className="px-4 py-2">Message</th>
                    <th className="px-4 py-2">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {applicants.map((applicant) => (
                    <tr key={applicant._id} className="border-t">
                      <td className="px-4 py-2">{applicant.name}</td>
                      <td className="px-4 py-2">{applicant.email}</td>
                      <td className="px-4 py-2">{applicant.contact}</td>
                      <td className="px-4 py-2 capitalize">{applicant.role}</td>
                      <td className="px-4 py-2">{applicant.message}</td>
                      <td className="px-4 py-2">
                        <button
                          onClick={() => handleDelete(applicant._id)}
                          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default AdminView;
