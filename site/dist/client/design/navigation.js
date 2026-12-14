(() => {
  const $ = (id) => document.getElementById(id);
  const menu = (open) => {
    $("menu").setAttribute("aria-expanded", String(open));
    $("nav").classList.toggle("show", open);
  };

  document.addEventListener("click", (e) => {
    if ($("menu")) menu(Boolean(e.target.closest("#menu")) && !$("nav").classList.contains("show"));
  });
  document.addEventListener("keydown", (e) => {
    if ($("menu") && e.key === "Escape") menu(false);
  });
})();
