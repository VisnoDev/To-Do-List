<template>
  <v-text-field
    clearable
    label="Add Task"
    :rules="rules"
    v-model="taskStore.titleTaskCreating"
    @keyup.enter="taskStore.addTask"
  />

  <listTasks
    :settingsItems="taskStore.settingsItems"
    @delete-task="taskStore.deleteTask"
  />
</template>

<script lang="ts" setup>
  import { onMounted } from 'vue';
  import listTasks from './listTasks.vue'
  import { useTaskStore } from '@/stores/task'

  const taskStore = useTaskStore();
  const rules = [
    value => {
      if (!value || value.length >= 5) return true
      return 'You must enter a task name with more then 5 characters'
    },
  ];

  onMounted (() => {
    taskStore.getTasks()
  })
</script>