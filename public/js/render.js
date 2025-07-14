export function renderLineItems(items, containerSelector = '#order-items') {
  const container = document.querySelector(containerSelector);
  if (!container || !items) return;

  container.innerHTML = '';

  items.forEach(item => {
    const li = document.createElement('li');
    li.innerHTML = `
      <span class="label">${item.name}</span>
      <div class="count">${item.qty} x <span class="price">$${(item.unit_price_in_cents / 100).toFixed(2)}</span></div>
      <span class="total-price">$${(item.total_in_cents / 100).toFixed(2)}</span>
    `;
    container.appendChild(li);
  });
}

export function getValueByPath(obj, path, formatCentsToDollars = false) {
  const value = path.split('.').reduce((acc, key) => {
    if (!acc) return undefined;

    const arrayMatch = key.match(/^(\w+)\[(\d+)\]$/);
    if (arrayMatch) {
      const [, arrKey, index] = arrayMatch;
      return acc[arrKey]?.[parseInt(index)];
    }

    return acc[key];
  }, obj);

  if (formatCentsToDollars && value && typeof value === 'number') {
    return `$${(value / 100).toFixed(2)}`;
  }

  return value;
}