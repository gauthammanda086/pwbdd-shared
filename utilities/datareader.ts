// src/utils/dataReader.ts

import fs from 'fs';
import path from 'path';

export function readTestData(filename: string) {
  const filePath = path.join(__dirname, '..', '..', 'featurefilesdata', filename);
  const rawData = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(rawData);
}