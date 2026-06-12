const STORAGE_KEY = "markdown-input";

const markdownInput = document.getElementById("markdown-input");
const convertButton = document.getElementById("convert-button");
const clearButton = document.getElementById("clear-button");
const status = document.getElementById("status");
const preview = document.getElementById("preview");

const markdown = window.markdownit({
  html: false,
  linkify: true,
  breaks: true,
  typographer: false
});

function setStatus(message, tone = "") {
  status.textContent = message;
  if (tone) {
    status.dataset.tone = tone;
    return;
  }
  delete status.dataset.tone;
}

function loadDraft() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved !== null) {
    markdownInput.value = saved;
    renderPreview(saved);
  }
}

function saveDraft(value) {
  localStorage.setItem(STORAGE_KEY, value);
}

function renderPreview(source) {
  preview.innerHTML = source.trim() ? markdown.render(source) : "";
}

function buildClipboardHtml(renderedHtml) {
  return [
    "<html>",
    "<body>",
    "<div>",
    renderedHtml,
    "</div>",
    "</body>",
    "</html>"
  ].join("");
}

async function copyRichHtml(html, plainText) {
  const item = new ClipboardItem({
    "text/html": new Blob([html], { type: "text/html" }),
    "text/plain": new Blob([plainText], { type: "text/plain" })
  });
  await navigator.clipboard.write([item]);
}

async function handleConvert() {
  const source = markdownInput.value.trim();
  if (!source) {
    setStatus("Markdownを入力してから変換してください。", "error");
    return;
  }

  const renderedHtml = markdown.render(source);
  const clipboardHtml = buildClipboardHtml(renderedHtml);

  try {
    await copyRichHtml(clipboardHtml, source);
    saveDraft(source);
    renderPreview(source);
    setStatus("リッチテキストHTMLをコピーしました。Google Docsにそのまま貼り付けできます。", "success");
  } catch (error) {
    setStatus("コピーに失敗しました。Chromeのクリップボード許可状態を確認してください。", "error");
  }
}

markdownInput.addEventListener("input", (event) => {
  const value = event.target.value;
  saveDraft(value);
  renderPreview(value);
  if (!value.trim()) {
    setStatus("Markdownを貼り付けて、Google Docs向けのリッチテキストHTMLをコピーできます。");
  }
});

convertButton.addEventListener("click", handleConvert);

clearButton.addEventListener("click", () => {
  markdownInput.value = "";
  localStorage.removeItem(STORAGE_KEY);
  renderPreview("");
  setStatus("入力内容をクリアしました。");
  markdownInput.focus();
});

loadDraft();