import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen items-center p-5  bg-zinc-50 font-sans dark:bg-black">
      <h1 className="text-4xl font-bold my-5">Welcome to Our App</h1>
      <Button asChild size="lg">
        <Link href="/auth/login">Signin / signup</Link>
      </Button>
    </div>
  );
}
