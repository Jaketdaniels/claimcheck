import { calcAvg } from './math.js';

export function summarize(nums) {
  return { count: nums.length, mean: calcAvg(nums) };
}
