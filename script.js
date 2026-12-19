// ===== Configuración: edita estos valores =====
const CONFIG = {
  // El correo se arma aquí para que no aparezca tal cual en el HTML (menos spam de bots).
  emailUser: "edelpino",
  emailDomain: "gmail.com",
  // Pega aquí la URL de tu LinkedIn actualizado; si queda vacía, el botón no se muestra.
  linkedin: "",
};
// ==============================================

(function () {
  const root = document.documentElement;
  const toggle = document.getElementById("lang-toggle");

  function setLang(lang) {
    root.dataset.ui = lang;
    root.lang = lang;
    toggle.textContent = lang === "en" ? "ES" : "EN";
    try { localStorage.setItem("lang", lang); } catch (e) {}
  }

  let saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  const fromUrl = new URLSearchParams(location.search).get("lang");
  const browser = (navigator.language || "en").toLowerCase().startsWith("es") ? "es" : "en";
  setLang(fromUrl === "es" || fromUrl === "en" ? fromUrl : saved || browser);

  toggle.addEventListener("click", () => setLang(root.dataset.ui === "en" ? "es" : "en"));

  const mail = CONFIG.emailUser + "@" + CONFIG.emailDomain;
  document.querySelectorAll(".js-mail").forEach((a) => { a.href = "mailto:" + mail; });

  if (CONFIG.linkedin) {
    document.querySelectorAll(".js-linkedin").forEach((a) => {
      a.href = CONFIG.linkedin;
      a.hidden = false;
    });
  }

  document.getElementById("year").textContent = new Date().getFullYear();
})();
