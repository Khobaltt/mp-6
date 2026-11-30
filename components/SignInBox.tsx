import { signIn } from "@/auth";

const buttonClass = "w-full rounded-lg border-2 border-amber-900 bg-white m-auto p-2 text-lg text-amber-900 font-bold hover:bg-amber-50"

export default function SignInBox() {
    return (
        <div className="flex flex-col rounded-lg border-2 border-amber-900 w-lg bg-orange-200 m-auto p-4">
            <p className="text-amber-900 text-lg mb-8">Select your preferred sign-in method</p>

            <form
                className="flex flex-col gap-4"
                action={async (formData: FormData) => {
                    "use server";

                    const provider = formData.get("provider");
                    if (provider === "github") {
                        await signIn(
                            provider,
                            {redirectTo: "/profile"},
                            {prompt: "select_account"},
                        );
                }
                }}
            >
                <button type="submit" name="provider" value="github" className={buttonClass}>
                    Sign in with GitHub
                </button>
            </form>
        </div>
    )
}