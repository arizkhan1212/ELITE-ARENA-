import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey:"AIzaSyCtSPH8I7DcoOrlpuQVPWXm53q3E3cWCf8"
 https://console.firebase.google.com/project/elite-arena-7c295/settings/general/web:ZTI3ZGUxZDYtOTA2YS00MjRiLWJmMzAtNDA3YTE3NzQxODFh#:~:text=AIzaSyCtSPH8I7DcoOrlpuQVPWXm53q3E3cWCf8
  authDomain: "elite-arena-7c295.firebaseapp.com",
  projectId: "elite-arena-7c295",
  storageBucket: "elite-arena-7c295.appspot.com",
  messagingSenderId: "954058215122",
  appId: "1:954058215122:web:666e2de6c8c0f641e6e70b
}

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

