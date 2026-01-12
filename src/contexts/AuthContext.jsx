import { createContext, useContext, useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from "firebase/auth";
import { auth } from "../utils/firebase.config";
import axiosInstance from "../utils/axiosInstance";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [userRole, setUserRole] = useState(null);

  const googleProvider = new GoogleAuthProvider();

  const registerUser = async (email, password, name, photoURL) => {
    setLoading(true);
    try {
      const result = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      await updateProfile(result.user, {
        displayName: name,
        photoURL: photoURL,
      });

      await axiosInstance.post("/auth/register", {
        uid: result.user.uid,
        email: result.user.email,
        displayName: name,
        photoURL: photoURL,
        role: "user",
      });

      const loginRes = await axiosInstance.post("/auth/login", {
        uid: result.user.uid,
        email: result.user.email,
      });
      localStorage.setItem("token", loginRes.data.token);

      return result;
    } catch (error) {
      setLoading(false);
      const errorMessage =
        error.code === "auth/invalid-email"
          ? "Invalid email format. Please enter a valid email address."
          : error.code === "auth/email-already-in-use"
          ? "This email is already registered. Please login instead."
          : error.code === "auth/weak-password"
          ? "Password is too weak. Please use at least 6 characters."
          : error.code === "auth/operation-not-allowed"
          ? "Email/Password authentication is not enabled in Firebase Console."
          : error.message;
      throw new Error(errorMessage);
    }
  };

  const loginUser = async (email, password) => {
    setLoading(true);
    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
      const loginRes = await axiosInstance.post("/auth/login", {
        uid: result.user.uid,
        email: result.user.email,
      });
      localStorage.setItem("token", loginRes.data.token);
      return result;
    } catch (error) {
      setLoading(false);
      throw error;
    }
  };

  const googleSignIn = async () => {
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      await axiosInstance.post("/auth/register", {
        uid: result.user.uid,
        email: result.user.email,
        displayName: result.user.displayName,
        photoURL: result.user.photoURL,
        role: "user",
      });
      const loginRes = await axiosInstance.post("/auth/login", {
        uid: result.user.uid,
        email: result.user.email,
      });
      localStorage.setItem("token", loginRes.data.token);
      return result;
    } catch (error) {
      console.error("Google Sign-In Error:", error.message);
    }
  };

  const logoutUser = async () => {
    setLoading(true);
    localStorage.removeItem("token");
    setUserRole(null);
    return await signOut(auth);
  };

  const fetchUserRole = async (uid) => {
    try {
      const response = await axiosInstance.get(`/users/${uid}/role`);
      setUserRole(response.data.role);
    } catch (error) {
      console.error("Error fetching user role:", error);
      setUserRole("user");
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        const existing = localStorage.getItem("token");
        if (!existing) {
          try {
            const loginRes = await axiosInstance.post("/auth/login", {
              uid: currentUser.uid,
              email: currentUser.email,
            });
            localStorage.setItem("token", loginRes.data.token);
          } catch (e) {
            console.error("JWT exchange failed:", e.message);
          }
        }
        await fetchUserRole(currentUser.uid);
      } else {
        localStorage.removeItem("token");
        setUserRole(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const authInfo = {
    user,
    loading,
    userRole,
    registerUser,
    loginUser,
    googleSignIn,
    logoutUser,
    setLoading,
  };

  return (
    <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
  );
};
