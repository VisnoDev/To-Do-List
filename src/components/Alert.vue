<template>
  <div class="alert-notification">
    <v-alert
      class="animate__animated animate__pulse"
      :text="alertStore.text"
      title="Notification"
      :type="alertStore.type"
      closable
    ></v-alert>
  </div>
</template>

<script setup>
  import 'animate.css';
  import { useAlertStore } from '@/stores/alert';

  const alertStore = useAlertStore()

</script>

<style scoped>
.alert-notification{
  position: fixed;
  bottom: 50px;
  z-index: 1;
  width: 100%;
  padding: 0 40% 0 40%;
}
</style>
