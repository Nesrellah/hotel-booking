'use client'
import { ChevronsUp, ChevronDown, ChevronUp } from "lucide-react";

interface props {
    guests: number;
    onChange: (count: number) => void
    min?: number
    max?: number
}

export default function GuestSelector({guests, onChange, min = 1, max = 10}: props){
    const handleIncrement = () => {
        if(guests < max) onChange(guests + 1)
    }
    const handleDecrement = () => {
        if(guests > min ) onChange(guests - 1)
    }
    return (
        <div className="pb-4 md:pb-0 md:pr-4">
        <p className=" uppercase text-xs text-[#8C8C8C] font-semibold tracking-wider mb-1">Guests</p>

        <div className="flex items-baseline gap-2">

          <span className="text-3xl font-semibold">{
            guests < 10 ? `0${guests}` : guests}</span>
          
          <div className="flex flex-col gap-0">
            <button
            type="button"
            onClick={handleIncrement}
            disabled = {guests >= max}
            className="p-0.5 text-[#8C8C8C] hover:text-black disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-colors">
                <ChevronUp className= "w-3 h-3 stroke-[3]"/>
            </button>
            <button
            type="button"
            onClick={handleDecrement}
            disabled = {guests <= min}
            className="p-0.5 text-[#8C8C8C] hover:text-black disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-colors">
                <ChevronDown className= "w-3 h-3 stroke-[3]"/>
            </button>

          </div>
        </div>
      </div>)
}