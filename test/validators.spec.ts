import { isPublicKey } from '../src/validators';

it('accepts only Base58 public keys that decode to 32 bytes', () => {
    expect(isPublicKey('BDjPpGYcC8ANJSPX7xgprPpp9nioWK6Qpw9PjbekXxav')).toBe(true);
    expect(isPublicKey('1'.repeat(31))).toBe(false);
    expect(isPublicKey('1'.repeat(33))).toBe(false);
    expect(isPublicKey('0'.repeat(32))).toBe(false);
});
