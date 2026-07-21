'use client'

import Button from "./ui/Button";
import {useRouter } from 'next/navigation'
import { useAppDispatch, useAppSelector } from "@/app/store/hooks";
import { setCheckIn, setCheckOut, setGuests } from "../store/slices/bookingSlice";
import DateSelector from "./ui/DateSelector";
import GuestSelector from "./ui/GuestSelector";


export default function BookingWidget() {
    const router = useRouter();
    const dispatch = useAppDispatch();

    const { checkIn, checkOut, guests } = useAppSelector((state) => state.booking)

    const handleRoomSelection = () => {
        router.push('/rooms')
    }

    return (
        <div className="relative z-10 -mt-16 bg-white max-w-3xl py-6 px-12 shadow-lg grid grid-cols-2 md:grid-cols-4 gap-4 items-center">
            {/* check in */}
            <DateSelector
            label="Check in"
            selectedDateString={checkIn}
            onSelect={(dateStr) => dispatch(setCheckIn(dateStr))}
            />
            {/* check out */}
            <DateSelector
            label="Check out"
            selectedDateString={checkOut}
            onSelect={(dateStr) => dispatch(setCheckOut(dateStr))}
            />
            
            {/* Guests */}
            <GuestSelector 
            guests={guests} 
            onChange={(count) => dispatch(setGuests(count))} 
            min={1}
            max={10}/>
            {/* Book now button */}
            <div className="pb-4 md:pb-0 md:pr-4">
                <Button onClick={handleRoomSelection} className="cursor-pointer text-[#F2EEE7] uppercase bg-[#BEAC8F] px-3 py-3 hover:bg-[#DBB069] ">Select Room</Button> 
            </div>

          </div>
    )
}