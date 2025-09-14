import axios from "axios";

const api = axios.create({
    baseURL: "http://185.139.69.170:8000"
});

export default api;