import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";

// My web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBftfJUYfu4_7qzHyVp6fZFW1M9es6U2SA",
  authDomain: "netflix-clone-5e269.firebaseapp.com",
  projectId: "netflix-clone-5e269",
  storageBucket: "netflix-clone-5e269.firebasestorage.app",
  messagingSenderId: "593694672398",
  appId: "1:593694672398:web:a200ea9c7ae341f34a5e5f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (name, email, password) => { 
    try {
        const res = await createUserWithEmailAndPassword(auth, email, password);
        const user = res.user;
        await addDoc(collection(db, "users"), {
            uid: user.uid, 
            name: name,
            email: email,
            authProvider: "local"
        });
    } catch (error) {
        console.log(error);
        toast.error(error.code.split('/')[1].replace(/-/g, ' '));
    }
}

const signin = async (email, password) => {
    try {
        await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
        console.log(error);
        toast.error(error.code.split('/')[1].replace(/-/g, ' '));
    }
}

const signout = () => {
    signOut(auth);
}

export { auth, db, signup, signin, signout };