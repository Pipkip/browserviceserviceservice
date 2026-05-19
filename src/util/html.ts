export function html(code: string) {
  const parent = document.createElement("div");
  parent.innerHTML = code;

  return parent.firstElementChild! as HTMLElement;
}
