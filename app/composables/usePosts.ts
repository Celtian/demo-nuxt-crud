export interface Post {
  id: number
  userId?: number
  title: string
  body: string
}

export interface PostInput {
  title: string
  body: string
}

export interface PostListInput {
  page: number
  limit: number
  sort: keyof Post
  order: 'asc' | 'desc'
  query: string
}

export interface Pagination<T> {
  totalCount: number
  items: T[]
}

const defaultListInput: PostListInput = {
  page: 1,
  limit: 100,
  sort: 'id',
  order: 'desc',
  query: ''
}

export function usePosts() {
  const {
    public: { postsApiBaseUrl }
  } = useRuntimeConfig()

  const localPosts = useState<Record<number, Post>>('local-posts', () => ({}))

  async function listPosts(
    input: Partial<PostListInput> = {}
  ): Promise<Pagination<Post>> {
    const listInput = {
      ...defaultListInput,
      ...input
    }

    const query: Record<string, number | string> = {
      _limit: listInput.limit,
      _sort: listInput.sort,
      _order: listInput.order
    }

    if (listInput.page > 0) {
      query._page = listInput.page
    }

    if (listInput.query) {
      query.title_like = listInput.query
    }

    const response = await $fetch.raw<Post[]>('/posts', {
      baseURL: postsApiBaseUrl,
      query
    })
    const apiPosts = response._data ?? []
    const postsById = new Map(apiPosts.map((post) => [post.id, post]))

    Object.values(localPosts.value).forEach((post) => {
      postsById.set(post.id, post)
    })

    const items = [...postsById.values()].sort((firstPost, secondPost) =>
      listInput.order === 'asc'
        ? firstPost.id - secondPost.id
        : secondPost.id - firstPost.id
    )

    return {
      totalCount: Number(response.headers.get('x-total-count')) || items.length,
      items
    }
  }

  async function findPost(id: number) {
    const localPost = localPosts.value[id]

    if (localPost) {
      return localPost
    }

    return await $fetch<Post>(`/posts/${id}`, {
      baseURL: postsApiBaseUrl
    })
  }

  async function createPost(input: PostInput) {
    const post = await $fetch<Post>('/posts', {
      baseURL: postsApiBaseUrl,
      body: {
        userId: 1,
        ...input
      },
      method: 'POST'
    })

    localPosts.value = {
      ...localPosts.value,
      [post.id]: post
    }

    return post
  }

  async function updatePost(id: number, input: PostInput) {
    const updatedPost = await $fetch<Post>(`/posts/${id}`, {
      baseURL: postsApiBaseUrl,
      body: input,
      method: 'PATCH'
    })

    localPosts.value = {
      ...localPosts.value,
      [updatedPost.id]: updatedPost
    }

    return updatedPost
  }

  return {
    listPosts,
    findPost,
    createPost,
    updatePost
  }
}
