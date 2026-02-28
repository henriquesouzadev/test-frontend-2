<script setup>
import { ref } from "vue";

const emit = defineEmits(["search"]);
const query = ref("");

const rules = {
  required: (value) => !!value || "Campo obrigatório",
};

const submit = () => {
  if (!query.value) return;
  emit("search", query.value);
};
</script>

<template>
  <div class="search-box">
    <v-card-title class="text-center">Pesquisar</v-card-title>

    <v-form ref="formRef" @submit.prevent="submit">
      <v-text-field
        v-model="query"
        label="Pesquisar"
        :rules="[rules.required]"
        required
      />
      <v-btn type="submit" color="primary">Pesquisar</v-btn>
    </v-form>
  </div>
</template>
