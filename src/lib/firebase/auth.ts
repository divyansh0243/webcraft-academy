import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendEmailVerification,
  sendPasswordResetEmail,
  updateProfile,
  deleteUser,
  getIdTokenResult,
  type User,
} from "firebase/auth";
import { getFirebaseServices } from "./client";

export async function registerStudentAccount(
  email: string,
  password: string,
  displayName: string
): Promise<User> {
  const { auth } = getFirebaseServices();
  if (!auth) throw new Error("Firebase Authentication is not configured.");
  const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
  await updateProfile(cred.user, { displayName: displayName.trim().slice(0, 100) });
  try {
    await sendEmailVerification(cred.user);
  } catch {
    // Do not block registration if verification email delivery is throttled in test environments.
  }
  return cred.user;
}

export async function loginStudentAccount(email: string, password: string): Promise<User> {
  const { auth } = getFirebaseServices();
  if (!auth) throw new Error("Firebase Authentication is not configured.");
  const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
  return cred.user;
}

export async function logoutStudentAccount(): Promise<void> {
  const { auth } = getFirebaseServices();
  if (!auth) return;
  await signOut(auth);
}

export async function requestPasswordReset(email: string): Promise<void> {
  const { auth } = getFirebaseServices();
  if (!auth) throw new Error("Firebase Authentication is not configured.");
  await sendPasswordResetEmail(auth, email.trim());
}

export async function resendVerificationEmail(user: User): Promise<void> {
  await sendEmailVerification(user);
}

export async function checkIsAdminClaim(user: User): Promise<boolean> {
  try {
    const tokenResult = await getIdTokenResult(user);
    return tokenResult.claims.admin === true;
  } catch {
    return false;
  }
}

export async function deleteCurrentStudentAuthAccount(user: User): Promise<void> {
  await deleteUser(user);
}
