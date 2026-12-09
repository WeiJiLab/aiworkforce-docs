const diagram = document.querySelector("figure img");
const caption = document.querySelector("figcaption p");
const views = document.querySelector("fieldset");
const overview = caption.textContent;
const image = diagram.src;
views.hidden = false;
views.addEventListener("change", ({ target }) => {
  diagram.src = target.value ? `${image}#${target.value}` : image;
  caption.textContent = target.dataset.caption ?? overview;
});
