<script setup>
import { store } from "../store/patients"

const markTreated = (patient) => {
  patient.status = "Treated"
}

const markWaiting = (patient) => {
  patient.status = "Waiting"
}
</script>

<template>
  <div>
    <h2>👨‍⚕️ Doctor Panel (Settings)</h2>

    <div v-if="store.patients.length === 0">
      No patients available
    </div>

    <div v-for="(p, i) in store.patients" :key="i" class="card">
      <p><b>Name:</b> {{ p.name }}</p>
      <p><b>Disease:</b> {{ p.disease }}</p>
      <p><b>Status:</b> {{ p.status }}</p>

      <button @click="markTreated(p)">✔ Treated</button>
      <button @click="markWaiting(p)">⏳ Waiting</button>
    </div>
  </div>
</template>

<style>
.card {
  background: white;
  padding: 10px;
  margin-bottom: 10px;
  border-radius: 8px;
}
button {
  margin-right: 5px;
}
</style>