import CommonAPI from "./commonAPI";
import ServerURL from "./server_url";



export const registerAPI = async (reqBody) => {
    return await CommonAPI('POST', `${ServerURL}/register`, reqBody)
}

export const loginAPI = async (reqBody) => {
    return await CommonAPI('POST', `${ServerURL}/login`, reqBody)
}

export const addProductAPI = async (reqBody, reqHeader) => {
    return await CommonAPI('POST', `${ServerURL}/add-product`, reqBody, reqHeader)
}

export const viewHomeEventAPI=async()=>{
    return await CommonAPI('GET',`${ServerURL}/get-product`)
}