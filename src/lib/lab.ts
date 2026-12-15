export const format = (n: number) => Math.round(n).toLocaleString('en-US');

export function labPanel(id: string) {
  const root = document.getElementById(id);
  if (!root) return;
  const get = <T extends HTMLElement = HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
  const input = (name: string) => get<HTMLInputElement>(`[name="${name}"]`);
  function read(name: string) {
    const control = input(name);
    const value = Number(control.value);
    get(`[data-reading="${name}"]`).textContent = format(value);
    control.setAttribute('aria-valuetext', format(value) + control.dataset.unit);
    return value;
  }
  get('.lab-controls').hidden = false;
  return { root, get, input, read };
}
