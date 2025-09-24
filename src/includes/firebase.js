import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore, enableNetwork, disableNetwork } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { collection } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDvF17Y5ApfuVBSm_bemsZYoPrNVUT1r2s",
  authDomain: "music-temp-2a2ab.firebaseapp.com",
  projectId: "music-temp-2a2ab",
  storageBucket: "music-temp-2a2ab.appspot.com",
  appId: "1:513389509498:web:f976453109bb87de1034c3",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

// Enable persistence
enableNetwork(db).catch((error) => {
  console.log(`Firebase persistence error ${error.code}`);
});

const usersCollection = collection(db, "users");
const songsCollection = collection(db, "songs");
const commentsCollection = collection(db, "comments");

export {
  auth,
  db,
  usersCollection,
  songsCollection,
  commentsCollection,
  storage,
};
