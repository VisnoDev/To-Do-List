<template>
  <div>
    <v-list
      v-model:selected="settingsSelection"
      lines="three"
      select-strategy="leaf"
    >
      <v-list-subheader>Tasks</v-list-subheader>

      <v-list-item
        v-for="(item, index) in taskStore.settingsItems"
        :key="item.value"
        :subtitle="item.subtitle"
        :title="item.title"
        :value="item.value"
        @click="taskStore.toggleDoneTask(index)"
      >
        <template v-slot:prepend>
          <v-list-item-action start>
            <v-checkbox-btn
              :model-value="item.done"
            />
          </v-list-item-action>
        </template>

        <template v-slot:append>
          <v-menu>
            <template v-slot:activator="{ props }">
              <v-btn
                color="grey-lighten-1"
                icon="mdi-dots-vertical"
                variant="text"
                v-bind="props"
              />
            </template>

            <v-list>
              <v-list-item @click="taskStore.openDialog(item)">
                <v-list-item-title>Editar</v-list-item-title>
              </v-list-item>

              <v-list-item @click="taskStore.confirmDelete(item)">
                <v-list-item-title>Deletar</v-list-item-title>
              </v-list-item>
            </v-list>
          </v-menu>
        </template>
      </v-list-item>
    </v-list>

    <DialogTaskFields
      v-model="taskStore.dialog"
      :task="taskStore.selectedTask"
      @save-task="taskStore.updateTask"
    />

    <DialogDelete
      v-model="taskStore.confirmDeleteDialog"
      :task="taskStore.taskToDelete"
      @confirm-delete="taskStore.deleteConfirmedTask"
    />
  </div>
</template>

<script setup>
  import { ref } from 'vue'
  import { useTaskStore } from '@/stores/task'
  import DialogDelete from './DialogDelete.vue'
  import DialogTaskFields from './DialogTaskFields.vue'

  const taskStore = useTaskStore()
  const settingsSelection = ref([])
</script>
