'use client'

import { Room } from "@/app/types/rooms"
import Button from "@/app/components/ui/Button"
import StarRating from "./ui/StarRating";
import Reviews from "./Reviews";
import Link from "next/link";
import { useAppDispatch } from "../store/hooks";
import { setSelectedRoomName } from "../store/slices/bookingSlice";
import { useRouter } from 'next/navigation'

interface props {
    room: Room;
}


export default function RoomDetailCard({room} : props) {
    const dispatch = useAppDispatch();
    const router = useRouter();

    const handleSelectedRoom = (roomName: string) =>{
        dispatch(setSelectedRoomName(roomName),
        router.push('/booking')
    )
    }
    return(
        <div >
            <div className="w-full aspect-[16/9] md:aspect-[21/9] relative overflow-hidden">
                <img 
                src={room.image}
                alt={room.name}
                className="w-full h-full object-cover"/>
            </div>
            <div className="py-6 px-12">
                <div className="flex gap-20">
                    <h1 className="text-2xl font-bold">{room.name}</h1>
                    <h1 className="text-2xl ">{room.pricePerNight}/<span className="text-base text-[#8C8C8C] font-semibold">night</span></h1>
                </div>
                <div>
                    <StarRating rating={room.rating} />
                    <p className="mt-3">{room.beds}</p>
                    <p className="my-3">{room.description}</p>
                    <div>
                        <p>
                            <span className="font-bold">Max guest:</span> {room.maxGuests} &nbsp;&nbsp; 
                            <span className="font-bold">size:</span> {room.sqft} ft
                        </p>
                        <p>
                            <span className="font-bold">amenities:</span> {room.amenities.join(", ")}
                        </p>
                    </div>
                    <Reviews reviews={room.reviews} />
                    <Button
                    onClick={() => handleSelectedRoom(room.name)}
                     className="my-3 cursor-pointer text-[#F2EEE7] uppercase bg-[#BEAC8F] px-6 py-3 hover:bg-[#DBB069] ">Book Now</Button> 
                </div>
            </div>
        </div>
    )
}