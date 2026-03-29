import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface Comment {
  id: number
  text: string
}

export interface Post {
  id: number
  title: string
  comments: Comment[]
}

export const usePostStore = defineStore('post', () => {
  const posts = ref<Post[]>([
    {
      id: 1,
      title: "Сегодня было замечательное предложение пойти поужинать этим вечером. Главное, чтобы погода была преимущественно теплой.",
      comments: [
        { id: 1, text: "Самый яркий комментарий в этом посте" },
        { id: 2, text: "Один из бессмысленный комментарий в этом посте" }
      ]
    },
    {
      id: 2,
      title: "Краткосрочное вымышленное преломление может выполнять особую роль в пространстве главной роли игрока",
      comments: [
        { id: 1, text: "Очень научно и непонятно" }
      ]
    }
  ])

  function addPost(title: string) {
    if (!title.trim()) return
    
    const newPost: Post = {
      id: Date.now(),
      title: title.trim(),
      comments: []
    }
    
    posts.value.push(newPost)
  }
  
  function updatePost(id: number, title: string) {
    const post = posts.value.find(item => item.id === id)
    if (post && title.trim()) {
      post.title = title.trim()
    }
  }
  
  function deletePost(id: number) {
    const index = posts.value.findIndex(item => item.id === id)
    if (index !== -1) {
      posts.value.splice(index, 1)
    }
  }
  
  function addComment(id: number, text: string) {
    const post = posts.value.find(item => item.id === id)
    if (post && text.trim()) {
      const newComment: Comment = {
        id: Date.now(),
        text: text.trim()
      }
      post.comments.push(newComment)
    }
  }
  
  function deleteComment(postId: number, commentId: number) {
    const post = posts.value.find(p => p.id === postId)
    if (post) {
      const index = post.comments.findIndex(c => c.id === commentId)
      if (index !== -1) {
        post.comments.splice(index, 1)
      }
    }
  }
  
  const totalPosts = computed(() => posts.value.length)
  
  const getPostById = computed(() => {
    return (id: number) => posts.value.find(item => item.id === id)
  })
  
  const totalComments = computed(() => {
    return posts.value.reduce((total, post) => total + post.comments.length, 0)
  })
  
  return {posts, addPost, updatePost, deletePost, addComment, deleteComment, totalPosts, getPostById, totalComments}
})