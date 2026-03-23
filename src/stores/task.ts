import { defineStore } from 'pinia'
import { useAlertStore } from '@/stores/alert';


export const useTaskStore = defineStore('task', {
  state: () => ({
    titleTaskCreating: '',
    settingsItems: [],

    dialog: false,
    selectedTask: null,
    confirmDeleteDialog: false,
    taskToDelete: null,
  }),

  actions: {
    addTask() {
      const alertStore = useAlertStore();
      if (this.titleTaskCreating.length < 5) return;
      if (!this.titleTaskCreating.trim()) return
      this.settingsItems.push({
        value: Date.now(),
        title: this.titleTaskCreating,
        subtitle: 'New Task',
        done: false
      })
      this.titleTaskCreating = ''
      this.saveLocalData()
      alertStore.notifyTaskCreated() ;
    },

    deleteTask(taskToDelete) {
      const index = this.settingsItems.findIndex(t => t.value === taskToDelete.value)
      const alertStore = useAlertStore()
      if (index !== -1) {
        this.settingsItems.splice(index, 1)
        this.saveLocalData()
        alertStore.notifyTaskDeleted();
      }
    },

    openDialog(task) {
      this.selectedTask = task
      this.dialog = true
    },

    updateTask(updatedTask) {
      const index = this.settingsItems.findIndex(t => t.value === updatedTask.value)
      const alertStore = useAlertStore()
      if (index !== -1) {
        this.settingsItems[index].title = updatedTask.title
        this.settingsItems[index].subtitle = updatedTask.subtitle
        this.saveLocalData()
        alertStore.notifyTaskUpdated()
      }
    },

    confirmDelete(task) {
      this.taskToDelete = task
      this.confirmDeleteDialog = true
    },

    deleteConfirmedTask(task) {
      this.deleteTask(task)
      this.confirmDeleteDialog = false
      this.taskToDelete = null
    },

    saveLocalData () {
      localStorage.setItem('tasks',
        JSON.stringify(this.settingsItems))
    },
    getTasks () {
      let items = localStorage.getItem('tasks')
      if (items)
        this.settingsItems = JSON.parse(items);
    },
    toggleDoneTask(index) {
      this.settingsItems[index].done = !this.settingsItems[index].done;
      this.saveLocalData()
    },
  },
})