import axios from "axios";
import { createContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { data } from "react-router-dom";

export const EventContext = createContext();

export const EventProvider = ({ children }) => {
    const [events, setEvents] = useState([]);
    const [allEvents, setAllEvents] = useState([]);

    const getEvents = async () => {
        try {
            const { data } = await axios.get('/api/events/getevents');
            if (data.success) {
                setEvents(data.events);
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error)
        }
    }

    const getAllEvents = async () => {
        try {
            const { data } = await axios.get('/api/events/getallevents');
            if (data.success) {
                setAllEvents(data.allEvents);
            } else {
                console.log(data.message)
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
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
                return data.event
            } else {
                toast.error(data.message);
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
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                error.message
            );
        }
    }

    const saveSections = async (eventId, sections) => {
        try {
            const { data } = await axios.put(`/api/events/saveSection/${eventId}`, {sections});
            if (data.success) {
                toast.success(data.message);
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message);
        }
    }

    const publishEvent = async (eventId, eventData) => {
        try {
            const { data } = await axios.put(`/api/events/publishevent/${eventId}`, {data: eventData});
            if (data.success) {
                setEvents(prev => prev.map(e => (e._id === data.event._id ? data.event : e)));
                toast.success(data.message);
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message);
        }
    }

    const value = {
        events,
        allEvents,
        getEvents,
        createEvent,
        getEventBySlug,
        getAllEvents,
        saveSections,
        publishEvent,
    }

    return (
        <EventContext.Provider value={value}>
            {children}
        </EventContext.Provider>
    )
}