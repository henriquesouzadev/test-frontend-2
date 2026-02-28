<script setup></script>

<template>
  <v-app class="app-background">
    <v-main class="full-screen">
      <router-view v-slot="{ Component }">
        <keep-alive>
          <component :is="Component" />
        </keep-alive>
      </router-view>
    </v-main>
  </v-app>
</template>

<style>
.app-background {
  background-color: transparent;
}

.full-screen {
  width: 100%;
}
</style>
