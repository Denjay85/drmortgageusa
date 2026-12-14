(() => {
  const $ = (id) => document.getElementById(id);
  if (!$("menu")) return;
  const menu = (open) => {
    $("menu").setAttribute("aria-expanded", String(open));
    $("nav").classList.toggle("show", open);
  };

  document.addEventListener("click", (e) => {
    if ($("menu")) menu(e.target.closest("#menu") && !$("nav").classList.contains("show") ? true : false);
  });
  document.addEventListener("keydown", (e) => {
    if ($("menu") && e.key === "Escape") menu(false);
  });
})();
