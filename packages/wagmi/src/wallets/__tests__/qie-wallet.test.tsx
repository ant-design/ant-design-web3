import { QieWallet } from '@ant-design/web3-wagmi';
import { describe, expect, it } from 'vitest';
import { createConfig, http } from 'wagmi';
import { mainnet } from 'wagmi/chains';
import { injected, walletConnect } from 'wagmi/connectors';

describe('QieWallet', () => {
  const config = createConfig({
    chains: [mainnet],
    transports: {
      [mainnet.id]: http(),
    },
    connectors: [
      walletConnect({
        showQrModal: false,
        projectId: 'YOUR_WALLET_CONNECT_PROJECT_ID',
      }),
      injected({
        target() {
          return {
            id: 'me.qiewallet',
            name: 'QIE Wallet',
            // @ts-ignore
            provider: window.qie,
          };
        },
      }),
    ],
  });

  const wallet = QieWallet().create(config.connectors);

  it('name', async () => {
    expect(wallet.name).toBe('QIE Wallet');
  });

  it('always return true for hasWalletReady', async () => {
    const install = await wallet.hasWalletReady?.();
    expect(install).toBe(true);
  });

  it('should create a wallet with the correct properties', () => {
    for (const key in wallet) {
      expect(wallet).toHaveProperty(key);
    }
  });

  it('custom metadata', () => {
    const customWallet = QieWallet({
      group: 'TestGroup',
    }).create(config.connectors);
    expect(customWallet.group).toBe('TestGroup');
  });

  it('createWagmiConnector', () => {
    const connectorFn = QieWallet().createWagmiConnector?.();
    expect(typeof connectorFn).toBe('function');
  });

  it('uses a custom name for the injected connector', async () => {
    const provider = { isQIE: true };
    (window as unknown as { qie?: unknown }).qie = provider;

    const walletFactory = QieWallet({ name: 'My QIE' });
    const createConnector = walletFactory.createWagmiConnector?.();
    const configWithCustomName = createConfig({
      chains: [mainnet],
      transports: {
        [mainnet.id]: http(),
      },
      connectors: [createConnector!],
    });
    const customWallet = walletFactory.create(configWithCustomName.connectors);

    expect(customWallet.name).toBe('My QIE');
    expect(configWithCustomName.connectors[0]?.name).toBe('My QIE');
    expect(await customWallet.hasExtensionInstalled?.()).toBe(true);
  });

  it('targets window.qie when isQIE is set', async () => {
    const provider = { isQIE: true };
    (window as unknown as { qie?: unknown }).qie = provider;
    const connector = QieWallet().createWagmiConnector?.()?.({} as never);
    expect(connector?.id).toBe('me.qiewallet');
    expect(connector?.name).toBe('QIE Wallet');
    expect((connector as { rdns?: string } | undefined)?.rdns).toBe('me.qiewallet');
    expect(await connector?.getProvider()).toBe(provider);

    (window as unknown as { qie?: unknown }).qie = { isQIE: false };
    expect(await connector?.getProvider()).toBeUndefined();
  });
});
