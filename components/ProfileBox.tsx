import { redirect } from "next/navigation";
import {auth, signOut} from "@/auth";

export default async function ProfileBox() {
    const session = await auth();

    if (!session?.user) {
        redirect("/");
    }

    const { image, name, email } = session.user;

    return (
        <div className="flex flex-row rounded-lg border-2 border-amber-900 w-lg bg-orange-200 m-auto p-4">
            {image &&
                <img
                    src={image}
                    alt="your profile picture"
                    width={96}
                    height={96}
                    className="size-28 rounded-full border-2 border-amber-900 my-auto mr-8"
                />
            }
            <div className="flex flex-col">
                <p className="text-amber-900 text-lg font-bold">{name}</p>
                <p className="text-amber-900 text-lg mb-4">{email}</p>

                <form
                    action={async () => {
                        "use server";
                        await signOut({redirectTo: "/"});
                    }}
                >
                    <button type="submit" className="w-full rounded-lg border-2 border-amber-900 bg-white m-auto p-2 text-lg text-amber-900 font-bold hover:bg-amber-50">Sign Out</button>
                </form>
            </div>
        </div>
    )
}