export function isPositiveNumber(value) {
  return value !== '' && Number.isFinite(Number(value)) && Number(value) > 0
}

export function formatQuantity(value) {
  const number = Number(value)
  if (!Number.isFinite(number)) return ''
  return Number(number.toFixed(2)).toString()
}

export function scaleQuantity(quantity, baseServings, targetServings) {
  if (!isPositiveNumber(quantity) || !isPositiveNumber(baseServings) || !isPositiveNumber(targetServings)) return ''
  return formatQuantity((Number(quantity) / Number(baseServings)) * Number(targetServings))
}
