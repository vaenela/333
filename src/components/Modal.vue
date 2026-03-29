<template>
  <Teleport to="body">
    <div v-if="post" class="modal-overlay" @click="$emit('close')">
      <div class="modal-container" @click.stop>
        <div class="modal-body">
          <textarea v-model="editedText" class="edit-textarea" rows="3"></textarea>
        </div>
        
        <div class="modal-footer">
          <button class="btn-cancel" @click="$emit('close')">
            Отмена
          </button>
          <button class="btn-save" @click="store.updatePost(post.id, editedText); $emit('close')">
            Сохранить
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { usePostStore } from '@/stores'
import type { Post } from '@/stores'

const props = defineProps<{
  post: Post | null
}>()

const emit = defineEmits<{
  close: []
}>()

const store = usePostStore()
const editedText = ref('')

watch(() => props.post, (newPost) => {
  if (newPost) {
    editedText.value = newPost.title
  }
}, { immediate: true })
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #6C9EFF96;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: fadeIn 0.2s ease;
}

.modal-container {
  background: white;
  border-radius: 12px;
  border: 2px solid #0094FF;
  width: 800px;
  height: 220;
  box-shadow: 0 20px 35px rgba(0, 0, 0, 0.2);
}

.modal-body {
  padding: 20px;
}

.edit-textarea {
  width: 95%;
  padding: 10px;
  border: 1px solid #6E6E6E;
  border-radius: 15px;
  font-size: 24px;
  transition: all 0.2s;
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
  padding: 15px;
}

.btn-cancel,
.btn-save {
  padding: 15px;
  border: none;
  border-radius: 15px;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.2s;
  font-weight: 400;
}

.btn-cancel {
  background: #FF218B;
  color: white;
}

.btn-cancel:hover {
  transform: translateY(-1px);
}

.btn-save {
  background: #216CFF;
  color: white;
}

.btn-save:hover {
  transform: translateY(-1px);
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>