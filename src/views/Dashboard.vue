<script setup>
import { store } from "../store/patients"
</script>

<template>
  <div>
    <h2>📊 Dashboard</h2>

    <!-- TOTAL PATIENTS -->
    <div class="card">
      <h3>Total Patients</h3>
      <p>{{ store.patients.length }}</p>
    </div>

    <!-- SICK PATIENTS -->
    <div class="card danger">
      <h3>Sick Patients</h3>
      <p>
        {{
          store.patients.filter(p => p.status === "Sick").length
        }}
      </p>
    </div>

    <!-- LIST -->
    <h3>Recent Patients</h3>
    <ul>
      <li v-for="(p, i) in store.patients" :key="i">
        👤 {{ p.name }} - 💊 {{ p.disease }} - 🟡 {{ p.status }}
      </li>
    </ul>
  </div>
</template>

<style>
.card {
  background: white;
  padding: 15px;
  margin: 10px 0;
  border-radius: 10px;
  width: 200px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}

.danger {
  border-left: 5px solid red;
}
</style>