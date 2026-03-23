<template>
  <v-app id="inspire">
    <Alert v-if="alertStore.showAlert"/>
    <v-navigation-drawer v-model="drawer">

      <v-img
        gradient="to top right, rgba(19,84,122,.8), rgba(128,208,199,.8)"
        src="https://picsum.photos/1920/1080?random"
        height="80"
        cover
        class="d-flex align-end"
      >
        <v-list class="bg-transparent">
          <v-list-item
            prepend-avatar="https://github.com/yurimarcon/avatars/blob/main/Colored/ToyFaces_Colored_BG_32.jpg?raw=true"
            title="Vinicius"
            subtitle="To do List"
            class="text-white"
          />
        </v-list>
      </v-img>

      <v-divider></v-divider>

      <v-list density="compact" nav>
        <RouterLink
          v-for="(item, i) in items"
          :key="i"
          :to="item.to"
        >
          <v-list-item>
            <template #prepend>
              <v-icon :icon="item.icon"></v-icon>
            </template>

            <v-list-item-title>
              {{ item.text }}
            </v-list-item-title>
          </v-list-item>
        </RouterLink>
      </v-list>

</v-navigation-drawer>

    <v-app-bar
      color="teal-darken-4"
      density="prominent"
      image="https://picsum.photos/1920/1080?random">
      <template v-slot:image>
        <v-img
          gradient="to top right, rgba(19,84,122,.8), rgba(128,208,199,.8)"
        >
        </v-img>
      </template>
      <v-app-bar-nav-icon @click="drawer = !drawer"></v-app-bar-nav-icon>
      <v-app-bar-title>To do List</v-app-bar-title>
    </v-app-bar>

    <v-main>
      <router-view />
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
  import { ref } from 'vue'
  import Alert from '@/components/Alert.vue'
  import { useAlertStore } from './stores/alert'

  const alertStore = useAlertStore()
  const drawer = ref(null)

  const items = [
    { text: 'Home', icon: 'mdi-folder', to: '/' },
    { text: 'About', icon: 'mdi-account-multiple', to: '/about' },
  ]
</script>

<style scoped>
  a{
    text-decoration: none; color: inherit;
}
</style>