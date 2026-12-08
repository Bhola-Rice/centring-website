// Reference interactions only: no account, storage, invitation or network mutations.
const status = document.querySelector('#example-status');
document.querySelector('#text-size').addEventListener('change', event => {
  document.body.dataset.textSize = event.target.value;
});

document.addEventListener('click', event => {
  const trigger = event.target.closest('[data-edit]');
  if (trigger) {
    const form = document.getElementById(trigger.getAttribute('aria-controls'));
    form.hidden = !form.hidden;
    trigger.setAttribute('aria-expanded', String(!form.hidden));
    if (!form.hidden) form.querySelector('input,textarea').focus();
  }
  const cancel = event.target.closest('[data-cancel]');
  if (cancel) {
    const form = cancel.closest('form');
    form.querySelectorAll('input,textarea').forEach(input => input.setCustomValidity(''));
    form.reset();
    closeEditor(form);
    status.textContent = 'Example edit cancelled.';
  }
});

document.addEventListener('submit', event => {
  const form = event.target.closest('.inline-editor');
  if (!form) return;
  event.preventDefault();
  const input = form.querySelector('input,textarea');
  if (!input.value.trim()) {
    input.setCustomValidity('Enter a value or cancel this edit.');
    input.reportValidity();
    input.addEventListener('input', () => input.setCustomValidity(''), {once:true});
    return;
  }
  const role = form.closest('.record').querySelector('[data-role-value]');
  if (role) role.textContent = input.value.trim();
  input.defaultValue = input.value;
  closeEditor(form);
  status.textContent = 'Example updated on this page. No workspace record was changed.';
});

function closeEditor(form) {
  form.hidden = true;
  const trigger = document.querySelector(`[aria-controls="${form.id}"]`);
  trigger.setAttribute('aria-expanded', 'false');
  trigger.focus();
}
