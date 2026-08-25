import { Link } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

function Navbar() {
  const [showLogin, setShowLogin] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("token") !== null,
  );
  const handleLogin = async () => {
    if (!email || !password) {
      alert("Please enter your email and password.");
      return;
    }

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/auth/login`,
        {
          email,
          password,
        },
      );

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      setIsLoggedIn(true);
      setPopupMessage("✅ Logged In Successfully!");

      setShowPopup(true);

      setTimeout(() => {
        setShowPopup(false);
        setShowLogin(false);
      }, 2000);
    } catch (error) {
      console.error("Login error:", error);

      alert(error.response?.data?.message || "Invalid email or password");
    }
  };
  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);

      const user = result.user;

      localStorage.setItem("token", "google-user");

      localStorage.setItem(
        "user",
        JSON.stringify({
          name: user.displayName,
          email: user.email,
          photo: user.photoURL,
        }),
      );

      setIsLoggedIn(true);

      setPopupMessage("🌟 Logged In With Google!");

      setShowPopup(true);

      setTimeout(() => {
        setShowPopup(false);
        setShowLogin(false);
      }, 2000);
    } catch (error) {
      console.log(error);
      alert("Google Login Failed");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setIsLoggedIn(false);

    setPopupMessage("👋 Logged Out Successfully!");
    setShowPopup(true);

    setTimeout(() => {
      setShowPopup(false);
    }, 2000);
  };
  return (
    <nav className="absolute top-0 left-0 w-full z-[1000] overflow-x-hidden">
      {/* Desktop + Mobile Navbar*/}

      <div
        className="
relative
h-20
lg:h-24
max-w-screen-2xl
mx-auto
px-4
sm:px-6
lg:px-16
flex
items-center
justify-between
"
      >
        {/* Logo */}
        <Link to="/">
          <h1
            className="
text-white
text-xl
sm:text-2xl
lg:text-3xl
font-semibold
tracking-tight
cursor-pointer
whitespace-nowrap
"
          >
            WanderAI
          </h1>
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center gap-12 text-white text-sm font-medium">
          <Link to="/Traveldestinations">
            <li className="cursor-pointer hover:text-gray-300 transition duration-300">
              Destinations
            </li>
          </Link>

          <Link to="/aiplanner">
            <li className="cursor-pointer hover:text-gray-300 transition duration-300">
              AI Planner
            </li>
          </Link>

          <Link to="/my-trips">
            <li className="cursor-pointer hover:text-gray-300 transition duration-300">
              My Trips
            </li>
          </Link>
        </ul>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          {/* Desktop Login */}
          <div className="hidden lg:block">
            {isLoggedIn ? (
              <button
                onClick={handleLogout}
                className="
              border
              border-white/70
              text-white
              px-6
              py-3
              rounded-full
              text-sm
              font-medium
              backdrop-blur-md
              hover:bg-white
              hover:text-black
              transition-all
              duration-300
            "
              >
                Logout
              </button>
            ) : (
              <button
                onClick={() => setShowLogin(true)}
                className="
              border
              border-white/70
              text-white
              px-6
              py-3
              rounded-full
              text-sm
              font-medium
              backdrop-blur-md
              hover:bg-white
              hover:text-black
              transition-all
              duration-300
            "
              >
                Login
              </button>
            )}
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="
lg:hidden
flex
items-center
justify-center
w-10
h-10
text-white
"
          >
            <span className="text-3xl leading-none">
              {menuOpen ? "✕" : "☰"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu  */}

      {menuOpen && (
        <div
          className="
      fixed
      top-20
      left-0
      right-0
      lg:hidden
      z-[999]
      bg-black/95
      backdrop-blur-xl
      shadow-2xl
    "
        >
          <div className="flex flex-col px-6 py-6">
            <Link
              to="/Traveldestinations"
              onClick={() => setMenuOpen(false)}
              className="
          py-4
          text-white
          text-base
          font-medium
          border-b
          border-white/10
        "
            >
              Destinations
            </Link>

            <Link
              to="/aiplanner"
              onClick={() => setMenuOpen(false)}
              className="
          py-4
          text-white
          text-base
          font-medium
          border-b
          border-white/10
        "
            >
              AI Planner
            </Link>

            <Link
              to="/my-trips"
              onClick={() => setMenuOpen(false)}
              className="
          py-4
          text-white
          text-base
          font-medium
          border-b
          border-white/10
        "
            >
              My Trips
            </Link>

            {isLoggedIn ? (
              <button
                onClick={() => {
                  handleLogout();
                  setMenuOpen(false);
                }}
                className="
            mt-6
            w-full
            py-3
            rounded-full
            border
            border-white
            text-white
            font-medium
            hover:bg-white
            hover:text-black
            transition
          "
              >
                Logout
              </button>
            ) : (
              <button
                onClick={() => {
                  setShowLogin(true);
                  setMenuOpen(false);
                }}
                className="
            mt-6
            w-full
            py-3
            rounded-full
            border
            border-white
            text-white
            font-medium
            hover:bg-white
            hover:text-black
            transition
          "
              >
                Login
              </button>
            )}
          </div>
        </div>
      )}

      {/* Success Popup */}

      {showPopup && (
        <div
          className="
        fixed
        top-4
        right-4
        sm:top-8
        sm:right-8
        bg-green-500
        text-white
        px-5
        py-3
        sm:px-8
        sm:py-4
        rounded-2xl
        shadow-2xl
        z-[60]
        animate-bounce
      "
        >
          {popupMessage}
        </div>
      )}
      {/* Login Popup Starts Here */}
      {showLogin && (
        <div
          className="
      fixed
      inset-0
      bg-black/30
      backdrop-blur-md
      flex
      items-center
      justify-center
      z-50
      px-4
      py-6
    "
        >
          <div
            className="
        relative
        w-full
        max-w-md
        max-h-[90vh]
        overflow-y-auto
        bg-white
        rounded-2xl
        sm:rounded-[32px]
        shadow-2xl
        border
        border-gray-100
        p-5
        sm:p-8
        lg:p-10
      "
          >
            {/* Close Button */}

            <button
              onClick={() => setShowLogin(false)}
              className="
          absolute
          top-4
          right-4
          sm:top-5
          sm:right-5
          w-10
          h-10
          flex
          items-center
          justify-center
          rounded-full
          bg-gray-100
          hover:bg-gray-200
          transition
        "
            >
              ✕
            </button>

            <div className="text-center mt-4">
              <div className="text-4xl sm:text-5xl mb-5">✈️</div>

              <h2 className="text-3xl sm:text-4xl font-semibold text-black">
                Welcome Back
              </h2>

              <p className="text-gray-500 mt-3 text-sm sm:text-base lg:text-lg">
                Continue your next adventure with WanderAI.
              </p>
            </div>

            <div className="mt-8 space-y-5">
              <input
                type="email"
                placeholder="📧 Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="
            w-full
            px-5
            py-3.5 sm:py-4
            rounded-2xl
            border
            border-gray-200
            bg-gray-50
            outline-none
            focus:border-black
          "
              />

              <input
                type="password"
                placeholder="🔒 Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="
            w-full
            px-5
            py-3.5 sm:py-4
            rounded-2xl
            border
            border-gray-200
            bg-gray-50
            outline-none
            focus:border-black
          "
              />

              <div className="flex justify-between items-center text-sm">
                <label className="flex items-center gap-2 text-gray-600">
                  <input type="checkbox" />
                  Remember Me
                </label>
              </div>

              <button
                onClick={handleLogin}
                className="
            w-full
            py-3.5 sm:py-4
            rounded-2xl
            bg-black
            text-white
            font-medium
            hover:opacity-90
            transition
          "
              >
                Login 🚀
              </button>

              <button
                onClick={handleGoogleLogin}
                className="
            w-full
           py-3.5 sm:py-4
            rounded-2xl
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

            <div className="text-center mt-8">
              <p className="text-gray-500">New traveler?</p>

              <Link to="/signup">
                <button
                  onClick={() => setShowLogin(false)}
                  className="mt-2 font-semibold text-black"
                >
                  Create Account
                </button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
