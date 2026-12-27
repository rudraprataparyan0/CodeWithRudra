```javascript
import { auth, db } from "./firebase.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

import {
    doc,
    getDoc,
    setDoc,
    updateDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

const studentName = document.getElementById("studentName");
const studentEmail = document.getElementById("studentEmail");
const logoutBtn = document.getElementById("logoutBtn");

const completedCourses = document.getElementById("completedCourses");
const learningGoal = document.getElementById("learningGoal");
const learningStatus = document.getElementById("learningStatus");
const courseProgress = document.getElementById("courseProgress");
const progressText = document.getElementById("progressText");

const courses = ["HTML", "CSS", "JavaScript", "Python", "C++"];

async function showProgress(uid) {
    const progressRef = doc(db, "students", uid, "private", "progress");
    const progressSnap = await getDoc(progressRef);

    const studentProgress = progressSnap.exists()
        ? progressSnap.data()
        : {};

    const completed = courses.filter(
        course => studentProgress[course] === true
    ).length;

    const percentage = Math.round((completed / courses.length) * 100);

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

    completedCourses.textContent = completed;
    learningGoal.textContent = goal;
    learningStatus.textContent = status;
    courseProgress.value = percentage;
    progressText.textContent = percentage + "% Completed";
}

onAuthStateChanged(auth, async function(user) {
    if (!user) {
        window.location.replace("auth.html");
        return;
    }

    try {
        const studentRef = doc(db, "students", user.uid);
        const studentSnap = await getDoc(studentRef);

        if (!studentSnap.exists()) {
            await setDoc(studentRef, {
                name: user.displayName || "Student",
                email: user.email,
                createdAt: serverTimestamp()
            });
        }

        const studentData = studentSnap.exists()
            ? studentSnap.data()
            : { name: user.displayName || "Student", email: user.email };

        studentName.textContent = studentData.name;
        studentEmail.textContent = user.email;

        await showProgress(user.uid);

    } catch (error) {
        console.error("Dashboard error:", error);
        alert("Unable to load dashboard. Please try again.");
    }
});

logoutBtn.addEventListener("click", async function() {
    try {
        await signOut(auth);
        window.location.replace("auth.html");
    } catch (error) {
        console.error(error);
        alert("Logout failed. Please try again.");
    }
});
```