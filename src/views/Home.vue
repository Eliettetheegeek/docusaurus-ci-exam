<template>
  <div class="home">
    <div class="hero">
      <h1 class="rainbow-text"> Bienvenue sur mon super projet Docusaurus CI/CD</h1>
      <p class="subtitle">Un projet avec déploiement automatique et Shit Flow, j'espeère j'aurais une bonne note T-T</p>
    </div>

    <div class="cards">
      <div class="card blue">
        <h2>Documentation</h2>
        <p>Ici regardez tous les étapes de mon projet</p>
      </div>
      <div class="card purple">
        <h2>CI/CD</h2>
        <p>La j'ai déployé les GitHub pages</p>
      </div>
      <div class="card pink">
        <h2>Shit Flow</h2>
        <p>Un workflow vite fait </p>
      </div>
      <div class="card orange">
        <h2>Tests</h2>
        <p>Tests unitaires et linting automatique</p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Home'
}
</script>

<style scoped>
.home {
  color: white;
}

.hero {
  text-align: center;
  padding: 4rem 2rem;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  backdrop-filter: blur(10px);
  margin-bottom: 3rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

.rainbow-text {
  font-size: 3rem;
  background: linear-gradient(45deg, #ff6b6b, #4ecdc4, #45b7d1, #f7b731, #5f27cd);
  background-size: 300%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: rainbow 3s ease infinite;
  margin-bottom: 1rem;
}

@keyframes rainbow {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}

.subtitle {
  font-size: 1.5rem;
  color: rgba(255, 255, 255, 0.9);
}

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.card {
  padding: 2rem;
  border-radius: 15px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
  transition: transform 0.3s, box-shadow 0.3s;
  cursor: pointer;
}

.card:hover {
  transform: translateY(-10px);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.3);
}

.card.blue { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); }
.card.purple { background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); }
.card.pink { background: linear-gradient(135deg, #fa709a 0%, #fee140 100%); }
.card.orange { background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%); }

.card h2 {
  margin-bottom: 1rem;
  font-size: 1.8rem;
}

.card p {
  color: rgba(255, 255, 255, 0.9);
}
</style>

<!-- Made by ElieTheeGeek -->