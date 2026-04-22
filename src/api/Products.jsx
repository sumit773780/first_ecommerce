import axios from "axios";


const api = axios.create({
    timeout: 1000,
    baseURL:'https://dummyjson.com',
})

export const fetchProducts = async()=> {
    const response = await api.get("/products")
    return (response.data)
}