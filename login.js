
// Import the functions you need from the SDKs you need
// import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";

// import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.7.2/firebase-auth.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// const firebaseConfig = {
//   apiKey: "AIzaSyAHvapz-nddos1BWCYMhBoz39nLiIXKoLU",
//   authDomain: "admin-244d4.firebaseapp.com",
//   projectId: "admin-244d4",
//   storageBucket: "admin-244d4.firebasestorage.app",
//   messagingSenderId: "1093835978208",
//   appId: "1:1093835978208:web:fa95f457ddc870a190e785"
// };

// Initialize Firebase
// const app = initializeApp(firebaseConfig);


//inputs
// const email=document.getElementById("email").value;
// const password=document.getElementById("password").value;
// const submit = document.getElementById("submit");
// submit.addEventListener("click", function (event) {
//   event.preventDefault()
//   const auth = getAuth();
//   const email = document.getElementById("email").value;
//   const password = document.getElementById("password").value;

//   createUserWithEmailAndPassword(auth, email, password)
//     .then((userCredential) => {
//       // Signed up 
//       const user = userCredential.user;
//       alert("Creating Account..")
      // ...
//     })
//     .catch((error) => {
//       const errorCode = error.code;
//       const errorMessage = error.message;
//       alert(errorMessage)
//       // ..
//     });

// })
















// Firebase imports (same version)
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyAHvapz-nddos1BWCYMhBoz39nLiIXKoLU",
  authDomain: "admin-244d4.firebaseapp.com",
  projectId: "admin-244d4",
  storageBucket: "admin-244d4.firebasestorage.app",
  messagingSenderId: "1093835978208",
  appId: "1:1093835978208:web:fa95f457ddc870a190e785"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Button click
document.getElementById("submit").addEventListener("click", function (event) {
  event.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  createUserWithEmailAndPassword(auth, email, password)
   .then((userCredential) => {
  alert("Account created successfully ✅");

  // redirect to role selection page
  window.location.href = "role.html";
})

    .catch((error) => {
      alert(error.message);
    });
});
