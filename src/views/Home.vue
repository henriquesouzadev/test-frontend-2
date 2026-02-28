<script setup>
import { ref } from "vue";
import SearchForm from "../components/SearchForm.vue";
import { searchVideos } from "../services/youtubeService";
import VideoList from "../components/VideoList.vue";

const error = ref("");
const results = ref([]);
const hasSearched = ref(false);
const queryTerm = ref(""); // keep the last search term
const nextPageToken = ref(null);
const prevPageToken = ref(null);

const submitSearch = async (term, pageToken = "") => {
  // called for both initial search and pagination
  queryTerm.value = term;
  results.value = [];
  error.value = "";

  const data = await searchVideos(term, pageToken);
  results.value = data.items || [];
  nextPageToken.value = data.nextPageToken || null;
  prevPageToken.value = data.prevPageToken || null;
  hasSearched.value = true;
};
</script>

<template>
  <div class="container">
    <SearchForm @search="submitSearch" />
    <VideoList v-if="hasSearched" :videos="results" />

    <!-- pagination controls -->
    <div v-if="hasSearched" class="pagination mt-4">
      <v-btn
        color="primary"
        :disabled="!prevPageToken"
        @click="submitSearch(queryTerm, prevPageToken)"
      >
        Anterior
      </v-btn>
      <v-btn
        color="primary"
        :disabled="!nextPageToken"
        @click="submitSearch(queryTerm, nextPageToken)"
      >
        Próxima
      </v-btn>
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

.pagination {
  display: flex;
  gap: 1rem;
}
</style>
