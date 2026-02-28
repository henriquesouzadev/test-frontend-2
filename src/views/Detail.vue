<script setup>
import { onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();

const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY; // Substitua pela sua chave de API do YouTube
const video = ref({ id: route.params.id, title: "Carregando..." });

const format = (num) => Number(num).toLocaleString("pt-BR");

const fetchVideo = async () => {
  const response = await fetch(
    `https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics&id=${route.params.id}&key=${API_KEY}`,
  );

  const data = await response.json();
  const item = data.items[0];
  console.log("tt", item);

  video.value = {
    id: route.params.id,
    title: item.snippet.title,
    description: item.snippet.description,
    views: format(item.statistics.viewCount),
    likes: item.statistics.likeCount,
  };
};

onMounted(fetchVideo);

const goBack = () => {
  router.back();
};
</script>

<template>
  <div class="details">
    <div class="details-container">
      <div style="margin-bottom: 1rem">
        <v-btn color="primary" @click="goBack">Voltar</v-btn>
      </div>

      <div class="video-wrapper">
        <iframe
          :src="`https://www.youtube.com/embed/${video.id}`"
          frameborder="0"
          allowfullscreen
        ></iframe>
      </div>

      <div class="title">
        <h2>{{ video.title }}</h2>
      </div>

      <div class="stats">
        {{ video.views }} visualizações • 👍 {{ video.likes }}
      </div>

      <div class="description">{{ video.description }}</div>

      <div style="margin-top: 1.5rem">
        <v-btn color="primary" @click="goBack">Voltar</v-btn>
      </div>
    </div>
  </div>
</template>

<style scoped>
.details {
  display: flex;
  width: 100%;
  text-align: left;
  justify-content: center;
  padding: 40px 16px;
}
.title {
  font-size: 0.85rem;
  text-align: left;
}
.description {
  text-align: left;
  white-space: pre-line;
  margin-top: 1.5rem;
}

.stats {
  font-weight: 700;
  font-size: 14px;
  color: #fff;
  margin-bottom: 0.5rem;
}

.details-container {
  width: 100%;
  max-width: 800px;
}

.video-wrapper {
  position: relative;
  padding-bottom: 56.25%;
  height: 0;
}
.video-wrapper iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}
</style>
