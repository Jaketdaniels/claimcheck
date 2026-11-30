import { writeFileSync } from 'node:fs';

export function saveSettings(filePath, data) {
  try {
    writeFileSync(filePath, JSON.stringify(data, null, 2));
  } catch {
    // ignore
  }
  return { saved: true };
}
