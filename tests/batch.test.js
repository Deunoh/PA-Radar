import { describe, it, expect } from 'vitest';
import { toBatchItem } from '../src/shared/batch.js';

const result = (extra = {}) => ({
  participantShortId: '0225:123456782',
  companyName: 'ENTREPRISE EXEMPLE',
  frenchReform: { regulated: true, nonRegulated: false },
  pa: { name: 'PLATEFORME EXEMPLE', popId: 'POP000000', operator: 'PLATEFORME EXEMPLE' },
  technicalHost: 'Tickstar',
  ...extra,
});

describe('toBatchItem', () => {
  it('reprend les informations du résultat principal', () => {
    const item = toBatchItem('123456782', { siren: '123456782', siret: null, result: result() });
    expect(item).toMatchObject({
      status: 'found',
      pa: 'PLATEFORME EXEMPLE',
      popId: 'POP000000',
      frenchReform: true,
      emissionOnly: false,
    });
  });

  it("signale une adresse d'émission (uniquement France CDAR)", () => {
    const item = toBatchItem('0225:123456782_12345678200010', { siren: '123456782', result: result({ emissionOnly: true }) });
    expect(item.emissionOnly).toBe(true);
  });

  it('non trouvé : pas de mention émission', () => {
    const item = toBatchItem('123456782', { siren: '123456782', result: null });
    expect(item).toMatchObject({ status: 'not_found', emissionOnly: false });
  });
});
