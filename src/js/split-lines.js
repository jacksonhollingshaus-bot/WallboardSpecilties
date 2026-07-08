export function splitLines(el) {
  const words = el.textContent.trim().split(/\s+/);
  el.innerHTML = words.map((w) => `<span class="split-word">${w}</span>`).join(" ");
  const wordEls = Array.from(el.querySelectorAll(".split-word"));

  const lines = [];
  let currentTop = null;
  let currentLine = [];

  wordEls.forEach((w) => {
    const top = w.offsetTop;
    if (currentTop === null) currentTop = top;
    if (Math.abs(top - currentTop) > 2) {
      lines.push(currentLine);
      currentLine = [];
      currentTop = top;
    }
    currentLine.push(w);
  });
  if (currentLine.length) lines.push(currentLine);

  el.innerHTML = "";
  const inners = lines.map((lineWords) => {
    const lineWrap = document.createElement("div");
    lineWrap.className = "split-line";
    const inner = document.createElement("div");
    inner.className = "split-line-inner";
    lineWords.forEach((w, i) => {
      inner.appendChild(w);
      if (i < lineWords.length - 1) inner.appendChild(document.createTextNode(" "));
    });
    lineWrap.appendChild(inner);
    el.appendChild(lineWrap);
    return inner;
  });

  return inners;
}
