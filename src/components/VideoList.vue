<script setup>
const props = defineProps({
  videos: {
    type: Array,
    required: true,
  },
});
</script>

<template>
  <div class="results">
    <v-card
      v-for="item in videos"
      class="mb-4 pa-4"
      :key="item.id.videoId"
      :to="`/video/${item.id.videoId}`"
    >
      <v-row>
        <v-col cols="4">
          <v-img
            :src="item.snippet.thumbnails.medium.url"
            aspect-ratio="16/9"
          />
        </v-col>
        <v-col cols="8">
          <h3 class="title">{{ item.snippet.title }}</h3>
          <p class="description">{{ item.snippet.description }}</p>
        </v-col>
      </v-row>
    </v-card>
  </div>
</template>

<style scoped>
.results {
  width: 90%;
  max-width: 800px;
  margin-top: 4rem;
}

.title {
  font-size: 14px;
  font-weight: bold;
  color: #fff;
  text-align: left;
  margin-top: 0;
  margin-bottom: 8px;
}

.description {
  font-size: 14px;
  color: #666;
  text-align: left;
}
</style>
