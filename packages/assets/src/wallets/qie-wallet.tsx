import { ChainType, type WalletMetadata } from '@ant-design/web3-common';
import { ChromeCircleColorful, QieWalletColorful } from '@ant-design/web3-icons';

export const metadata_QieWallet: WalletMetadata = {
  icon: <QieWalletColorful />,
  name: 'QIE Wallet',
  remark: 'Non-custodial Web3 wallet for QIE and EVM networks',
  app: {
    link: 'https://www.qiewallet.me/',
  },
  extensions: [
    {
      key: 'Chrome',
      browserIcon: <ChromeCircleColorful />,
      browserName: 'Chrome',
      link: 'https://chromewebstore.google.com/detail/qie-wallet-and-web3-domai/oljchdcgmibnjbbopolafbjncfhdacjb',
      description: 'Non-custodial Web3 wallet for QIE and EVM networks',
    },
  ],
  supportChainTypes: [ChainType.EVM],
};
