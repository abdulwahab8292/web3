import { useQuery } from '@tanstack/react-query'
import { FetchPosts } from './api/FetchPosts'
import './App.css'

function App() {
  const { data, isLoading, isSuccess, isError, error } = useQuery({
    queryKey: ['posts'],
    queryFn: FetchPosts,
  })

  return (
    <>
      {isLoading && <div>Loading...</div>}
      {isError && <div>Error: {error?.message}</div>}
      {isSuccess && (
        <ul>
          {data.map(post => (
            <li key={post.id}>{post?.title || "Untitled"}</li>
          ))}
        </ul>
      )}
    </>
  )
}

export default App
