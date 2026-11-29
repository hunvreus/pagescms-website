// A website build from extracted documentation can use the last synced snapshot.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import PO from 'pofile';
import { languages } from '../src/lib/site-locales.js';

const sources = {
  '../pagescms/src/locales': ['Admin', 'Content', 'Media', 'Overview', 'Configuration', 'Collaborators', 'Search entries…', 'New entry', 'Edit', 'Save', 'File saved', 'Required', 'Editor', 'Source', 'Image', 'Date', 'Close'],
  '../pagescms-hosted/plugins/permissions/locales': ['permissions.label.roles'],
  '../pagescms-hosted/plugins/media-s3/locales': ['media-s3.label.storage'],
  '../pagescms-hosted/plugins/integrations/locales': ['integrations.label.integrations'],
  '../pagescms-hosted/plugins/billing/locales': ['billing.label.billing'],
};
const snapshot = 'src/content/demo-ui.generated.json';
if (process.env.PAGESCMS_REFERENCE_DIR || process.env.PAGESCMS_HOSTED_REFERENCE_DIR || !existsSync('../pagescms/src/locales') || !existsSync('../pagescms-hosted/plugins')) {
  if (!existsSync(snapshot)) throw new Error('Missing demo translation snapshot');
  console.log('Using the bundled app labels for the homepage demo.');
} else {
  const labels = {};
  for (const { code } of languages) {
    labels[code] = {};
    for (const [directory, ids] of Object.entries(sources)) {
      const file = directory + '/' + code + '/messages.po';
      const items = PO.parse(readFileSync(file, 'utf8')).items;
      for (const id of ids) {
        const value = items.find(item => item.msgid === id && !item.obsolete)?.msgstr[0];
        if (!value) throw new Error('Missing "' + id + '" in ' + file);
        labels[code][id] = value;
      }
    }
  }
  writeFileSync(snapshot, JSON.stringify(labels, null, 2) + '\n');
}
