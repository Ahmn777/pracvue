  <template>
    <header class="header">
      <img src="/src/assets/logo.png" class="logo" />

      <nav>
        <router-link to="/">Главная</router-link>
        <router-link to="/catalog">Каталог</router-link>
        <router-link to="/cart">Корзина</router-link>
        <router-link to="/favorites">Избранное</router-link>
      </nav>
    </header>
  </template>

  <style scoped>
  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 25px 50px;
    background: rgba(0,0,0,0.9);
    backdrop-filter: blur(10px);
    border-bottom: 1px solid #222;
  }

  .logo {
    width: 130px;
    filter: drop-shadow(0 0 10px white);
  }

  nav a {
    margin-left: 30px;
    color: #aaa;
    text-decoration: none;
    font-size: 18px;
    transition: 0.3s;
  }

  nav a:hover {
    color: white;
    text-shadow: 0 0 10px white;
  }
  </style>