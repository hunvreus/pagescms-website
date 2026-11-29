import quickStart from '../../docs/quick-start.md?raw';

// The English prompt is published by core as a fenced text block in the quick start.
const block = quickStart.match(/^### Set up with a coding agent\s*\n[\s\S]*?^```text\r?\n([\s\S]*?)\r?\n```/m);
if (!block) throw new Error('Missing coding agent prompt in the OSS quick start');
export const setupPrompt = block[1];
