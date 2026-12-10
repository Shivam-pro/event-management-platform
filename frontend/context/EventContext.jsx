import axios from "axios";
import { createContext, useState } from "react";
import toast from "react-hot-toast";

export const EventContext = createContext();

export const EventProvider = ({ children }) => {
    const [events, setEvents] = useState([]);

    const getEvents = async () => {
        try {
            const { data } = await axios.get('/api/events/getevent');
            if (data.success) {
                setEvents(data.events);
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error)
        }
    }

    const createEvent = async (eventData) => {
        try {
            const { data } = await axios.post(
                "/api/events/createevent",
                eventData
            );
            if (data.success) {
                toast.success(data.message);
                setEvents(prev => [
                    ...prev,
                    data.event
                ]);
            }else{
                toast.success(data.message);
            }
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                error.message
            );
        }
    }

    const getEventBySlug = async (slug) => {
        try {
            const { data } = await axios.get(
                `/api/events/${slug}`
            );
            if (data.success) {
                return data.event;
            }
            toast.error(data.message);
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                error.message
            );
        }
    }

    const value = {
        events,
        getEvents,
        createEvent,
        getEventBySlug,
    }

    return (
        <EventContext.Provider value={value}>
            {children}
        </EventContext.Provider>
    )
}