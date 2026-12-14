lucide.createIcons()

const mensagem = "Seu espaço para aprender, organizar ideias e acompanhar sua evolução."

let i = 0;

function escrever() {
    if (i < mensagem.length) {
        document.getElementById("typewriter").textContent += mensagem.charAt(i);
        i++;

        setTimeout(escrever, 50);
    }
}

escrever();

const root = document.documentElement;
const toggleBtn = document.getElementById("theme-toggle");

function applyTheme(isDark) {
  root.classList.toggle("dark", isDark);
  toggleBtn.textContent = isDark ? "Modo claro" : "Modo escuro";
}

const savedTheme = localStorage.getItem("theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
const initialDark = savedTheme ? savedTheme === "dark" : prefersDark;

applyTheme(initialDark);

toggleBtn.addEventListener("click", () => {
  const nextIsDark = !root.classList.contains("dark");
  localStorage.setItem("theme", nextIsDark ? "dark" : "light");
  applyTheme(nextIsDark);
});
