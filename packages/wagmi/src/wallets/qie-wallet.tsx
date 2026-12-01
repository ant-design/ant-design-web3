import { metadata_QieWallet } from '@ant-design/web3-assets';
import { injected } from 'wagmi/connectors';

import type { EthereumWallet } from '../interface';
import { UniversalWallet } from './universal-wallet';

const QIE_WALLET_RDNS = 'me.qiewallet';

export const QieWallet: EthereumWallet = (metadata) => {
  return new UniversalWallet(
    {
      ...metadata_QieWallet,
      ...metadata,
    },
    () => {
      const connector = injected({
        target: {
          id: QIE_WALLET_RDNS,
          name: 'QIE Wallet',
          provider(window) {
            const qie = (window as { qie?: { isQIE?: boolean } } | undefined)?.qie;
            if (!qie?.isQIE) return undefined;
            return qie as NonNullable<NonNullable<typeof window>['ethereum']>;
          },
        },
      });

      // Claim the EIP-6963 rdns so wagmi does not also add the discovered provider.
      return (config) => Object.assign(connector(config), { rdns: QIE_WALLET_RDNS });
    },
  );
};
