const out = document.getElementById("out");
let n = 0;
document.getElementById("btn").addEventListener("click", () => {
  n++;
  out.textContent = `JavaScript тоже работает — нажато ${n} раз(а).`;
});
