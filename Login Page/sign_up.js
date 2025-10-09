import { auth } from "../firebase.js";
import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-auth.js";

const signupForm = document.getElementById("signupForm");

signupForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;
  const confirmPassword = document.getElementById("signupConfirmPassword").value;

  if (password !== confirmPassword) {
    alert("Passwords do not match!");
    return;
  }

  try {
    await createUserWithEmailAndPassword(auth, email, password);
    alert("Account created! Please sign in.");
    window.location.href = "Sign_in.html"; // Redirect to Sign In
  } catch (error) {
    alert("Error: " + error.message);
    console.error(error);
  }
});

// Optional: Google Sign Up placeholder
window.handleGoogleSignUp = function() {
  alert("Google Sign Up clicked");
};
