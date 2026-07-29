/*
	6. //-[Kávéautomata]-//

	(Nem várom el, hogy ezt teljes egészében megcsináljátok, de mindenképp kezdjétek el, és ha majd kész, mutassátok be.)

	Egy külön HTML oldalon próbáljátok elkészíteni a Kávéautómatát, most már egy valódi kávéautómata dizájnal. 
	Az oldalon legyen egy div, melyben az automata dizájnja van, és melett egy másik div, ami a pénztárcánk, 
	amiben a pénzeink vannak. (lehetnek olyan érmék vagy pénzek is, amit nem fogad el az autómata)
	Amikor a egy pénzre kattintunk, az kerüljön az automatába, ha olyan pénzre kattintottunk, amit az automata elfogad. 
	Az automata kijelzőjén pedig lássuk, hogy ezzel az értékkel nőtt a bedobott érmék összege. 
	Majd ha elgendő összeg, összeg gyűlt össze egy italra, válasszunk italt. (legyen legalább 3 lehetőség az automatán.
	Eszpresszó, Jegeskávé... stb) Kattintsunk a kiválasztott italra. Ekkor a kijelzőn jelenjen meg a "Kávé folyamatban..." felírat
	a kijelzőn, majd 3 másodperc múlva, hogy "A kévé elkészült". (Ezt a már tanult setTimeout függvénnyel be tudjátok időzíteni.)
	Még az időzítés előtt pedig adjátok vissza a visszajárót. HA van visszajáró, az automata dizájnjában jelenjen meg a visszasdott pénz.
	(Pl egy kerek div, abban a divben, ami az automat dizájnjában a pénzt visszadó rekeszt jelképezi. Vagy egy png, amin aprópénz van)
	Az autómata ezen rekeszére klikkelve pedig a visszadott érmék jelenjenek meg a pénztárcában.

	Az automata és a pénztárca tervezéséhez használjatok valamilyen rajzprogramot, amiben négyszögeket tudok egymásba rajzolni,
	és utólag méretezni. Ilyen az ingyenes Inkscape, amit én is használok, vagy éppenséggel a szintén ingyenes LibreOffice Draw
	vektorgrafikus rajzprogramja. (Képzeljétek el, a LibreOffice Draw-ja a programozók számára, még folyamatábrák szerkesztésére 
	is kínál lehetőséget.) Vagy akár egy kockás füzetben is megtervezhetitek a kávéautomatát. Tudjátok: Azért fontos ez,
	hogy lássátok egybe, a teljes keretszerkezetet, ami alapján már sokkal könnyebb megcsinálni a HTML struktúrát, és a hozzá
	tartozó CSS-t :)

	Jó munkát!
*/

const wallet = document.querySelector(".wallet");

wallet.addEventListener("click", () => {
  wallet.classList.add("open");
});

const coinsInWallet = [10, 20, 50, 100, 200];

const walletInner = document.querySelector(".wallet__top");
const coinTemplate = document.createElement("template");
const coinTemplateHtml = `
    <div class="coin-wrap">
        <button class="coin" draggable="true">
            <div class="coin-inner"></div>
        </button>
        <div class="coin-pocket"></div>
    </div>
`;
coinTemplate.innerHTML = coinTemplateHtml.trim();

coinsInWallet.forEach((value) => {
  const fragment = coinTemplate.content.cloneNode(true);
  const coinWrap = fragment.querySelector(".coin-wrap");
  const coin = fragment.querySelector(".coin");
  const coinInner = fragment.querySelector(".coin-inner");
  const coinPocket = fragment.querySelector(".coin-pocket");

  coinWrap.classList.add(`coin-wrap--${value}`);
  coin.setAttribute("data-value", value);
  coinInner.textContent = value;
  coinPocket.textContent = Math.floor(Math.random() * 5) + 1;

  walletInner.appendChild(fragment);
});

import { Coffee } from "./assets/modules/coffees.js";

const coffeeOptions = document.querySelector(".coffee-machine__coffee-options");

const coffees = [
  { name: "Americano", price: 220 },
  { name: "Latte", price: 270 },
  { name: "Espresso", price: 150 },
];

coffees.forEach((coffee) => {
  const coffeeChoice = new Coffee({
    text: coffee.name,
    price: coffee.price,
    selector: ".coffee-machine__coffee-options",
  });
});
