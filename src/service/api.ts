import axios from 'axios'

const api = axios.create({
  baseURL: 'https://kinopoiskapiunofficial.tech',
  timeout: 5000
})

export default api
