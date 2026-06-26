export interface Post {
  id: number
  title: string
  body: string
}

export interface PostInput {
  title: string
  body: string
}

const initialPosts: Post[] = [
  {
    id: 1,
    title: 'Welcome to the CRUD demo',
    body: 'This sample post introduces the demo. Open the detail page to inspect it, or edit it to try the form flow.'
  },
  {
    id: 2,
    title: 'Keep route pages focused',
    body: 'The pages compose shared state, forms, and navigation. Reusable behavior lives in the posts composable.'
  },
  {
    id: 3,
    title: 'Use Tailwind for the interface',
    body: 'The layout uses utility classes for a compact, readable CRUD interface with table, detail, create, and edit screens.'
  }
]

export function usePosts() {
  const posts = useState<Post[]>('posts', () => [...initialPosts])

  const sortedPosts = computed(() =>
    [...posts.value].sort(
      (firstPost, secondPost) => secondPost.id - firstPost.id
    )
  )

  function findPost(id: number) {
    return posts.value.find((post) => post.id === id)
  }

  function createPost(input: PostInput) {
    const nextId = Math.max(0, ...posts.value.map((post) => post.id)) + 1
    const post: Post = {
      id: nextId,
      ...input
    }

    posts.value = [post, ...posts.value]

    return post
  }

  function updatePost(id: number, input: PostInput) {
    let updatedPost: Post | undefined

    posts.value = posts.value.map((post) => {
      if (post.id !== id) {
        return post
      }

      updatedPost = {
        ...post,
        ...input
      }

      return updatedPost
    })

    return updatedPost
  }

  return {
    posts: readonly(posts),
    sortedPosts,
    findPost,
    createPost,
    updatePost
  }
}
