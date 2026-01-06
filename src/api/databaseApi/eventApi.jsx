import axios from "axios";

const api = axios.create({
    baseURL: `${import.meta.env.VITE_API_KEY}`
})

export const getEvent = ()=>{
    return api.get("/api/events")
}

export const getAdminEvent = ()=>{
    return api.get("/api/events/admin-events")
}

export const getSingleEvent = (title)=>{
    return api.get(`/api/events/${title}`)
}

export const updateEventViews = (title)=>{
    return api.put(`/api/events/${title}/views`)
}

export const getMostPopularEve = ()=>{
    return api.get("/api/events/most-popular")
}

export const postEvent = (values)=>{
    return api.post("/api/events", values)
}

export const updateEvent = (valuesId, values)=>{
    return api.put(`/api/events/${valuesId}`, values)
}

export const deleteEvent = (eventId)=>{
    return api.delete(`/api/events/${eventId}`)
}

export const deleteAllEvents = ()=>{
    return api.delete(`/api/events`)
}

// Comment API
export const getAdminComEvent = ()=>{
    return api.get(`/api/events/admin-events-comm`)
}

export const getComEvent = (eventId)=>{
    return api.get(`/api/events/${eventId}/comments`)
}

export const postComEvent = (eventId, values)=>{
    return api.post(`/api/events/${eventId}/comments`, values)
}

export const deleteComEvent = (eventId, commentId)=>{
    return api.delete(`/api/events/${eventId}/comments/${commentId}`)
}

export const deleteAllComEvent = (eventId)=>{
    return api.delete(`/api/events/${eventId}/comments`)
}

// Reply API
export const postRepEvent = (eventId, commentId, values)=>{
    return api.post(`/api/events/${eventId}/comments/${commentId}/replies`, values)
}

export const deleteRepEvent = (eventId, commentId, replyId)=>{
    return api.delete(`/api/events/${eventId}/comments/${commentId}/replies/${replyId}`)
}

// Sending Reply Email API
export const postSGEventReply = (eventId, commentId)=>{
    return api.post(`/api/events/${eventId}/comments/${commentId}/sentEmail`)
}