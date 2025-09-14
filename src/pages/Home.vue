<template>
  <div class="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-gray-100 p-6">
    <!-- Judul -->
    <h1 class="text-4xl font-bold text-center text-blue-400 mb-8">
      🎮 Game Spotlight
    </h1>

    <!-- Search dan Filter -->
    <div class="flex flex-col md:flex-row gap-4 mb-6 justify-center">
      <input
        v-model="q"
        type="text"
        placeholder="Cari game..."
        class="px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full md:w-1/3"
      />
      <select
        v-model="genre"
        class="px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">Semua Genre</option>
        <option v-for="g in genres" :key="g" :value="g">{{ g }}</option>
      </select>
    </div>

    <!-- Rekomendasi Game -->
    <section class="mb-10">
      <h2 class="text-2xl font-semibold text-green-400 mb-4">🌟 Rekomendasi Game</h2>
      <div class="flex gap-6 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-gray-600">
        <div
          v-for="g in recommendedGames"
          :key="g.id"
          class="min-w-[220px] bg-gray-800 rounded-xl p-4 shadow-md hover:shadow-lg hover:scale-105 transition"
        >
          <img
            :src="g.image"
            :alt="g.title"
            class="w-full h-40 object-cover rounded-lg mb-3"
          />
          <h3 class="text-xl font-bold text-white truncate">{{ g.title }}</h3>
          <p class="text-gray-400 text-sm">{{ g.genre }}</p>
          <p class="text-yellow-400 font-semibold">⭐ {{ g.rating }}</p>
        </div>
      </div>
    </section>

    <!-- Semua Game -->
    <section>
      <h2 class="text-2xl font-semibold text-blue-400 mb-4">📂 Semua Game</h2>
      <div class="flex gap-6 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-gray-600">
        <div
          v-for="g in filteredGames"
          :key="g.id"
          class="min-w-[200px] bg-gray-800 rounded-xl p-4 shadow-md hover:shadow-lg hover:scale-105 transition"
        >
          <img
            :src="g.image"
            :alt="g.title"
            class="w-full h-32 object-cover rounded-lg mb-3"
          />
          <h3 class="text-lg font-bold text-white truncate">{{ g.title }}</h3>
          <p class="text-gray-400 text-sm">{{ g.genre }}</p>
          <p class="text-yellow-400 font-semibold">⭐ {{ g.rating }}</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { ref, computed, onMounted } from "vue";

export default {
  setup() {
    const games = ref([]);
    const q = ref("");
    const genre = ref("");
    const genres = ref([]);

    const dummyGames = [
      { id: 1, title: "The Witcher 3: Wild Hunt", genre: "RPG", rating: 4.9, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/292030/header.jpg" },
      { id: 2, title: "Elden Ring", genre: "Action RPG", rating: 4.8, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/header.jpg" },
      { id: 3, title: "Minecraft", genre: "Sandbox", rating: 4.7, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1182480/header.jpg" },
      { id: 4, title: "Valorant", genre: "FPS", rating: 4.3, image: "https://cdn1.dotesports.com/wp-content/uploads/2023/04/18151312/valorant-key-art.jpeg" },
      { id: 5, title: "Genshin Impact", genre: "Adventure", rating: 4.6, image: "https://cdn2.steamgriddb.com/file/sgdb-cdn/thumb/ee73f06fef2b67fcf80ecf38b17d6a4b.jpg" },
      { id: 6, title: "Cyberpunk 2077", genre: "RPG", rating: 4.2, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg" },
    ];

    const fetchGames = () => {
      games.value = dummyGames;
      genres.value = [...new Set(dummyGames.map((g) => g.genre))];
    };

    const filteredGames = computed(() =>
      games.value.filter(
        (g) =>
          (genre.value ? g.genre === genre.value : true) &&
          g.title.toLowerCase().includes(q.value.toLowerCase())
      )
    );

    const recommendedGames = computed(() =>
      games.value.filter((g) => g.rating >= 4.5)
    );

    onMounted(fetchGames);

    return { q, genre, genres, filteredGames, recommendedGames };
  },
};
</script>
