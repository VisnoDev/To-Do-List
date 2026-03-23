<template>
  <v-dialog
    :model-value="taskStore.dialog"
    @update:model-value="emit('update:modelValue', $event)"
    max-width="400"
    persistent
  >
    <v-card title="Edit Task" text="Edit the task below.">
      <v-card-text>
        <v-text-field
          v-model="localTask.title"
          label="Title"
          clearable
        />
        <v-text-field
          v-model="localTask.subtitle"
          label="Subtitle"
          clearable
        />
      </v-card-text>

      <template v-slot:actions>
        <v-spacer></v-spacer>
        <v-btn variant="outlined" @click="closeDialog">Cancel</v-btn>
        <v-btn variant="elevated" color="primary" @click="saveTask">Save</v-btn>
      </template>
    </v-card>
  </v-dialog>
</template>

<script setup>
  import { ref, watch } from 'vue'
  import { useTaskStore } from '@/stores/task'

  const taskStore = useTaskStore()

  const props = defineProps({
    task: {
      type: Object,
      default: () => ({ title: '', subtitle: '' })
    },
  })

  const emit = defineEmits(['update:modelValue', 'save-task'])

  const localTask = ref({ ...props.task })

  watch(() => props.task, (newTask) => {
    localTask.value = { ...newTask }
  })

  const closeDialog = () => {
    emit('update:modelValue', false)
  }

  const saveTask = () => {
    emit('save-task', { ...localTask.value })
    emit('update:modelValue', false)
  }
</script>