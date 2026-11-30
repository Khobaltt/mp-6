import Header from "@/components/Header";
import SignInBox from "@/components/SignInBox";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 bg-orange-100">
      <Header title="CS 303 OAuth" subtitle="This project handles user account authentication"/>
      <SignInBox/>
    </div>
  );
}
