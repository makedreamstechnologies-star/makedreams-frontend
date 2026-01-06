import axios from "axios";

const api = axios.create({
    baseURL: `${import.meta.env.VITE_API_KEY}`
})

//Newletter Subscribers Details
export const getSubs = ()=>{
    return api.get("/api/subscribe")
}

export const getEmailsSub = ()=>{
    return api.get("/api/subscribe/download", {
        responseType: 'blob'
    })
}

export const postSendGridAddSubs = (values)=>{
    return api.post("/api/subscribe", values)
}

export const postSendGridSubs = (values)=>{
    return api.post("/api/subscribe/sentSubscribe", values)
}

//Newletter Unsubscribers Details
export const getUnsubs = ()=>{
    return api.get("/api/subscribe/unsubscribes")
}

export const deleteAllUnsubs = ()=>{
    return api.delete("/api/subscribe/unsubscribes")
}