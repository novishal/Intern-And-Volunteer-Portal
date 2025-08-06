import { Link } from "react-router-dom";
import Footer from "./Footer";
function Home() {
  return (
    <div
      className="min-h-screen flex flex-col bg-cover bg-center relative"
      style={{
        backgroundImage:
          "url('https://aestheticwallpapers.io/wallpaper/280004.jpg')",
      }}
    >
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/60 z-0"></div>

      {/* Main content wrapper that grows */}
      <main
        className="flex-grow flex flex-col items-center justify-center px-4 z-10 text-center"
        style={{ color: "#93c5fd" }}
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-8 drop-shadow-lg">
          Welcome to Intern & Volunteer Portal
        </h1>
        <p className="text-lg text-blue-200 max-w-xl mx-auto mb-8">
          Apply to become an intern or volunteer and contribute your skills to
          meaningful projects. Admins can manage all applications here.
        </p>

        <div className="flex flex-col md:flex-row md:space-x-4 space-y-4 md:space-y-0">
          <Link
            to="/register"
            className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-6 rounded-lg shadow-lg text-lg transition duration-300"
          >
            Register
          </Link>
          <Link
            to="/admin"
            className="bg-green-500 hover:bg-green-600 text-white py-2 px-6 rounded-lg shadow-lg text-lg transition duration-300"
          >
            Admin View
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default Home;
