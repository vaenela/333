<template>
  <div class="posts-list">
    <PostCard v-for="post in posts" :key="post.id" :post="post" @edit-post="editPost"/>
    
    <Modal :post="editingPost" @close="editingPost = null" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { Post } from '@/stores'
import PostCard from './PostCard.vue'
import Modal from './Modal.vue';

defineProps<{
  posts: Post[]
}>()

const editingPost = ref<Post | null>(null)

const editPost = (post: Post) => {
  editingPost.value = post
}
</script>

<style scoped>
.posts-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-top: 2rem;
}

.empty-state {
  background: white;
  border-radius: 12px;
  padding: 3rem;
  text-align: center;
  color: #666;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}
</style>