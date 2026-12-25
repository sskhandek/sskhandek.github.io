const endpoint = 'https://gift-reservations-2wkw85.tangybeetle32.chatgpt.site/api/claims';
const buttons = document.querySelectorAll<HTMLButtonElement>('.wish-claim');
const dialog = document.querySelector<HTMLDialogElement>('#claim-dialog')!;
const form = document.querySelector<HTMLFormElement>('#claim-form')!;
const email = document.querySelector<HTMLInputElement>('#claim-email')!;
const fields = document.querySelector<HTMLElement>('#claim-fields')!;
const message = document.querySelector<HTMLElement>('#claim-message')!;
const closeButton = document.querySelector<HTMLButtonElement>('#claim-close')!;
const submit = document.querySelector<HTMLButtonElement>('#claim-submit')!;
const warning = document.querySelector<HTMLElement>('#claim-unavailable')!;
let selected: HTMLButtonElement;
let refreshNumber = 0;

function setStatus(button: HTMLButtonElement, label: string) {
    button.textContent = label;
    button.disabled = label !== 'Claim';
    button.setAttribute('aria-label', label + ' — ' + button.dataset.name);
}

async function refresh() {
    const version = ++refreshNumber;
    try {
        const response = await fetch(endpoint, { cache: 'no-store', signal: AbortSignal.timeout(10000) });
        const { claimed } = await response.json();
        if (!response.ok || !Array.isArray(claimed)) throw new Error();
        if (version !== refreshNumber) return;
        warning.hidden = true;
        buttons.forEach(button => setStatus(button, claimed.includes(button.dataset.id) ? 'Claimed' : 'Claim'));
    } catch {
        if (version !== refreshNumber) return;
        warning.hidden = false;
        buttons.forEach(button => setStatus(button, 'Unavailable'));
    }
}

buttons.forEach(button => button.addEventListener('click', () => {
    selected = button;
    form.reset();
    message.textContent = '';
    dialog.querySelector('#claim-product')!.textContent = button.dataset.name!;
    fields.hidden = submit.hidden = false;
    closeButton.textContent = 'Cancel';
    dialog.showModal();
}));

closeButton.addEventListener('click', () => dialog.close());
dialog.addEventListener('cancel', event => {
    if (submit.disabled) event.preventDefault();
});
dialog.addEventListener('close', () => {
    form.reset();
    if (selected.disabled) selected.closest('li')?.querySelector('a')?.focus({ preventScroll: true });
});

form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled || submit.hidden) return;
    const id = selected.dataset.id!;
    submit.disabled = closeButton.disabled = true;
    message.textContent = 'Saving your claim…';
    try {
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id, email: email.value.trim(), website: new FormData(form).get('website') }),
            signal: AbortSignal.timeout(15000),
        });
        const result = await response.json();
        if (response.status === 400) {
            message.textContent = 'Please check your email address and try again.';
            email.focus();
            return;
        }
        if (response.status === 404) {
            message.textContent = 'This gift is no longer on the list. Refresh the page for the latest gifts.';
            setStatus(selected, 'Unavailable');
        } else if (response.status === 409 || (response.status === 201 && result.id === id)) {
            ++refreshNumber;
            setStatus(selected, 'Claimed');
            message.textContent = response.status === 409
                ? 'Someone already claimed this gift. Please choose another one.'
                : 'Thank you! You’ve claimed this gift. You can use the product link to buy it.';
        } else {
            throw new Error();
        }
        form.reset();
        fields.hidden = submit.hidden = true;
        closeButton.textContent = 'Done';
    } catch {
        message.textContent = 'Couldn’t confirm your claim. Please check availability again before buying.';
    } finally {
        submit.disabled = closeButton.disabled = false;
        if (submit.hidden) closeButton.focus();
    }
});

warning.querySelector('button')!.addEventListener('click', refresh);
document.addEventListener('visibilitychange', () => {
    if (!document.hidden && !dialog.open) refresh();
});
window.addEventListener('pageshow', event => { if (event.persisted) refresh(); });
if (buttons.length) refresh();
