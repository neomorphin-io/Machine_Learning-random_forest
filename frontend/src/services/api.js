export async function fetchMeta(signal) {
  const res = await fetch('/api/meta', { signal })
  if (!res.ok) {
    throw new Error(`Failed to load metadata (${res.status})`)
  }
  const data = await res.json()
  if (!data || !data.options) {
    throw new Error('Invalid metadata payload')
  }
  return data
}

export async function predictSingleApi(payload, signal) {
  const res = await fetch('/api/predict', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    signal
  })
  if (!res.ok) {
    throw new Error(`Prediction API unavailable (${res.status})`)
  }
  const data = await res.json()
  if (!data || !data.prediction) {
    throw new Error('Invalid prediction response')
  }
  return data
}

export async function predictBatchApi(records, signal) {
  const res = await fetch('/api/predict-batch', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(records),
    signal
  })
  if (!res.ok) {
    throw new Error(`Batch API unavailable (${res.status})`)
  }
  const data = await res.json()
  if (!data || !data.data) {
    throw new Error('Invalid batch response')
  }
  return data.data
}

