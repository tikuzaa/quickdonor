import { SignupForm } from "@/components/signup-form";
import { Button } from "@/components/ui/button";

export default function Signup() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-red-900/92 p-6 md:p-10">
      <a href="/">
      <Button className="absolute top-4 right-3 h-10 bg-red-900 hover:bg-red-900/80">
        <img src="home2.png" alt="" className="h-4"/> 
        <span className=" text-white">Home</span>
        </Button>
        </a>
      <div className="w-full max-w-sm">
        <SignupForm />
      </div>
    </div>
  );
}
