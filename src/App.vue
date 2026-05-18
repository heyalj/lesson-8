<template>
  <div class="slds-scope">
    <header class="app-header">
      <div class="app-header__inner">
        <span class="app-header__app">Sales platform</span>
        <span class="app-header__sep" aria-hidden="true">›</span>
        <span class="app-header__page">Sales app</span>
      </div>
    </header>
    <main>
      <router-view />
    </main>
  </div>
</template>

<style scoped>
.app-header {
  background-color: #032d60;
  padding: 0.5rem 1.5rem;
  min-height: 2.75rem;
  display: flex;
  align-items: center;
}

.app-header__inner {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #fff;
  font-size: 0.8125rem;
}

.app-header__app {
  font-weight: 600;
  letter-spacing: 0.01em;
}

.app-header__sep {
  color: rgba(255, 255, 255, 0.5);
}

.app-header__page {
  color: rgba(255, 255, 255, 0.8);
}
</style>
