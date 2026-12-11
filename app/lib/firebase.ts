import { getApp, getApps, initializeApp } from "firebase/app";
import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  getAuth,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User,
} from "firebase/auth";
import {
  collection,
  doc,
  getDoc,
  getCountFromServer,
  getFirestore,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  getDocs,
  Timestamp,
  where,
} from "firebase/firestore";
import { getDownloadURL, getStorage, ref, uploadBytes } from "firebase/storage";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

function getFirebaseApp() {
  if (!firebaseConfig.apiKey || !firebaseConfig.projectId || !firebaseConfig.appId) {
    throw new Error("Firebase is not configured. Add the VITE_FIREBASE_* values to your environment.");
  }
  return getApps().length ? getApp() : initializeApp(firebaseConfig);
}

export function getFirebaseAuth() {
  return getAuth(getFirebaseApp());
}

export function getFirebaseDb() {
  return getFirestore(getFirebaseApp());
}

export function getFirebaseStorage() {
  return getStorage(getFirebaseApp());
}

function userProfileRef(uid: string) {
  return doc(getFirebaseDb(), "users", uid);
}

function verificationActionSettings(email: string) {
  return {
    url: `${window.location.origin}/login?email=${encodeURIComponent(email)}&verified=1`,
  };
}

export async function ensureUserProfile(user: User, name?: string) {
  const profile = userProfileRef(user.uid);
  const existing = await getDoc(profile);
  const displayName = name?.trim() || user.displayName || user.email?.split("@")[0] || "Member";
  await setDoc(profile, {
    uid: user.uid,
    name: displayName,
    email: user.email?.toLowerCase() ?? "",
    photoURL: user.photoURL ?? (existing.exists() ? existing.data().photoURL : null) ?? null,
    role: existing.exists() ? existing.data().role : "member",
    ...(existing.exists() ? {} : { createdAt: serverTimestamp() }),
    updatedAt: serverTimestamp(),
  }, { merge: true });
}

export async function registerWithEmail(name: string, email: string, password: string) {
  const credential = await createUserWithEmailAndPassword(getFirebaseAuth(), email.trim().toLowerCase(), password);
  await updateProfile(credential.user, { displayName: name.trim() });
  try {
    await sendEmailVerification(credential.user, verificationActionSettings(credential.user.email ?? email));
  } finally {
    await signOut(getFirebaseAuth());
  }
}

export async function loginWithEmail(email: string, password: string) {
  const credential = await signInWithEmailAndPassword(getFirebaseAuth(), email.trim().toLowerCase(), password);
  if (!credential.user.emailVerified) {
    try {
      await sendEmailVerification(credential.user, verificationActionSettings(credential.user.email ?? email));
    } finally {
      await signOut(getFirebaseAuth());
    }
    throw new Error("auth/email-not-verified");
  }
  await ensureUserProfile(credential.user);
}

export async function loginWithGoogle() {
  const credential = await signInWithPopup(getFirebaseAuth(), new GoogleAuthProvider());
  if (!credential.user.emailVerified) {
    await signOut(getFirebaseAuth());
    throw new Error("auth/email-not-verified");
  }
  await ensureUserProfile(credential.user);
}

export async function logout() {
  await signOut(getFirebaseAuth());
}

export async function saveCircleMatch(uid: string, answers: Record<string, string>) {
  await setDoc(doc(getFirebaseDb(), "circleMatches", uid), {
    uid,
    answers,
    updatedAt: serverTimestamp(),
  }, { merge: true });
}

export async function getCircleMatch(uid: string) {
  const snapshot = await getDoc(doc(getFirebaseDb(), "circleMatches", uid));
  return snapshot.exists() ? snapshot.data().answers as Record<string, string> : null;
}

export async function savePracticeSession(input: {
  uid: string;
  promptId: string;
  prompt: string;
  durationSeconds: number;
  transcript: string;
  fluency: number;
  relevance: number;
  wordsPerMinute: number;
  fillerCount: number;
}) {
  const sessions = collection(getFirebaseDb(), "users", input.uid, "practiceSessions");
  await setDoc(doc(sessions), { ...input, createdAt: serverTimestamp() });
}

export async function getPracticeSummary(uid: string) {
  const sessions = collection(getFirebaseDb(), "users", uid, "practiceSessions");
  const recentCutoff = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const [snapshot, totalCount, weeklyCount] = await Promise.all([
    getDocs(query(sessions, orderBy("createdAt", "desc"), limit(90))),
    getCountFromServer(sessions),
    getCountFromServer(query(sessions, where("createdAt", ">=", Timestamp.fromMillis(recentCutoff)))),
  ]);
  const sessionsData = snapshot.docs.map((item) => item.data());
  const practiceDays = new Set(sessionsData.map((item) => {
    const date = item.createdAt?.toDate?.() as Date | undefined;
    return date ? `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}` : "";
  }).filter(Boolean));
  return {
    totalSessions: totalCount.data().count,
    sessionsThisWeek: weeklyCount.data().count,
    activeDays: practiceDays.size,
  };
}

export async function getMemberProfile(uid: string) {
  const snapshot = await getDoc(userProfileRef(uid));
  return snapshot.exists() ? snapshot.data() : null;
}

export async function uploadProfilePhoto(uid: string, file: File) {
  if (!file.type.startsWith("image/")) throw new Error("Choose an image file.");
  if (file.size > 5 * 1024 * 1024) throw new Error("Choose an image smaller than 5 MB.");
  const photoRef = ref(getFirebaseStorage(), `users/${uid}/avatar`);
  await uploadBytes(photoRef, file, { contentType: file.type });
  const photoURL = await getDownloadURL(photoRef);
  await setDoc(userProfileRef(uid), { photoURL, updatedAt: serverTimestamp() }, { merge: true });
  return photoURL;
}

export function getFirebaseErrorMessage(error: unknown) {
  const code = error instanceof Error ? error.message : "";
  if (code.includes("auth/email-not-verified")) return "Your email is not verified. We sent you a new verification link.";
  if (code.includes("auth/email-already-in-use")) return "User already exists. Please sign in";
  if (code.includes("auth/invalid-credential") || code.includes("auth/wrong-password") || code.includes("auth/user-not-found")) return "Email or password is incorrect";
  if (code.includes("auth/weak-password")) return "Choose a stronger password (at least 12 characters).";
  if (code.includes("auth/invalid-email")) return "Enter a valid email address.";
  if (code.includes("auth/popup-closed-by-user")) return "Google sign-in was closed before it finished.";
  if (code.includes("auth/unauthorized-domain")) return "This domain is not authorized for Firebase sign-in.";
  if (code.includes("auth/operation-not-allowed")) return "Enable this sign-in method in Firebase Authentication settings.";
  if (code.includes("auth/network-request-failed")) return "Network error. Check your connection and try again.";
  if (code.includes("Firebase is not configured")) return code;
  return "We couldn't complete that request. Please try again.";
}

