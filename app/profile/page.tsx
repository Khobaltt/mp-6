import { Suspense } from "react";

import Header from "@/components/Header";
import ProfileBox from "@/components/ProfileBox";

export default function ProfilePage() {
    return (
        <div className="flex flex-col flex-1 bg-orange-100">
            <Header title="Profile" subtitle="See your account information here"/>
            <Suspense
                fallback={
                    <p>Loading your profile...</p>
                }
            >
                <ProfileBox/>
            </Suspense>
        </div>
    )
}