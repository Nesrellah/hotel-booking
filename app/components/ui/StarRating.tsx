import { Star } from "lucide-react";

interface StarRatingProps {
    rating: number
}

export default function StarRating({rating} : StarRatingProps) {

    return(
        <div className="flex gap-1">
           {[...Array(5)].map((_,index) =>{
            const starValue = index + 1;

            const isFilled = starValue <= Math.floor(rating);

            const isHalf = !isFilled && starValue - 0.5 >= rating;

            return(
                <Star key={index} className ="w-5 h-5 text-[#F2EEE7]" fill = {isFilled || isHalf ? "#BEAC8F" : "white"}/>
            )
        })} 
        </div>
    )
}