import { revalidatePath } from "next/cache";
import { Room } from "../types/rooms";

export default async function getRooms(): Promise<Room[]>{
    const res = await fetch(`http://localhost:5001/rooms`,
        {   
            cache: "no-store",
            // next: {revalidate: 3600}
        }
    )
    
    if(!res.ok) throw new Error("Something wrong while fetching rooms")

    return res.json()
}