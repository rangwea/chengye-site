const filters = document.querySelector(".filters");
const buttons = [...filters.querySelectorAll("button[data-filter]")];
const articles = [...document.querySelectorAll(".article")];
const status = document.querySelector("#article-status");

function updateArticles() {
  const category = new URLSearchParams(location.search).get("category");
  const selected = buttons.find((button) => button.dataset.filter === category) ?? buttons[0];

  for (const button of buttons) {
    button.setAttribute("aria-pressed", String(button === selected));
  }

  let visible = 0;
  for (const article of articles) {
    article.hidden = selected.dataset.filter !== "all" && article.dataset.category !== selected.dataset.filter;
    visible += Number(!article.hidden);
  }
  status.textContent = `${selected.textContent}分类，共 ${visible} 篇文章`;
}

for (const button of buttons) {
  button.addEventListener("click", () => {
    if (button.getAttribute("aria-pressed") === "true") return;

    const url = new URL(location.href);
    if (button.dataset.filter === "all") {
      url.searchParams.delete("category");
    } else {
      url.searchParams.set("category", button.dataset.filter);
    }

    // A local HTML file can restrict history changes on some browsers.
    try {
      history.pushState(null, "", url);
      updateArticles();
    } catch (error) {
      if (error.name !== "SecurityError") throw error;
      location.assign(url);
    }
  });
}

window.addEventListener("popstate", updateArticles);
updateArticles();
filters.hidden = false;
