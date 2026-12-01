import { ChainType } from '@ant-design/web3-common';
import { describe, expect, it } from 'vitest';

import { metadata_QieWallet } from '../qie-wallet';

describe('metadata_QieWallet', () => {
  it('describes the QIE Wallet browser extension', () => {
    expect(metadata_QieWallet.name).toBe('QIE Wallet');
    expect(metadata_QieWallet.remark).toBe('Non-custodial Web3 wallet for QIE and EVM networks');
    expect(metadata_QieWallet.app).toEqual({
      link: 'https://www.qiewallet.me/',
    });
    expect(metadata_QieWallet.deeplink).toBeUndefined();
    expect(metadata_QieWallet.supportChainTypes).toEqual([ChainType.EVM]);
    expect(metadata_QieWallet.icon).toBeTruthy();
    expect(metadata_QieWallet.extensions).toEqual([
      expect.objectContaining({
        key: 'Chrome',
        browserName: 'Chrome',
        link: 'https://chromewebstore.google.com/detail/qie-wallet-and-web3-domai/oljchdcgmibnjbbopolafbjncfhdacjb',
        description: 'Non-custodial Web3 wallet for QIE and EVM networks',
      }),
    ]);
  });
});
