export interface Review {
    id: string;
    author: string;
    rating: number;
    date?: string;
    comment: string;
    avatar?: string;
}

export interface Room {
    id : string;
    name: string;
    category: string;
    pricePerNight: number;
    rating: number;
    sqft: number;
    maxGuests: number;
    beds: string;
    image: string;
    description: string;
    amenities: string[];
    reviews: Review[];
    
}