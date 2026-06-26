<template>
  <div class="flex min-h-screen flex-col bg-white text-slate-950">
    <NuxtRouteAnnouncer />

    <header class="sticky top-0 z-10 border-b border-slate-200 bg-white">
      <div class="mx-auto flex max-w-6xl items-center px-6 py-4">
        <a
          class="text-lg font-semibold text-slate-950 transition hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600"
          href="/"
        >
          CRUD Demo
        </a>
      </div>
    </header>

    <main class="flex-1">
      <NuxtWelcome />
    </main>

    <footer class="border-t border-slate-200">
      <div
        class="mx-auto max-w-6xl px-6 py-4 text-center text-sm text-slate-600"
      >
        Všechna práva vyhrazena © 2026
      </div>
    </footer>
  </div>
</template>
