import test from 'node:test';
import assert from 'node:assert/strict';
import { PORTFOLIO_PROJECTS } from '../data/portfolio';
import {
  filterProjects,
  getProjectCountByCategory,
  validateContactForm,
} from './portfolioLogic';

test('getProjectCountByCategory counts all projects and each core service category accurately', () => {
  const counts = getProjectCountByCategory(PORTFOLIO_PROJECTS);
  assert.equal(counts.all, 4);
  assert.equal(counts.web, 2);
  assert.equal(counts.capcut, 1);
  assert.equal(counts['ai-video'], 1);
});

test('filterProjects returns all projects for category all and empty query', () => {
  const result = filterProjects(PORTFOLIO_PROJECTS, 'all', '');
  assert.equal(result.length, 4);
});

test('filterProjects narrows by service category and matches stack/title case-insensitively', () => {
  const capcutOnly = filterProjects(PORTFOLIO_PROJECTS, 'capcut', '');
  assert.equal(capcutOnly.length, 1);
  assert.equal(capcutOnly[0].id, 'capcut-reels-campaign');

  const aiVideoOnly = filterProjects(PORTFOLIO_PROJECTS, 'ai-video', '');
  assert.equal(aiVideoOnly.length, 1);
  assert.equal(aiVideoOnly[0].id, 'ai-product-commercial');

  const reactMatches = filterProjects(PORTFOLIO_PROJECTS, 'all', 'react');
  assert.equal(reactMatches.length, 1);

  const capcutBnSearch = filterProjects(PORTFOLIO_PROJECTS, 'all', 'ক্যাপকাট');
  assert.equal(capcutBnSearch.length, 2);

  const uniqueBnSearch = filterProjects(PORTFOLIO_PROJECTS, 'all', 'ফিনলেজার');
  assert.equal(uniqueBnSearch.length, 1);
  assert.equal(uniqueBnSearch[0].id, 'finledger-analytics');

  const noMatch = filterProjects(PORTFOLIO_PROJECTS, 'web', 'capcut');
  assert.equal(noMatch.length, 0);
});

test('validateContactForm rejects empty or invalid inputs with localized errors', () => {
  const emptyBn = validateContactForm(
    { name: '', email: 'invalid-email', projectType: '', message: 'short' },
    'bn'
  );
  assert.equal(emptyBn.isValid, false);
  assert.ok(emptyBn.errors.name);
  assert.ok(emptyBn.errors.email);
  assert.ok(emptyBn.errors.projectType);
  assert.ok(emptyBn.errors.message);

  const emptyEn = validateContactForm(
    { name: 'A', email: 'bad@domain', projectType: 'web-dev', message: 'too short' },
    'en'
  );
  assert.equal(emptyEn.isValid, false);
  assert.match(emptyEn.errors.name ?? '', /at least 2/i);
  assert.match(emptyEn.errors.email ?? '', /valid email/i);
  assert.equal(emptyEn.errors.projectType, undefined);
  assert.match(emptyEn.errors.message ?? '', /at least 10/i);
});

test('validateContactForm passes valid contact payloads', () => {
  const valid = validateContactForm(
    {
      name: 'Rafi Hasan',
      email: 'rafi@example.com',
      projectType: 'capcut-edit',
      message: 'We need weekly CapCut reels editing and a landing page.',
    },
    'bn'
  );
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});
