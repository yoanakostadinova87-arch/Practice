import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

// Use the Node.js fs module: import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

// Read the file and parse it. JSON.parse returns any: treat the result as unknown.
// Throw a clear error when the file is missing, is not valid JSON or does not contain an array.
export function readRequests(path: string): unknown[] {
  let fileContent = readFileSync(path,'utf-8');
  let fileJson = JSON.parse(fileContent);
  return fileJson;

}

// Write the summary as pretty-printed JSON. Create the folder if it does not exist.
export function writeSummary(path: string, summary: object): void {
  mkdirSync('out', { recursive: true });
  writeFileSync(path, JSON.stringify(summary, null, 2));
}
export function printReport(path: string, summary: object): void {
  mkdirSync('out', { recursive: true });
  writeFileSync(path, JSON.stringify(summary, null, 2));
}