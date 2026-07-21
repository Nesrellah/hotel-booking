import getRooms from "@/app/libs/rooms"
import { notFound } from "next/navigation";
import NavBar from "@/app/components/NavBar";
import RoomDetailCard from "@/app/components/RoomDetailCard";

interface props {
    params: Promise<{ id: string}>
}

export default async function RoomDetailPage({ params }: props) {
    const {id} = await params;

    const rooms = await getRooms();
    const room = rooms.find((room) => room.id === id);
    if(!room){
        notFound();
    }

    return(
        <main>
            <NavBar />
            <RoomDetailCard room={room} />
        </main>
    )
}