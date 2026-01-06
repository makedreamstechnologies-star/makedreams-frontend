import axios from "axios";

const api = axios.create({
    baseURL: `${import.meta.env.VITE_API_KEY}`
})

export const getReview = ()=>{
    return api.get("/api/review")
}

export const postReview = (values)=>{
    return api.post("/api/review", values)
}

export const updateReview = (valuesId, values)=>{
    return api.put(`/api/review/${valuesId}`, values)
}

export const deleteReview = (reviewId)=>{
    return api.delete(`/api/review/${reviewId}`)
}

export const deleteAllReview = ()=>{
    return api.delete(`/api/review`)
}

