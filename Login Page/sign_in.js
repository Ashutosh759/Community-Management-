import { auth } from "../firebase.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-auth.js";

const signinForm = document.getElementById("signinForm");

signinForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("signinEmail").value;
  const password = document.getElementById("signinPassword").value;

  try {
    await signInWithEmailAndPassword(auth, email, password);
    alert(`Signed in as ${email}`);
    window.location.href = "../Community/Home/Template.html"; // Redirect to template after sign in
  } catch (error) {
    alert("Error: " + error.message);
    console.error(error);
  }
});

// Optional: Google Sign In placeholder
window.handleGoogleSignIn = function () {
  alert('Google Sign In clicked');
};
