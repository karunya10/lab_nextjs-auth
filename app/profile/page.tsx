import { auth } from "@/auth";
import Link from "next/link";


export default async function ProfilePage() {
  const session = await auth();

  if (!session?.user) {
    return <p>Access Denied</p>;
  }

  return (
    <main className="flex flex-col justify-center items-center gap-5 bg-amber-200">
      <h1 className="text-3xl font-bold text-black">Profile</h1>
      {/* <Image src={session.user.image ? session.user.image : "" }/> */}
      <img
        className="rounded-lg"
        src={session?.user?.image ? session.user.image : ""}
      />
      <p className="mt-4 text-black">
        Welcome to your profile, {session?.user?.name}!
      </p>
      <Link href="/" className="text-black">
        Home
      </Link>
    </main>
  );
}
