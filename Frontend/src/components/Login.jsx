import React, { useState } from 'react';
import { useNavigate,Link } from 'react-router';


// Main Login Component
const Login = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);
  const navigate = useNavigate();


  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setShowSuccess(false);

    // Basic validation
    if (!email || !password) {
      setError("All fields are required.");
      return;
    }

    // Mock authentication
    if (email === "sagnik@gmail.com" && password === "12345") {
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        navigate('/home');
      }, 2000); // Hide message and navigate after 2 seconds
    } else {
      setError("Invalid email or password.");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-900 font-inter text-white">
      <div className="relative w-full max-w-sm rounded-3xl border border-gray-700 bg-gray-800/60 p-10 backdrop-blur-md shadow-lg transition-all duration-300 hover:shadow-purple-500/20 md:max-w-md">
        {/* Glowing border effect */}
        <div className="absolute inset-0 -z-10 animate-pulse-glow rounded-3xl bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-500/40 via-transparent to-transparent"></div>
        
        <h2 className="mb-8 text-center text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
          Medico Login
        </h2>
        
        {error && (
          <p className="mb-4 text-center text-sm font-medium text-red-400 transition-opacity animate-fade-in-down">
            {error}
          </p>
        )}

        {showSuccess && (
          <div className="mb-4 rounded-xl bg-green-500/20 p-4 text-center font-medium text-green-400 animate-fade-in-up">
            Login Successful!
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-2xl border-2 border-transparent bg-gray-700 px-6 py-4 text-lg text-white outline-none ring-offset-2 transition-all duration-300 placeholder:text-gray-400 focus:border-purple-500 focus:bg-gray-700 focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div className="mb-8">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-2xl border-2 border-transparent bg-gray-700 px-6 py-4 text-lg text-white outline-none ring-offset-2 transition-all duration-300 placeholder:text-gray-400 focus:border-purple-500 focus:bg-gray-700 focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-2xl bg-gradient-to-r from-purple-600 to-pink-500 py-4 font-bold tracking-wide shadow-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-purple-500/30 active:scale-95 cursor-pointer"
          >
            Login
          </button>
        </form>
        <p className="mt-8 text-center text-sm font-light text-gray-400">
          Don't have an account? <Link to="/signup">Signup</Link>
        </p>
      </div>

      {/* Global Styles & Animations */}
      <style>
        {`
        @keyframes pulse-glow {
          0%, 100% {
            transform: scale(1);
            opacity: 0.8;
          }
          50% {
            transform: scale(1.02);
            opacity: 1;
          }
        }
        @keyframes fade-in-down {
          0% {
            opacity: 0;
            transform: translateY(-10px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fade-in-up {
          0% {
            opacity: 0;
            transform: translateY(10px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-pulse-glow {
          animation: pulse-glow 3s infinite ease-in-out;
        }
        .animate-fade-in-down {
          animation: fade-in-down 0.5s ease-out forwards;
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.5s ease-out forwards;
        }
        body {
          font-family: 'Inter', sans-serif;
        }
        `}
      </style>
    </div>
  );
};

const App = () => {
  return <Login />;
};

export default App;
