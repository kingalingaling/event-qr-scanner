import { signInWithEmailAndPassword, type UserCredential } from "firebase/auth";
import React, { useState } from "react";
import { auth } from "./common/firebase";
import logo from "/assets/ttk-logo.webp";
import toast from "react-hot-toast";

const LoginUI = ({ setPage }: { setPage: (value: string) => void }) => {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential: UserCredential) => {
        // Signed in
        const user = userCredential.user;
        sessionStorage.setItem("username", user.displayName || "");
        sessionStorage.setItem("profileImg", user.photoURL || "");
        sessionStorage.setItem("email", user.email || "");
        toast.success("Successfully Logged in");
        setPage("scan");
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;

        if (errorCode === "auth/invalid-credential") {
          toast.error("Invalid email or password.");
        } else if (errorCode === "auth/user-disabled") {
          toast.error("Your account has been disabled.");
        } else if (errorCode === "auth/too-many-requests") {
          toast.error(
            "Too many unsuccessful login attempts. Please try again later."
          );
        } else {
          // Handle other potential errors
          console.error("Login failed:", errorMessage);
          return toast.error("Something went wrong. Please refresh and try again")
        }
      });
    setIsLoading(false);
  };

  return (
    <div className="relative bg-gray-50 min-h-screen w-full max-w-[500px] mx-auto overflow-hidden">
      {/* Main Content */}
      <div className="pt-16 pb-20 px-5">
        {/* Logo and Welcome Section */}
        <div className="mt-8 mb-10 text-center">
          <div className="w-20 h-20 bg-white rounded-full mx-auto flex items-center justify-center mb-4">
            <img
              src={logo}
              alt="Ticket Track Logo"
              className="object-cover rounded-full"
            />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Welcome to Ticket Track
          </h2>
          <p className="text-gray-500 text-sm">
            Sign in to manage your events and verify tickets
          </p>
        </div>
        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-5">
          <div className="space-y-1">
            <label
              htmlFor="email"
              className="text-sm font-medium text-gray-700 block"
            >
              Email
            </label>
            <div className="relative">
              <div className="absolute left-0 flex w-10 h-full justify-center pt-1 items-center pointer-events-none">
                <i className="fi fi-rr-envelope text-gray-600"></i>
              </div>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                placeholder="youremail@email.com"
                required
              />
            </div>
          </div>
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label
                htmlFor="password"
                className="text-sm font-medium text-gray-700 block"
              >
                Password
              </label>
              <a
                href="#"
                className="text-sm font-medium text-blue-600 hover:text-blue-500"
              >
                Forgot password?
              </a>
            </div>
            <div className="relative">
              <div className="absolute left-0 flex w-10 h-full justify-center pt-1 items-center pointer-events-none">
                <i className="fi fi-rr-lock text-gray-600"></i>
              </div>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                placeholder="Your Password"
                required
              />
            </div>
          </div>
          <div className="pt-4">
            <button
              type="submit"
              disabled={isLoading}
              className="!rounded-button w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-base font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 cursor-pointer transition-colors"
            >
              {isLoading ? (
                <div className="flex items-center">
                  <i className="fas fa-circle-notch fa-spin mr-2"></i>
                  Signing in...
                </div>
              ) : (
                "Sign in"
              )}
            </button>
          </div>
        </form>
        {/* Additional Options */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            Having issues signing in?{" "}
            <a
              href="#"
              className="font-medium text-blue-600 hover:text-blue-500"
            >
              Contact support
            </a>
          </p>
        </div>
        {/* Security Note */}
        <div className="mt-10 flex items-center justify-center text-xs text-gray-400">
          <i className="fas fa-shield-alt mr-2"></i>
          <span>Secure login with 256-bit encryption</span>
        </div>
      </div>
    </div>
  );
};
export default LoginUI;
