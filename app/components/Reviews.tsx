'use client'

import { ChevronDown, ChevronUp, Star } from "lucide-react";
import { useState } from "react";
import { Review } from "../types/rooms";

interface props {
    reviews : Review[];
}

export default function Reviews({ reviews } : props) {
    const [showReviews, setShowReviews] = useState(false);
    
    return(
    <div>
        <div
            onClick={() =>setShowReviews(!showReviews)}
            className="flex items-end gap-0 cursor-pointer py-3">
                <span>Reviews ({
                    reviews?.length || 0})</span>
                {showReviews ? <ChevronUp size={18}/> : <ChevronDown size={18}/>}
            
        </div>
        {showReviews && (
            <div>
                {reviews && reviews.length > 0 ? (
                    reviews.map((rev) => {
                        console.log("Review item:", rev.avatar);
                        return (
                        <div key={rev.id} className=" bg-[#F8F8F8] max-w-2xl my-3 py-2">
                            <div className="flex items-center">
                            <div className="h-12 w-12 m-3 ">
                                <img 
                                src={rev.avatar}
                                alt={rev.author}
                                className="w-full h-full object-cover overflow-hidden rounded-full"/>
                                </div>
                            <div className="">
                                <h1>{rev.author}</h1>
                                <h1>{rev.comment}</h1>
                                <div className="flex gap-1">
                                {[...Array(5)].map((_,index) =>{
                                const starValue = index + 1;

                                const isFilled = starValue <= Math.floor(rev.rating);

                                const isHalf = !isFilled && starValue - 0.5 >= rev.rating;

                                return(
                                <Star key={index} className ="w-3 h-4 text-[#F2EEE7]" fill = {isFilled || isHalf ? "#BEAC8F" : "white"}/>
                                    )
                                })} 
                                </div>
                            </div>
                            </div>
                        </div>
                        )
                    })
                ): (
                     <h1>No reviews yet for this room</h1>
                )}
            </div>
            )}
    </div>
    )
}