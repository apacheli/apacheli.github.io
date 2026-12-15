import { generatePassphrase, highlightPassword, loadWords } from "./passgen.js";

await loadWords();

const cap = document.getElementById("cap");
const result = document.getElementById("result");
const range = document.getElementById("range");
const rangeResult = document.getElementById("range-result");
const sep = document.getElementById("sep");

let _result;

const generate = () => {
  rangeResult.value = range.value;
  _result = generatePassphrase({
    len: range.valueAsNumber,
  });
  main();
};

const main = () => {
  let p = _result; // _result.slice(0);
  if (cap.checked) {
    p = _result.map((e) => e[0].toUpperCase() + e.substring(1));
  }
  result.innerHTML = highlightPassword(p.join(sep.checked ? "" : "-"));
};

cap.onclick = main;
sep.onclick = main;

rangeResult.oninput = () => {
  if (!/^\d+$/.test(rangeResult.value)) {
    return;
  }
  const value = Math.min(16, Number(rangeResult.value));
  if (value < 1) {
    return;
  }
  range.valueAsNumber = value;
  generate();
};

range.oninput = generate;
document.getElementById("generate-passphrase").onclick = generate;

document.getElementById("clipboard").onclick = async () => {
  await navigator.clipboard.writeText(result.textContent);
  alert("Copied passphrase!");
};

generate();
