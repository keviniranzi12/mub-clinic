<script setup>
import { store } from "../store/patients"
</script>

<template>
  <div>
    <h2>📅 Appointments</h2>

    <ul>
      <li v-for="(p, i) in store.patients" :key="i">
        👤 {{ p.name }} |
        🎂 {{ p.age }} |
        💊 {{ p.disease }} |
        🟡 {{ p.status }}
      </li>
    </ul>
  </div>
</template>