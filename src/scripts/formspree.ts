/**
 * Progressive enhancement for Formspree forms.
 *
 * Markup contract (inside one wrapper element per form):
 * - `form[data-formspree]` posts to Formspree; without JavaScript it submits normally.
 * - `[data-label]` inside the submit button holds the button text.
 * - `template[data-form-success]` is copied into `[data-form-done]` (a polite live region) after a
 *   successful submission. Its first heading receives focus.
 * - `template[data-form-failure]` is copied into `[data-form-error]` (role="alert") on failure.
 */
export function enhanceFormspree(form: HTMLFormElement) {
  const wrapper = form.parentElement!;
  const button = form.querySelector<HTMLButtonElement>("button[type=submit]")!;
  const label = button.querySelector<HTMLElement>("[data-label]")!;
  const idleLabel = label.textContent;
  const error = form.querySelector<HTMLElement>("[data-form-error]")!;
  const failure = wrapper.querySelector<HTMLTemplateElement>("template[data-form-failure]")!;
  const success = wrapper.querySelector<HTMLTemplateElement>("template[data-form-success]")!;
  const done = wrapper.querySelector<HTMLElement>("[data-form-done]")!;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    button.disabled = true;
    button.setAttribute("aria-busy", "true");
    label.textContent = "Sending…";
    error.replaceChildren();

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error(`Formspree responded with ${response.status}`);

      form.hidden = true;
      done.replaceChildren(success.content.cloneNode(true));
      const heading = done.querySelector<HTMLElement>("h2, h3") ?? done;
      heading.tabIndex = -1;
      heading.focus();
    } catch {
      error.replaceChildren(failure.content.cloneNode(true));
      button.disabled = false;
      button.removeAttribute("aria-busy");
      label.textContent = idleLabel;
      // Disabling the button dropped focus; return it so keyboard users can retry.
      button.focus();
    }
  });
}
