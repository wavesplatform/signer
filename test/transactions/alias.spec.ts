import { ACCOUNTS, MOCK_URL } from '../test-env';
import Signer from '../../src/Signer';
import { TestProvider } from '../TestProvider';

let waves: Signer;
let provider: TestProvider;

beforeEach(() => {
    waves = new Signer({ NODE_URL: MOCK_URL });
    provider = new TestProvider(ACCOUNTS.SIMPLE.seed);
    waves.setProvider(provider);
});

it('Alias', () =>
    waves
        .alias({
            alias: `test@${Date.now()}`,
        })
        .broadcast()
        .then(([tx]: any[]) => {
            expect(tx.fee).toBe(0.001 * Math.pow(10, 8));
        }));
