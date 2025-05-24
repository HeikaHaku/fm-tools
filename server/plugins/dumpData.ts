/*
// This plugin runs once per day in production.
// It dumps specific Mongoose models to /var/data-models-backup/*.json
// Then commits and pushes those files to a Git repo — if any changes exist.

import fs from 'fs/promises';
import path from 'path';
import { execSync } from 'child_process';
import {
  ConfigModel,
  ClassModel,
  FormulaModel,
  PowerLevelModel,
  ShopModel,
} from '~~/server/models';

const gitRepoPath = '/var/data-models-backup';

async function dumpModel(name: string, data: object) {
  if (
    (Array.isArray(data) && data.length === 0) ||
    (!Array.isArray(data) && Object.keys(data).length === 0)
  ) {
    console.log(`⏭️ Skipping ${name}: no data to dump.`);
    return;
  }

  const filePath = path.resolve(gitRepoPath, `${name}.json`);
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(data, null, 2));
  console.log(`✅ Dumped ${name}`);
}

function execInRepo(cmd: string) {
  execSync(cmd, { cwd: gitRepoPath, stdio: 'inherit' });
}

function commitIfChanged() {
  try {
    execSync('git rev-parse --is-inside-work-tree', { cwd: gitRepoPath });
  } catch {
    console.warn(`⚠️  ${gitRepoPath} is not a Git repo — skipping commit.`);
    return;
  }

  execInRepo('git add -u *.json');

  try {
    execSync('git diff --cached --quiet', { cwd: gitRepoPath });
    console.log('⏭️ No changes to commit.');
  } catch {
    const timestamp = new Date().toISOString();
    execInRepo(`git commit -m "Auto-dump update (${timestamp})"`);
    execInRepo('git push');
    console.log('✅ Changes committed and pushed.');
  }
}

async function dumpDatabase() {
  await connectMongoose();

  const [configs, formulas, classes, powerLevels, shops] = await Promise.all([
    ConfigModel.find().select('-_id').lean(),
    FormulaModel.find().select('-_id').lean(),
    ClassModel.find().select('-_id').lean(),
    PowerLevelModel.find().select('-_id').lean(),
    ShopModel.find().select('-_id').lean(),
  ]);

  await Promise.all([
    dumpModel('config', Object.fromEntries(configs.map(c => [c.name, c]))),
    dumpModel('formulas', formulas),
    dumpModel('classes', Object.fromEntries(classes.map(c => [c.name, c]))),
    dumpModel('power-levels', powerLevels),
    dumpModel('shops', shops),
  ]);
}

export default defineNitroPlugin(() => {
  if (process.env.NODE_ENV !== 'production') {
    console.log('[DumpCron] Skipping: not in production.');
    return;
  }

  const ONE_DAY = 1000 * 60 * 60 * 24;

  setInterval(async () => {
    try {
      console.log('[DumpCron] Running scheduled dump-and-commit...');
      await dumpDatabase();
      commitIfChanged();
    } catch (err) {
      console.error('[DumpCron] ❌ Error during dump or commit:', err);
    }
  }, ONE_DAY);
});
*/

export default defineNitroPlugin(() => ({}));
