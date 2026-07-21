'use client'
import { useState } from "react"
import Button from "./ui/Button";
import Link from "next/link";

interface Room {
    id: string;
    name: string;
    image: string;
    category: string;
}

interface props {
    rooms: Room[]
}

export default function RoomSection({rooms}: props) {

    const CATEGORIES = ["Luxury", "Family", "Double Bed"]
    const [activeCategory, setActiveCategory] = useState("Luxury");
    const topFiveCategory = rooms.filter((room) => room.category.toLowerCase() === activeCategory.toLowerCase()).slice(0,5);
    const leftGridRooms = topFiveCategory.slice(0,4);
    const rightGridRoom = topFiveCategory[4];
    return(
        <section>
            <div className="p-8 flex justify-between">
                <h1 className="font-medium uppercase text-4xl tracking-wider">Rooms</h1>
                <div className="flex gap-13 pr-3  text-[#8C8C8C] ">
                    {CATEGORIES.map((category) => (
                        <p
                        key = {category}
                        onClick={() => setActiveCategory(category)}
                        className={`cursor-pointer transition-all duration-300 tracking-wide decoration--2 ${
                            activeCategory == category 
                            ? "text-[#BEAC8F] font-semibold underline underline-offset-[6px]" 
                            : "hover:text-[#BEAC8F] border-transparent"}`}
                        >
                            {category}
                        </p>
                    ))}
                </div>
            </div>
            <div className="max-w-6xl mx-auto py-9">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Left 2 grid */}
                    <div className="md:col-span-2 grid md:grid-cols-2 gap-6">
                        {leftGridRooms.map((room) => 
                        <div key={room.id}  className=" w-full h-64 overflow-hidden ">
                            <Link href={`/rooms/${room.id}`}>
                            <img
                            src={room.image}
                            alt={room.name}
                            className="w-full h-64 object-cover transition-transform duration-500 ease-in-out hover:scale-130 cursor-pointer"
                            />
                            </Link>
                            
                        </div>)}
                    </div>
                    {/* Right grid */}
                    <div className="md:col-span-1 h-full flex">
                        <div className="w-full h-full overflow-hidden">
                        <Link href={`/rooms/${rightGridRoom.id}`}>
                        <img
                        key={rightGridRoom.id} 
                        src={rightGridRoom.image}
                        alt={rightGridRoom.name}
                        className="w-full h-full object-cover cursor-pointer transition-transform duration-500 ease-in-out hover:scale-130"
                        />
                        </Link>    
                        </div>
                    </div>
                </div>
                <div className="flex justify-center">
                    <Link href={`/rooms?category=${encodeURIComponent(activeCategory)}`}>
                        <Button className="mt-9 cursor-pointer text-[#F2EEE7] uppercase bg-[#BEAC8F] px-6 py-3 hover:bg-[#DBB069] ">View all</Button> 
                    </Link>
                </div>
            </div>
          
        </section>
    )
}