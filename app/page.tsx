import { SignIn, SignOut, ProfileButton } from "./components/AuthButtons";
import { auth } from "@/auth";

export default async function Home() {
  const session = await auth();
  return (
    <div className="text-center font-extrabold bg-slate-400 h-[100vh] py-[30vh]">
      <h1 className="font-extrabold text-black">
        Welcome to the Lesson on Auth 😀😀😀
      </h1>
      {session?.user ? (
        <>
          <div className="flex flex-col justify-center items-center border-slate-100">
            <h1>Hi {session.user.name}!!</h1>
            <h2>I am your Friend</h2>
            <h3>
              Guess What? I am not friends with everyone, I am only friends with
              those Logged-in. It is a secret.
            </h3>
            <ProfileButton />
            <SignOut />
          </div>
        </>
      ) : (
        <>
          <div className="flex flex-col justify-center items-center border-slate-100">
            <h2 className="font-extrabold  text-black">
              Am I your friend? Log-in to check 😀
            </h2>
            <SignIn />
          </div>
        </>
      )}
    </div>
  );
}
