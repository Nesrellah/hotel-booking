import {createSlice, PayloadAction } from '@reduxjs/toolkit'
import {format, addDays} from 'date-fns'

export interface BookingState {
    checkIn: string;
    checkOut: string;
    guests: number;
    selectedRoomName: string;
}
const today = new Date()
const tomorrow = addDays(today, 1)

const initialState: BookingState = {
    checkIn: format(today, 'yyyy-MM-dd'),
    checkOut: format(tomorrow, 'yyyy-MM-dd'),
    guests: 1,
    selectedRoomName: ''
}

export const bookingSlice = createSlice({
    name: 'booking',
    initialState,
    reducers: {
        setCheckIn: (state, action: PayloadAction<string>) => {
            state.checkIn = action.payload
        },
        setCheckOut: (state, action: PayloadAction<string>) => {
            state.checkOut = action.payload
        },
        setGuests: (state, action: PayloadAction<number>) => {
            state.guests = action.payload
        },
        setSelectedRoomName: (state, action: PayloadAction<string>) => {
            state.selectedRoomName = action.payload
        },
        resetBooking: (state) => {
            state.checkIn = initialState.checkIn
            state.checkOut = initialState.checkOut
            state.guests = initialState.guests
            state.selectedRoomName = ''
        }
    }
})

export const { setCheckIn, setCheckOut, setGuests, setSelectedRoomName, resetBooking } = bookingSlice.actions;

export default bookingSlice.reducer