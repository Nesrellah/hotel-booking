import Card from "./ui/Card";
import getRooms from "../libs/rooms";
import Button from "./ui/Button";
import StarRating from "./ui/StarRating";
import Link from "next/link";

interface props {
    category: string;
}

export default async function RoomsList( {category} : props) {
    const rooms = await getRooms();
    const roomsInCateroy = rooms.filter((room) => room.category === category);

    return(
        <div className="flex flex-col max-w-7xl mx-auto gap-8 px-8">
            {roomsInCateroy.map((room) => (
                <Card key={room.id} className="bg-[#F2EEE7] flex flex-col md:flex-row overflow-hidden">
                    <div className=" md:w-1/3 h-76 shrink-0">
                        <img 
                        src={room.image}
                        alt={room.name}
                        className="w-full h-full object-cover" />
                    </div>

                    <div className="flex-1 flex flex-col justify-between p-6">
                        <h1 className="uppercase font-semibold text-2xl "> {room.name}</h1>
                        <StarRating rating={room.rating}/>
                        <p>{room.beds}</p>
                        <p className="my-3">{room.description}</p>
                        <div className="flex ml-20 items-center gap-24">
                            <h1 className="text-2xl ">{room.pricePerNight}/<span className="text-base text-[#8C8C8C] font-semibold">night</span></h1>
                            <Link href={`/rooms/${room.id}`} >
                                <Button className="cursor-pointer hover:text-white transition-colors border border-[#8C8C8C] ml-2 hover:bg-[#8C8C8C] text-[#8C8C8C] uppercase bg-none px-6 py-3 my-3 ">view detail</Button>
                            </Link>
                        </div>
                    </div>
                </Card>

            ))}
        </div>
    )
}