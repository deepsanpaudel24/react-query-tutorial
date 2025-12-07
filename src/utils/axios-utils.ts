import axios from 'axios'

const client =  axios.create({
    baseUrl:"http://localhost:4000"
})

export const request =({...options})=>{
    client.defaults.headers.common.Authorization='Bearer token'
}

