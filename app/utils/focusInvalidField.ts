/** Safari does not scroll to a field on focus, so bring it below the sticky header here. */
export async function focusInvalidField() {
  await nextTick();
  const field = document.querySelector<HTMLInputElement>("main [aria-invalid]");
  field?.focus({ preventScroll: true });
  field?.scrollIntoView({ block: "nearest" });
}
