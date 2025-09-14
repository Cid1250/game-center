<template>
  <div class=\"p-6 max-w-4xl mx-auto text-white\">
    <router-link to=\"/\" class=\"text-yellow-400\">← Back</router-link>
    <div v-if=\"game\" class=\"mt-4\">
      <img :src=\"game.thumbnail\" class=\"w-full rounded-lg mb-4\" />
      <h1 class=\"text-2xl font-bold\">{{ game.title }}</h1>
      <p class=\"text-gray-400 mt-2\">⭐ {{ game.rating }} • {{ game.genre }}</p>
      <p class=\"mt-4\">{{ game.description }}</p>
    </div>
  </div>
</template>

<script>
import axios from 'axios'

export default {
  props: ['id'],
  data() {
    return {
      game: null
    }
  },
  async created() {
    try {
      const res = await axios.get(`http://localhost:3000/games/${this.id}`)
      this.game = res.data
    } catch (e) {
      console.error('Gagal fetch game detail:', e)
    }
  }
}
</script>