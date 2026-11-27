// One key per accepted request keeps submissions from different tabs independent.
const prefix = 'almaty-snow-school:booking:'

export function saveReceipt(key, record) {
  localStorage.setItem(prefix + key, JSON.stringify(record))
}

export function readReceipts() {
  const receipts = []
  for (const key of Object.keys(localStorage)) {
    if (!key.startsWith(prefix)) continue
    try {
      const record = JSON.parse(localStorage.getItem(key))
      if (record?.number && record.created && record.lesson && record.rate)
        receipts.push(record)
    } catch {
      // An incomplete record must not prevent the other receipts from opening.
    }
  }
  return receipts.sort((a, b) => b.created.localeCompare(a.created))
}
