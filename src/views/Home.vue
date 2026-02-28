<script setup>
import { ref } from "vue";

const query = ref("");
const searchForm = ref(null);
const error = ref("");
const valid = ref(false);
const results = ref([]);
const searched = ref(results.length > 0);

const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY; // Substitua pela sua chave de API do YouTube

const rules = {
  required: (value) => !!value || "Campo obrigatório",
};

const submitSearch = async () => {
  results.value = [];
  error.value = "";

  if (!searchForm.value.validate()) return;

  try {
    const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(
      query.value,
    )}&type=video&key=${API_KEY}`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Erro na requisição");
    }

    const data = await response.json();
    results.value = data.items || [];
  } catch (e) {
    error.value = e.message || "Ocorreu um erro ao buscar os vídeos";
  }
};
</script>

<template>
  <div class="container">
    <div :class="['search-box', { moved: searched }]">
      <v-card-title class="text-center">Pesquisar</v-card-title>

      <v-form ref="searchForm" @submit.prevent="submitSearch">
        <v-text-field
          v-model="query"
          label="Pesquisar"
          :rules="[rules.required]"
          required
        />
        <v-btn type="submit" color="primary" @click="submitSearch"
          >Pesquisar</v-btn
        >
      </v-form>
    </div>

    <!-- Resultados -->
    <div v-if="results.length" class="results">
      <v-card
        v-for="item in results"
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
  </div>
</template>

<style scoped>
.container {
  display: flex;
  width: 100%;
  max-width: 800px;
  margin: 0 auto;
  padding: 1rem;
  min-height: 100vh;
  align-items: center;
  justify-content: center;
  flex-direction: column;
}

.search-box {
  width: 90%;
  max-width: 800px;
  transition: all 0.5s ease;
}

.search-box.moved {
  align-items: flex-start; /* depois da busca vai para o topo */
  padding-top: 40px;
}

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
