import axios from 'axios'
import { BASE_URL } from '../constants/constants'


export async function register(user) {
    const response = await axios.post(BASE_URL + '/users', user)
    return response?.data?.user
}