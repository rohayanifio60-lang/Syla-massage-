import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  JAKARTA_REGIONS,
  MASSAGE_SERVICES,
  REGIONAL_ARTICLES,
  WHATSAPP_DISPLAY,
  WHATSAPP_E164,
} from '../data/spaData';
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  containsPricePattern,
  filterArticlesByRegion,
  getArticleByRegion,
  getServiceById,
  normalizeIndonesianPhone,
} from './whatsapp';

test('normalizes local Indonesian WhatsApp number 081401610376 to 6281401610376', () => {
  assert.equal(normalizeIndonesianPhone(WHATSAPP_DISPLAY), WHATSAPP_E164);
  assert.equal(normalizeIndonesianPhone('0814-0161-0376'), '6281401610376');
  assert.equal(normalizeIndonesianPhone('+62 814 0161 0376'), '6281401610376');
});

test('builds encoded official WhatsApp URL with booking details', () => {
  const url = buildWhatsAppUrl({
    serviceName: 'Body Massage Scrub',
    region: 'Jakarta Selatan',
    venue: 'Apartemen',
    arrival: 'Malam Ini',
    customerName: 'Rina',
    locationNote: 'Kemang',
  });

  assert.ok(url.startsWith('https://wa.me/6281401610376?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.match(decoded, /Body Massage Scrub/);
  assert.match(decoded, /Jakarta Selatan/);
  assert.match(decoded, /Apartemen/);
  assert.match(decoded, /Malam Ini/);
  assert.match(decoded, /Rina/);
  assert.match(decoded, /Kemang/);
});

test('default WhatsApp message stays clean when no draft fields are provided', () => {
  const msg = buildWhatsAppMessage();
  assert.match(msg, /Syla Massage Home Spa/);
  assert.match(msg, /ketersediaan terapis/);
  assert.equal(msg.includes('undefined'), false);
});

test('filters articles across all 5 Jakarta regions', () => {
  assert.equal(filterArticlesByRegion(REGIONAL_ARTICLES, 'Semua').length, 5);

  for (const region of JAKARTA_REGIONS) {
    const filtered = filterArticlesByRegion(REGIONAL_ARTICLES, region);
    assert.equal(filtered.length, 1);
    assert.equal(filtered[0].region, region);
    assert.equal(getArticleByRegion(REGIONAL_ARTICLES, region)?.region, region);
  }
});

test('looks up all 4 required massage services cleanly', () => {
  const expectedIds = [
    'body-massage',
    'body-massage-scrub',
    'massage-vitality',
    'massage-body-to-body',
  ];
  assert.equal(MASSAGE_SERVICES.length, 4);
  for (const id of expectedIds) {
    const svc = getServiceById(MASSAGE_SERVICES, id);
    assert.ok(svc, `Service ${id} must exist`);
    assert.ok(svc.imageUrl.startsWith('./src/assets/images/'));
    assert.ok(
      fs.existsSync(path.resolve(svc.imageUrl)),
      `Image asset must exist: ${svc.imageUrl}`
    );
  }
});

test('contains zero pricing terms across all services and regional articles', () => {
  for (const service of MASSAGE_SERVICES) {
    const bundle = [
      service.name,
      service.summary,
      service.description,
      ...service.benefits,
      ...service.sessionFlow,
      service.bestFor,
    ].join(' ');
    assert.equal(
      containsPricePattern(bundle),
      false,
      `Service "${service.name}" must not contain pricing text`
    );
  }

  for (const article of REGIONAL_ARTICLES) {
    const bundle = [
      article.title,
      article.excerpt,
      ...article.paragraphs,
      article.localTip,
    ].join(' ');
    assert.equal(
      containsPricePattern(bundle),
      false,
      `Article "${article.region}" must not contain pricing text`
    );
  }
});
