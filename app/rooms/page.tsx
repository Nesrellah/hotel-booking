import Link from "next/link";
import NavBar from "../components/NavBar";
import RoomsList from "../components/RoomsList";

interface props {
    searchParams: Promise<{ category?: string } | {category?: string}>
}

export default async function RoomsPage({searchParams}: props) {
    const resolvedParam = await searchParams;

    const activeCategory = resolvedParam?.category || "Luxury";
    const CATEGORIES = ["Luxury", "Family", "Double Bed"];
    return (
        <main>
            <NavBar />
            <div className="flex justify-center gap-13 p-5 text-[#8C8C8C] ">
                {CATEGORIES.map((cat) => (
                    <Link
                    key={cat}
                    href={`/rooms?category=${encodeURIComponent(cat)}`}
                    className={`cursor-pointer transition-colors ${
                    activeCategory.toLowerCase() === cat.toLowerCase()
                    ? "text-[#BEAC8F] font-semibold underline underline-offset-[6px]"
                    : "hover:text-[#BEAC8F]"}`}>
                        {cat}
                    </Link>
                ))}
            </div>
            <RoomsList category={activeCategory}/>
        </main>
    )
}