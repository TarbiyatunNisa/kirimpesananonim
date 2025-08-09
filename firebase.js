// firebase.js
// Konfigurasi Firebase (Realtime Database)
const firebaseConfig = {
  apiKey: "AIzaSyBpCvOA1wuEKvqHduDIr7cjpejY9FHd99Q",
  authDomain: "anonimm-b572d.firebaseapp.com",
  projectId: "anonimm-b572d",
  storageBucket: "anonimm-b572d.firebasestorage.app",
  messagingSenderId: "426776066329",
  appId: "1:426776066329:web:78b888e3f57142542fed88",
  databaseURL: "https://anonimm-b572d-default-rtdb.firebaseio.com/"
};

// Inisialisasi Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.database();
