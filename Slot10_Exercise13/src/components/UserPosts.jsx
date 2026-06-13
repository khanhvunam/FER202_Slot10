import { useEffect, useState } from 'react'

function UserPosts({ userId }) {
  const [posts, setPosts] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    const fetchPosts = async () => {
      setIsLoading(true)
      setError('')

      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/posts?userId=${userId}`,
          { signal: controller.signal },
        )

        if (!response.ok) {
          throw new Error('Unable to load posts.')
        }

        const data = await response.json()
        setPosts(data)
      } catch (requestError) {
        if (requestError.name !== 'AbortError') {
          setPosts([])
          setError('Could not load posts. Please try again.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    fetchPosts()

    return () => controller.abort()
  }, [userId])

  if (isLoading) {
    return <p className="status-message">Loading posts...</p>
  }

  if (error) {
    return <p className="status-message error-message">{error}</p>
  }

  return (
    <div className="post-list">
      {posts.map((post) => (
        <article className="post-item" key={post.id}>
          <span>{String(post.id).padStart(2, '0')}</span>
          <div>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
          </div>
        </article>
      ))}
    </div>
  )
}

export default UserPosts
