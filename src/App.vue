<template>
  <div class="layout">

    <!-- SIDEBAR -->
    <div class="sidebar">

      <!-- LOGO -->
      <div class="logo-box">
        <div class="logo-square">
          <div class="cross"></div>
        </div>
        <h2>KIZIBA-CLINIC</h2>
      </div>

      <router-link to="/">📊 Dashboard</router-link>
      <router-link to="/register">📝 Register</router-link>
      <router-link to="/appointments">📅 Appointments</router-link>
      <router-link to="/settings">⚙️ Settings</router-link>

    </div>

    <!-- MAIN -->
    <div class="content">

      <div class="page-title">
        KIZIBA-CLINIC DASHBOARD
      </div>

      <router-view />
    </div>

  </div>
</template>

<style>
.layout {
  display: flex;
  height: 100vh;
  font-family: Arial;
}

/* SIDEBAR */
.sidebar {
  width: 260px;
  background: #0b1220;
  color: white;
  padding: 25px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

/* LOGO */
.logo-box {
  text-align: center;
  margin-bottom: 25px;
}

.logo-square {
  width: 65px;
  height: 65px;
  background: #22c55e;
  margin: auto;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* CROSS */
.cross {
  width: 32px;
  height: 32px;
  position: relative;
}

.cross::before,
.cross::after {
  content: "";
  position: absolute;
  background: black;
  border-radius: 2px;
}

.cross::before {
  width: 100%;
  height: 6px;
  top: 50%;
  transform: translateY(-50%);
}

.cross::after {
  height: 100%;
  width: 6px;
  left: 50%;
  transform: translateX(-50%);
}

.logo-box h2 {
  margin-top: 10px;
  color: #22c55e;
  font-weight: bold;
  letter-spacing: 1px;
}

/* LINKS */
.sidebar a {
  color: white;
  text-decoration: none;
  padding: 12px;
  border-radius: 8px;
  background: #111827;
  transition: 0.3s;
  font-weight: 500;
}

.sidebar a:hover {
  background: #22c55e;
  color: black;
  transform: translateX(5px);
}

/* MAIN CONTENT */
.content {
  flex: 1;
  padding: 25px;
  background: #f1f5f9;
}

/* BIG HEADER */
.page-title {
  font-size: 30px;
  font-weight: 900;
  margin-bottom: 20px;
  color: #0f172a;
  letter-spacing: 1px;
}

/* GREEN BUTTON STYLE (use in Register page) */
button {
  background: #22c55e;
  color: white;
  padding: 10px 15px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: bold;
  transition: 0.3s;
}

button:hover {
  background: #16a34a;
  transform: scale(1.05);
}
</style>