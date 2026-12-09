import axios from "axios"

const API = axios.create({
    baseURL:"https://resource-management-aqha.vercel.app"
})
export default API;