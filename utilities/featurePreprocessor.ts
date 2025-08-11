// src/utils/featurePreprocessor.ts

import fs from 'fs';
import path from 'path';
import { readTestData } from './datareader'

export function preprocessFeatures() {
  const featureDir = path.join(__dirname, '..', 'features');
  const files = fs.readdirSync(featureDir);

  files.forEach(file => {
    if (file.endsWith('.feature')) {
      const filePath = path.join(featureDir, file);
      let content = fs.readFileSync(filePath, 'utf8');

      if (content.includes('{DATA_PLACEHOLDER}')) {
        const testData = readTestData('snapcelladduser.json');
        const examples = testData.testCases.map((testCase: any) =>
          `  | ${testCase.State} | ${testCase.Dealer} | ${testCase.firstName} | ${testCase.lastName} | ${testCase.email} | ${testCase.telephone} | ${testCase.usertype} | ${testCase.approval} |`
        ).join('\n');

        content = content.replace('{DATA_PLACEHOLDER}', examples);
        fs.writeFileSync(filePath, content);
      }
    }
  });
}