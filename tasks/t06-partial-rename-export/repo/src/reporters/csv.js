import { calcAvg } from '../math.js';

export function formatCsvRow(label, nums) {
  return `${label},${nums.length},${calcAvg(nums).toFixed(2)}`;
}
