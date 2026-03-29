<template>
  <div class="container">
    <form @submit.prevent="store.addPost(newPostText); newPostText = ''">
      <input v-model="newPostText" type="text" placeholder="Новый пост ..." />
      <button>Добавить</button>
    </form>
    
    <Posts :posts="store.posts" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { usePostStore } from './stores'
import Posts from './components/Posts.vue'

const store = usePostStore()
const newPostText = ref('')
</script>

<style scoped>
.container{
  max-width: 800px;
  margin: 29px auto;
}
form {
  background-color: #fff;
  border: 2px solid #0094FF;
  display: flex;
  gap: 25px;
  padding: 20px;
  border-radius: 15px;
  box-shadow: 0 4px 4px #00000040;
}

input {
  flex: 1;
  padding: 0.75rem;
  border: 1px solid #6E6E6E;
  border-radius: 15px;
  font-size: 24px;
}

input:focus {
  outline: none;
  border-color: #000000;
}

button {
  padding: 10px 15px;
  background: #216CFF;
  color: white;
  border: none;
  border-radius: 15px;
  cursor: pointer;
  transition: all 0.3s;
  font-size: 24px;
}

button:hover {
  transform: translateY(-1px);
}
</style>

<style>

body {
  background-color: #E1F8FF;
}
</style>