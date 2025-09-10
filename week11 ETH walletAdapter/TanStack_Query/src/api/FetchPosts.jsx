import axios from 'axios'
export const FetchPosts = async ()=> {
    const response = await axios.get('https://jsonplaceholder.typicode.com/posts')
    //equivalent code => const { data } = await axios.get('https://jsonplaceholder.typicode.com/posts') then return data
    return response.data
}