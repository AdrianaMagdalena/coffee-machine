const template = document.createElement("template");
const templateHtml = `
  <div class="coffee-machine__coffee-choice">
    <div class="coffee-machine__coffee-choice-text">
        <p></p>
        <span></span>
    </div>
    <button></button>
  </div>
`;

template.innerHTML = templateHtml.trim();

export class Coffee {
  parentElement;
  nameElement;
  priceElement;
  btnElement;

  /**
   * Creates a coffee option
   * @param {object} obj
   * @param {string} obj.text
   * @param {string} obj.price
   * @param {string} obj.selector
   */

  constructor(obj) {
    this.parentElement = document.querySelector(obj.selector);

    const fragment = template.content.cloneNode(true);
    console.log(this.parentElement.children);
    this.name = fragment.querySelector("p");
    this.btn = fragment.querySelector("button");
    this.priceElement = fragment.querySelector("span");

    this.name.textContent = obj.text;
    this.priceElement.textContent = obj.price + " Ft";
    this.btn.setAttribute("data-price", obj.price);

    this.parentElement.appendChild(fragment);
  }
}
