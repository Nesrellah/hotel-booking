'use client'

import { useRouter } from "next/navigation"
import NavBar from "../components/NavBar"
import { useAppDispatch, useAppSelector } from "../store/hooks"
import { useState } from "react"
import { ArrowLeft } from "lucide-react"
import DateSelector from "../components/ui/DateSelector"
import { setCheckIn, setCheckOut, setGuests } from "../store/slices/bookingSlice"
import GuestSelector from "../components/ui/GuestSelector"
import Button from "../components/ui/Button"

const formFields = [
    { name: 'firstName', label: 'FIRST NAME', placeholder: 'Enter your first name', type: 'text' },
    { name: 'lastName', label: 'LAST NAME', placeholder: 'Enter your last name', type: 'text' },
    { name: 'email', label: 'EMAIL', placeholder: 'Example@gmail.com', type: 'email' },
    { name: 'phone', label: 'PHONE NUMBER', placeholder: 'Enter your number here', type: 'tel' },
]

export default function BookingPage(){
    const router = useRouter()
    const dispatch = useAppDispatch()

    const { checkIn, checkOut, guests, selectedRoomName } = useAppSelector((state) => state.booking)

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
    })
    const [errors, setErrors ] = useState<Record<string, string>>({})
    
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const target = e.target as HTMLInputElement
        const fieldName = target.name
        const fieldValue = target.value

        setFormData((prev) => ({ ...prev, [fieldName]: fieldValue }))

        if (errors[fieldName]) {
            setErrors((prev) => ({ ...prev, [fieldName]: '' }))
        }
    }

    const validateForm = () => {
        const newErrors: Record<string, string> = {}

        if (!formData.firstName.trim()){
            newErrors.firstName = 'First name is required'
        }
        if (!formData.lastName.trim()){
            newErrors.lastName = 'Last name is required'
        }
        if (!formData.email.trim()){
            newErrors.email = 'Email is required'
        } else if(!formData.email.toLowerCase().endsWith('@gmail.com')) {
            newErrors.email = 'Must end with @gmail.com'
        }
        if (!formData.phone.trim()) {
            newErrors.phone = 'Phone number is required'
        } else if (!/^\+?[0-9]{7,15}$/.test(formData.phone.trim())) {
            newErrors.phone = 'Please enter a valid phone number'
        }
        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }
    
    const handleFinishBooking = () => {
        if(!validateForm()) return

        alert("Booking submitted successfully")
    }

    return(
        <div className="bg-[#F8F8F8] min-h-screen p-6 md:p-12 flex flex-col">
            <div className="max-w-2xl mx-auto bg-white w-full shadow-sm p-8 md:p-10 my-auto">
                <button 
                className="flex items-center cursor-pointer gap-2 font-semibold text-xs tracking-wider text-[#8C8C8C]"
                onClick = {() => router.back()}
                >
                    <ArrowLeft className="w-4 h-4"/> Back
                </button>

                <div className="my-3">
                    <p className="text-lg font-semibold">
                        Selected Room: <span className="font-bold uppercase">{selectedRoomName || 'No Room Selected'}</span>
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {formFields.map((field)=>{
                        const fieldName = field.name as keyof typeof formData
                        const hasError = !!errors[fieldName]
                        return(
                        <div key={field.name}>
                            <label className="block text-sm text-[#8C8C8C] tracking-wider mb-2 font-semibold">
                                {field.label}
                            </label>
                            <input
                            type={field.type}
                            name={field.name}
                            value={formData[fieldName] || ''}
                            onChange={handleInputChange}
                            placeholder={field.placeholder}
                            className={`bg-[#D9D9D9] w-full text-sm p-3 outline-none focus:ring-1 text-black ${
                            hasError ? "border border-red-500 focus:ring-red-500": "focus:ring-[#BEAC8F]"}`}/>

                            {hasError && (
                                <p className="text-xs text-red-500 mt-1 font-medium">{errors[fieldName]}</p>
                            )}
                        </div>
                    )
                    })}
                </div>
                <div className="pt-4 grid grid-cols-1 md:grid-cols-3">
                    <DateSelector
                    label="CHECK IN"
                    selectedDateString={checkIn}
                    onSelect={(dateStr) => dispatch(setCheckIn(dateStr))}
                    />
                    <DateSelector
                    label="CHECK OUT"
                    selectedDateString={checkOut}
                    onSelect={(dateStr) => dispatch(setCheckOut(dateStr))}
                    />
                    <GuestSelector
                     guests={guests}
                    onChange={(count) => dispatch(setGuests(count))}
                    min={1}
                    max={10}
                    />
                </div>
                <div className="flex justify-center">
                    <Button
                        type="button"
                        onClick={handleFinishBooking}
                        className="my-3 cursor-pointer text-[#F2EEE7] uppercase bg-[#BEAC8F] px-6 py-3 hover:bg-[#DBB069]">
                        Finish booking
                    </Button> 
                </div>
            </div>
        </div>
    )
}