import TokenComponent from "./tokenComponent";
import TransactionComponent from "./transactionComponent";
import WalletComponent from "./walletComponent";
import ERC20Component from "./erc20Component";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="flex flex-col items-center justify-center py-8">
        <h1 className="text-4xl font-bold mb-2 text-indigo-900">Multichain dApp</h1>
        <p className="text-gray-600 mb-8">Взаимодействие с блокчейном Ethereum Sepolia</p>
        
        <WalletComponent />
        <TransactionComponent />
        <TokenComponent />
        <ERC20Component />
      </div>
    </main>
  );
}