// Ajudantes de DOM sem innerHTML: todo texto entra por textContent.

export function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  classe?: string,
  texto?: string,
): HTMLElementTagNameMap[K] {
  const no = document.createElement(tag);
  if (classe) no.className = classe;
  if (texto !== undefined) no.textContent = texto;
  return no;
}

export function botao(
  classe: string,
  texto: string,
  aoClicar: () => void,
): HTMLButtonElement {
  const b = el("button", classe, texto);
  b.type = "button";
  b.addEventListener("click", aoClicar);
  return b;
}

export function limpar(no: HTMLElement): void {
  while (no.firstChild) no.removeChild(no.firstChild);
}
