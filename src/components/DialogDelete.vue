<template>
  <v-dialog
    :model-value="taskStore.confirmDeleteDialog"
    @update:model-value="$emit('update:modelValue', $event)"
    max-width="300"
    persistent
  >
    <v-card>
      <v-card-title>Confirmation</v-card-title>
      <v-card-text>Are you sure you want to delete this "{{ task?.title }}"?</v-card-text>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn color="#c62828" variant="elevated" @click="$emit('update:modelValue', false)">No</v-btn>
        <v-btn color="red" variant="outlined" @click="confirmDelete">Yes</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup>

  import { useTaskStore } from '@/stores/task'

  const taskStore = useTaskStore()

  const props = defineProps({
    task: {
      type: Object,
      default: null
    }
  })

  const emit = defineEmits(['update:modelValue', 'confirm-delete'])

  const confirmDelete = () => {
    emit('confirm-delete', props.task)
    emit('update:modelValue', false)
  }
</script>