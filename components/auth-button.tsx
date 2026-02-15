"use client";
import { Github, Loader2, LogOut } from "lucide-react";
import { Button } from "./ui/button";
import { signIn, signOut, useSession } from "@/lib/auth-client";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

const AuthButton = () => {
  const { data: session, isPending } = useSession();

  if (isPending) {
    <div className="flex items-center gap-2 text-muted-foreground">
      <Loader2 className="w-4 h-4 mb-2 animate-spin" />
      Loading...
    </div>;
  }

  const signInButton = async () => {
    await signIn.social({
      provider: "github",
    });
  };

  return (
    <>
      {!session?.user ? (
        <Button onClick={signInButton}>
          <Github className="w-4 h-4 mr-2" />
          Sign in with GitHub
        </Button>
      ) : (
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 cursor-pointer">
            <Avatar className="w-8 h-8">
              <AvatarImage
                src={session.user.image || ""}
                alt={session.user.name || "User"}
              />
              <AvatarFallback>{session.user.name?.[0] || "U"}</AvatarFallback>
            </Avatar>
            <span className="text-sm">
              {session.user.name || session.user.email}
            </span>
          </div>
          <Button
            className="cursor-pointer"
            size={"sm"}
            variant={"outline"}
            onClick={() => signOut()}
          >
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Button>
        </div>
      )}
    </>
  );
};

export default AuthButton;
