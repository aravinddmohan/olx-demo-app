import { signInWithPopup, GoogleAuthProvider, signOut } from "firebase/auth";
import { auth } from "../firebase";
import { doc, setDoc } from "firebase/firestore";
import { db } from "../firebase";

export default function Auth({ user }) {
  async function loginWithGoogle() {
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(auth, provider);

    const u = result.user;

    await setDoc(
      doc(db, "users", u.uid),
      {
        name: u.displayName,
        email: u.email,
        role: "buyer",
      },
      { merge: true },
    );
  }

  async function logout() {
    await signOut(auth);
  }

  return (
    <div className="flex justify-between items-center">
      {!user ? (
        <button
          onClick={loginWithGoogle}
          className="bg-blue-500 hover:bg-blue-400 px-4 py-2 rounded font-semibold transition"
        >
          Login with Google
        </button>
      ) : (
        <>
          <div className="flex flex-col">
            <span className="text-sm text-gray-400">Logged in as</span>

            <span className="text-sm font-medium">{user.email}</span>
          </div>

          <button
            onClick={logout}
            className="bg-red-500 hover:bg-red-400 px-3 py-1 rounded text-sm"
          >
            Logout
          </button>
        </>
      )}
    </div>
  );
}
