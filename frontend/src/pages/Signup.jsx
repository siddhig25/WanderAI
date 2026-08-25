import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPopup, setShowPopup] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    if (!name || !email || !password) {
      alert("Please fill in all fields.");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/auth/signup`,
        {
          name,
          email,
          password,
        }
      );

      // Store authentication data
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      setShowPopup(true);

      setTimeout(() => {
        navigate("/");
      }, 2000);
    } catch (error) {
      console.error("Signup error:", error);

      alert(
        error.response?.data?.message ||
          "Signup failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="
        min-h-screen
        flex
        items-center
        justify-center
        px-6
        bg-gradient-to-br
        from-sky-100
        via-white
        to-orange-100
        relative
        overflow-hidden
      "
    >
      {/* Background Decorations */}

      <div className="absolute top-20 left-20 text-[180px] opacity-30">
        ✈️
      </div>

      <div className="absolute bottom-10 right-20 text-[220px] opacity-30">
        🌍
      </div>

      <div className="absolute top-40 right-40 text-[120px] opacity-30">
        🧳
      </div>

      {/* Success Popup */}

      {showPopup && (
        <div className="fixed top-8 right-8 bg-green-500 text-white px-8 py-4 rounded-2xl shadow-2xl z-50">
          ✅ Account Created Successfully!
        </div>
      )}

      {/* Signup Card */}

      <div
        className="
          w-full
          max-w-lg
          backdrop-blur-xl
          bg-white/70
          border
          border-white/50
          rounded-[40px]
          shadow-[0_20px_80px_rgba(0,0,0,0.12)]
          p-12
          relative
          z-10
        "
      >
        {/* Logo */}

        <div className="text-center">
          <div
            className="
              w-24
              h-24
              mx-auto
              rounded-full
              bg-white
              flex
              items-center
              justify-center
              text-5xl
              shadow-lg
            "
          >
            ✈️
          </div>

          <h1 className="text-5xl font-bold mt-8">
            Start Your Journey
          </h1>

          <p className="text-gray-600 mt-4 text-lg">
            Create your WanderAI account and explore the world smarter.
          </p>
        </div>

        {/* Form */}

        <div className="mt-10 space-y-5">
          <input
            type="text"
            placeholder="👤 Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="
              w-full
              px-6
              py-5
              rounded-2xl
              bg-white
              border
              border-gray-200
              outline-none
              focus:border-blue-500
            "
          />

          <input
            type="email"
            placeholder="📧 Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="
              w-full
              px-6
              py-5
              rounded-2xl
              bg-white
              border
              border-gray-200
              outline-none
              focus:border-blue-500
            "
          />

          <input
            type="password"
            placeholder="🔒 Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="
              w-full
              px-6
              py-5
              rounded-2xl
              bg-white
              border
              border-gray-200
              outline-none
              focus:border-blue-500
            "
          />

          <button
            onClick={handleSignup}
            disabled={loading}
            className="
              w-full
              py-5
              rounded-2xl
              bg-black
              text-white
              text-lg
              font-medium
              hover:scale-[1.02]
              transition
              disabled:opacity-50
              disabled:cursor-not-allowed
            "
          >
            {loading ? "Creating Account..." : "Create Account 🚀"}
          </button>

          <button
            type="button"
            className="
              w-full
              py-5
              rounded-2xl
              bg-white
              border
              border-gray-200
              font-medium
              hover:bg-gray-50
              transition
            "
          >
            Continue with Google 🌟
          </button>
        </div>

        {/* Footer */}

        <div className="text-center mt-8">
          <p className="text-gray-500">
            Already have an account?
          </p>

          <Link
            to="/"
            className="font-semibold text-black hover:underline"
          >
            Login Here
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Signup;