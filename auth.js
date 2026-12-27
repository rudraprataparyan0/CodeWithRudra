```javascript
import { auth, db } from "./firebase.js";

import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

import {
    doc,
    setDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

const showSignup = document.getElementById("showSignup");
const showLogin = document.getElementById("showLogin");

const authMessage = document.getElementById("authMessage");

const formTitle = document.getElementById("formTitle");
const formSubtitle = document.getElementById("formSubtitle");

function showMessage(message, isError = false) {
    authMessage.textContent = message;
    authMessage.className = isError ? "error" : "";
}

function openLogin() {
    loginForm.classList.remove("hidden");
    signupForm.classList.add("hidden");

    formTitle.textContent = "Welcome Back!";
    formSubtitle.textContent = "Login to continue learning.";

    showMessage("");
}

function openSignup() {
    loginForm.classList.add("hidden");
    signupForm.classList.remove("hidden");

    formTitle.textContent = "Create Account";
    formSubtitle.textContent = "Join CodeWithRudra today.";

    showMessage("");
}

showSignup.addEventListener("click", function(event) {
    event.preventDefault();
    openSignup();
});

showLogin.addEventListener("click", function(event) {
    event.preventDefault();
    openLogin();
});

// Student Registration
signupForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim().toLowerCase();
    const password = document.getElementById("signupPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (!name || !email) {
        showMessage("Please enter your name and email.", true);
        return;
    }

    if (password.length < 8) {
        showMessage("Password must be at least 8 characters.", true);
        return;
    }

    if (password !== confirmPassword) {
        showMessage("Passwords do not match!", true);
        return;
    }

    try {
        const result = await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );

        await setDoc(doc(db, "students", result.user.uid), {
            name: name,
            email: result.user.email,
            createdAt: serverTimestamp()
        });

        signupForm.reset();
        showMessage("Account created successfully! Please login.");
        await signOut(auth);
        openLogin();

    } catch (error) {
        console.error(error);
        showMessage(error.message, true);
    }
});

// Student Login
loginForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

    try {
        await signInWithEmailAndPassword(auth, email, password);

        loginForm.reset();
        window.location.href = "dashboard.html";

    } catch (error) {
        console.error(error);
        showMessage("Incorrect email or password.", true);
    }
});

// Check existing Firebase session
onAuthStateChanged(auth, function(user) {
    if (user) {
        // Already logged in
    }
});
```