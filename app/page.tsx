import Image from "next/image";
import NavBar from "./components/NavBar";
import Button from './components/ui/Button';
import RoomSection from "./components/RoomSection";
import getRooms from "@/app/libs/rooms";
import BookingWidget from "./components/BookingWidget";



export default async function Home() {
  const rooms =  await getRooms();
  return (
    <>
      <main>
        <NavBar />
        <section className="bg-[#F8F8F8] w-full min-h-[calc(100vh-110px)]">
          <div className="max-w-7xl mx-auto py-12 px-8 ">
          <div className="grid grid-cols-1 md:grid-cols-2 items-center">

            <div className="space-y-4">
              <h1 className="text-sm font-medium text-[#8C8C8C] uppercase tracking-widest">THE ULTIMATE LUXARY EXPERIENCE</h1>
              <h1 className="text-5xl font-medium leading-tight">The Perfect <br />  Base For You</h1>
              <div>
                <Button className="cursor-pointer text-[#F2EEE7] uppercase bg-[#BEAC8F] px-6 py-3 hover:bg-[#DBB069] ">take a tour</Button>
                <Button className="cursor-pointer hover:text-white transition-colors border border-[#8C8C8C] ml-2 hover:bg-[#8C8C8C] text-[#8C8C8C] uppercase bg-none px-6 py-3 ">Learn More</Button>
              </div>

            </div>
              <div className="relative md:h-110 h-50 w-100 overflow-hidden">
                <Image 
                src = '/hero-room.png'
                alt = 'Luxury Hotel Room'
                fill
                className="object-cover"
                priority />
              </div>
          </div>
          <BookingWidget />
          </div>
        </section>
        <RoomSection rooms = {rooms}/>
      </main>
    </>
  );
}
