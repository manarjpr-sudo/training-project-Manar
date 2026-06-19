const articles = document.querySelectorAll("article");

articles.forEach(article => {
  const text = article.querySelector(".articleText");
  const btn = article.querySelector(".readMoreBtn");
  if (!text || !btn) return;
  let expanded = false;
  btn.addEventListener("click", () => {
    if (!expanded) {
      text.style.maxHeight = "none";
      btn.textContent = "Show Less";
      expanded = true;
    } else {
      text.style.maxHeight = "30px";
      btn.textContent = "Read More";
      expanded = false;
    }
  });
});