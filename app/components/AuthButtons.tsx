import { signIn, signOut } from "@/auth";
import Link from "next/link";

export function SignIn() {
  return (
    <form
      action={async () => {
        "use server";
        await signIn("github");
      }}
    >
      <button
        type="submit"
        className="px-4 py-2 bg-blue-600 text-white rounded-md"
      >
        Sign in with GitHub
      </button>
    </form>
  );
}

export function SignOut() {
  return (
    <form
      action={async () => {
        "use server";
        await signOut();
      }}
    >
      <button
        type="submit"
        className="px-4 py-2 bg-red-600 text-white rounded-md"
      >
        Sign Out
      </button>
    </form>
  );
}

export function ProfileButton() {
  return (
    <Link href="/profile">
      <button className="px-4 py-2 bg-pink-200 text-black rounded-md">
        Check your Profile
      </button>
    </Link>
  );
}
