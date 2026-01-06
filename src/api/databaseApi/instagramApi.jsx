import axios from "axios";

const apiStories = axios.create({
    baseURL: `${import.meta.env.VITE_API_KEY}`
})

const apiPosts = axios.create({
    baseURL: `https://graph.instagram.com/me/media?fields=id,caption,media_type,media_url,permalink,thumbnail_url,timestamp,username&limit=6&access_token=${import.meta.env.VITE_INSTAGRAM_TOKEN}`
})

export const getInstagramPosts = ()=>{
    return apiPosts.get("/")
}

export const getInstagramStories = ()=>{
    return apiStories.get("/api/instagram")
}