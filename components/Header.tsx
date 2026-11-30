import type {HeaderProps} from "@/type/ComponentProps";

export default function Header( {title, subtitle}: HeaderProps ) {
    return (
        <div className="bg-orange-200 border-b-2 border-amber-900 p-4">
            <h1 className="text-amber-900 text-4xl font-bold pb-2">{title}</h1>
            <p className="text-amber-900 text-lg">{subtitle}</p>
        </div>
    )
}