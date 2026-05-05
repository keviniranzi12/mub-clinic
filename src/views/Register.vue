<script setup>
import { ref } from "vue"
import { store } from "../store/patients"

const name = ref("")
const age = ref("")
const disease = ref("")
const message = ref("")

const registerPatient = () => {
  if (name.value && age.value && disease.value) {

    store.patients.push({
      name: name.value,
      age: age.value,
      disease: disease.value,
      status: "Sick"   // 👈 important
    })

    message.value = "Patient registered (Sick) ✔"

    name.value = ""
    age.value = ""
    disease.value = ""
  }
}
</script>

<template>
  <div>
    <h2>📝 Register Patient</h2>

    <input v-model="name" placeholder="Name" /><br><br><br>
    <input v-model="age" placeholder="Age" /><br><br><br>
    <input v-model="disease" placeholder="Disease" /><br><br>

    <button @click="registerPatient">Register</button>

    <p>{{ message }}</p>
  </div>
</template>