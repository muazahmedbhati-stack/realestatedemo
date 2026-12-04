import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateContactForm,
  validateEnquiryForm,
  validateNewsletterEmail,
} from './validation';

test('validateNewsletterEmail rejects blank and malformed emails', () => {
  assert.equal(validateNewsletterEmail('').valid, false);
  assert.equal(validateNewsletterEmail('not-an-email').valid, false);
  assert.equal(validateNewsletterEmail('client@aurelestates.com').valid, true);
});

test('validateEnquiryForm catches missing fields and passes valid submission', () => {
  const invalid = validateEnquiryForm({
    fullName: '',
    email: 'bad',
    phone: '12',
    message: 'Hi',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.message);

  const valid = validateEnquiryForm({
    fullName: 'Claire Moreau',
    email: 'claire.moreau@example.com',
    phone: '+44 20 7946 0192',
    message: 'I would like to arrange a private viewing next Thursday.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('validateContactForm allows optional phone when blank but validates format when provided', () => {
  const validWithoutPhone = validateContactForm({
    enquiryType: 'Buying a Property',
    fullName: 'Henrik Lindqvist',
    email: 'henrik@example.com',
    phone: '',
    message: 'Seeking a four-bedroom architectural residence in Lisbon or Comporta.',
  });
  assert.equal(validWithoutPhone.valid, true);

  const invalidPhone = validateContactForm({
    enquiryType: 'Buying a Property',
    fullName: 'Henrik Lindqvist',
    email: 'henrik@example.com',
    phone: 'abc',
    message: 'Seeking a four-bedroom architectural residence in Lisbon or Comporta.',
  });
  assert.equal(invalidPhone.valid, false);
  assert.ok(invalidPhone.errors.phone);
});
