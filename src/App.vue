<template>
  <div id="app">
    <nav class="navbar">
      <h1>🚀 Exam documachin CI/CD</h1>
      <div class="nav-links">
        <router-link to="/">Home</router-link>
        <router-link to="/init">Initialisation</router-link>
        <router-link to="/cicd">CI/CD</router-link>
        <router-link to="/deploy">Déploiement</router-link>
        <router-link to="/tests">Tests</router-link>
        <router-link to="/shitflow">Shit Flow</router-link>
      </div>
    </nav>
    <main>
      <router-view />
    </main>
  </div>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
}

#app {
  min-height: 100vh;
}

.navbar {
  background: rgba(255, 255, 255, 0.95);
  padding: 1.5rem 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
}

.navbar h1 {
  color: #667eea;
  margin-bottom: 1rem;
  font-size: 2rem;
}

.nav-links {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.nav-links a {
  padding: 0.5rem 1rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  text-decoration: none;
  border-radius: 8px;
  transition: transform 0.3s, box-shadow 0.3s;
  font-weight: 600;
}

.nav-links a:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.nav-links a.router-link-active {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

main {
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}
</style>

<!-- Made by ElieTheeGeek -->