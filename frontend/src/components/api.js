import axios from "axios"

const API = axios.create({
    baseURL:"http://resource-management-aqha.vercel.app"
})
export default API;