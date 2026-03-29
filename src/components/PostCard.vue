<template>
  <div class="post-card">
    <div class="post-title">
      <p class="post-text">{{ post.title }}</p>
    </div>
    
    <div class="post-buttons">
      <div v-if="showComments" class="comments-wrapper">
        <div class="add-comment">
          <input v-model="commentText" type="text" placeholder="Новый комментарий..." class="comment-input"/>
          <button @click="store.addComment(post.id, commentText); commentText = ''" class="btn-add-comment">
            Добавить
          </button>
      </div>

      <div class="comments-list">
        <div v-for="comment in post.comments" :key="comment.id" class="comment-item">
          <span class="comment-text">{{ comment.text }}</span>
          <button @click="store.deleteComment(post.id, comment.id)" class="delete-comment-btn">
            Удалить
          </button>
        </div>
      </div>
      </div>
      <div class="buttons">
        <div class="comm">
          <button @click="showComments = !showComments" class="btn-comments" :class="{ active: showComments }">
          {{ showComments ? 'Спрятать' : 'Комментарии' }}
        </button>
        <span v-if="!showComments" class="comments-count">Количество комментариев - {{ post.comments.length }}</span>
      </div>
      
      <div class="post-btn">
        <button v-if="!showComments" @click="emit('edit-post', post)" class="btn-edit">
          Изменить
        </button>
        
        <button v-if="!showComments" @click="store.deletePost(post.id)" class="btn-delete">
          Удалить
        </button>
      </div>
      </div>
    </div>
    
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { usePostStore } from '@/stores'
import type { Post } from '@/stores'

const store = usePostStore()

const props = defineProps<{
  post: Post
}>()

const emit = defineEmits<{
  'edit-post': [post: Post]
}>()

const showComments = ref(false)
const commentText = ref('')

</script>

<style scoped>
.post-card {
  background: white;
  border-radius: 12px;
  border: 2px solid #0094FF;
  padding: 15px 20px;
  box-shadow: 0 4px 4px #00000040;
  transition: transform 0.3s, box-shadow 0.3s;
}

.post-card:hover {
  transform: translateY(-2px);
}

.post-title {
  margin-bottom: 14px;
  padding-bottom: 10px;
  border-bottom: 1px solid #9C9C9C;
}

.post-text {
  font-size: 24px;
  line-height: 1.6;
  color: #333;
  margin: 0;
  word-break: break-word;
}

.post-buttons {
  justify-content: space-between;
  flex-wrap: wrap;
  align-items: center;
  margin-bottom: 1rem;
}

.buttons{
  display: flex;
  justify-content: space-between;
}

.btn-comments {
  padding: 10px 15px;
  background: #216CFF;
  color: white;
  border: none;
  border-radius: 15px;
  cursor: pointer;
  transition: all 0.3s;
  font-size: 16px;
  font-weight: 400;
}

.btn-comments:hover {
  transform: translateY(-1px);
}

.comments-count {
  margin-left: 23px;
  font-size: 16px;
}

.post-btn{
  display: flex;
  gap: 22px;
}

.btn-edit {
  padding: 10px 15px;
  background: #216CFF;
  color: white;
  border: none;
  border-radius: 15px;
  cursor: pointer;
  transition: all 0.3s;
  font-size: 16px;
  font-weight: 400;
}

.btn-edit:hover {
  transform: translateY(-1px);
}

.btn-delete {
  padding: 10px 15px;
  background: #FF218B;
  color: white;
  border: none;
  border-radius: 15px;
  cursor: pointer;
  transition: all 0.3s;
  font-size: 16px;
  font-weight: 400;
}

.btn-delete:hover {
  transform: translateY(-1px);
}

.comments-wrapper {
  animation: slideDown 0.3s ease;
}

.add-comment {
  display: flex;
  gap: 0.75rem;
  margin-bottom: 1rem;
  
}

.comment-input {
  flex: 1;
  padding: 0.75rem;
  border: 1px solid #6E6E6E;
  border-radius: 15px;
  font-size: 0.9rem;
}

.btn-add-comment {
  padding: 10px 19px;
  background: #216CFF;
  color: white;
  border: none;
  border-radius: 15px;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-add-comment:hover {
  transform: translateY(-1px);
}

.comment-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 31px;
  border-radius: 8px;
  gap: 20px;
}

.comment-text {
  border: 2px solid #0094FF;
  border-radius: 15px;
  box-shadow: 0 4px 4px #00000040;
  padding: 10px;
  flex: 1;
}

.delete-comment-btn {
  padding: 10px 15px;
  background: #FF218B;
  color: white;
  border: none;
  border-radius: 15px;
  cursor: pointer;
  transition: all 0.3s;
  font-weight: 400;
}


@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>