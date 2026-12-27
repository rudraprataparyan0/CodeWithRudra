
import { auth, db } from "./firebase.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

import {
    doc,
    getDoc,
    setDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

// Dashboard Elements
const studentName = document.getElementById("studentName");
const studentEmail = document.getElementById("studentEmail");
const logoutBtn = document.getElementById("logoutBtn");

const completedCourses = document.getElementById("completedCourses");
const learningGoal = document.getElementById("learningGoal");
const learningStatus = document.getElementById("learningStatus");
const courseProgress = document.getElementById("courseProgress");
const progressText = document.getElementById("progressText");

const courses = ["HTML", "CSS", "JavaScript", "Python", "C++"];

// Load Student Information
async function loadStudentData(user) {
    const studentRef = doc(db, "students", user.uid);

    const studentSnap = await getDoc(studentRef);

    let studentData;

    if (studentSnap.exists()) {
        studentData = studentSnap.data();
    } else {
        studentData = {
            name: user.displayName || "Student",
            email: user.email || "",
            createdAt: serverTimestamp()
        };

        await setDoc(studentRef, studentData);
    }

    const name = studentData.name || user.displayName || "Student";
    const email = user.email || studentData.email || "Email unavailable";

    if (studentName) {
        studentName.textContent = name;
    }

    if (studentEmail) {
        studentEmail.textContent = email;
    }

    console.log("Student Name:", name);
    console.log("Student Email:", email);
}

// Load Learning Progress
async function showProgress(uid) {
    const progressRef = doc(
        db,
        "students",
        uid,
        "private",
        "progress"
    );

    const progressSnap = await getDoc(progressRef);

    const studentProgress = progressSnap.exists()
        ? progressSnap.data()
        : {};

    const completed = courses.filter(
        course => studentProgress[course] === true
    ).length;

    const percentage = Math.round(
        (completed / courses.length) * 100
    );

    let goal = "Start Learning";
    let status = "Beginner";

    if (completed > 0 && completed < 5) {
        goal = "Complete All Courses";
        status = "Learning";
    }

    if (completed === 5) {
        goal = "All Courses Completed";
        status = "Advanced";
    }

    if (completedCourses) {
        completedCourses.textContent = completed;
    }

    if (learningGoal) {
        learningGoal.textContent = goal;
    }

    if (learningStatus) {
        learningStatus.textContent = status;
    }

    if (courseProgress) {
        courseProgress.value = percentage;
    }

    if (progressText) {
        progressText.textContent = percentage + "% Completed";
    }
}

// Firebase Authentication Check
onAuthStateChanged(auth, async (user) => {

    if (!user) {
        window.location.replace("auth.html");
        return;
    }

    try {
        // First load student information
        await loadStudentData(user);

        // Then load progress
        await showProgress(user.uid);

        console.log("Dashboard loaded successfully!");

    } catch (error) {
        console.error("Dashboard Error:", error);

        if (studentName && studentName.textContent === "Loading...") {
            studentName.textContent = "Unable to load";
        }

        if (studentEmail && studentEmail.textContent === "Loading...") {
            studentEmail.textContent = "Unable to load";
        }

        alert("Unable to load student data. Please check Firebase.");
    }
});

// Logout Function
if (logoutBtn) {
    logoutBtn.addEventListener("click", async () => {
        try {
            await signOut(auth);
            window.location.replace("auth.html");

        } catch (error) {
            console.error("Logout Error:", error);
            alert("Logout failed. Please try again.");
        }
    });
}
