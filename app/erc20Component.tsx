"use client";
import { getContract, Address, formatUnits } from "viem";
import { erc20Abi } from "./erc20Abi";
import { ConnectWalletClient, ConnectPublicClient } from "./client";
import { useState } from "react";

export default function ERC20Component() {
  const [contractAddress, setContractAddress] = useState("0x7b79995e5f793A07Bc00c21412e50Ecae098E7f9");
  const [userAddress, setUserAddress] = useState("");
  const [tokenInfo, setTokenInfo] = useState({
    name: "",
    symbol: "",
    decimals: 0,
    totalSupply: "",
    balance: ""
  });

  const setValue = (setter: any) => (evt: any) => setter(evt.target.value);

  async function getTokenInfo() {
    try {
      const publicClient = ConnectPublicClient();
      const walletClient = ConnectWalletClient();
      
      // Получаем адрес пользователя
      const [currentAddress] = await walletClient.getAddresses();
      
      const checkedAddress = contractAddress as Address;
      const contract = getContract({
        address: checkedAddress,
        abi: erc20Abi,
        client: publicClient,
      });

      console.log("Connected to ERC20 Contract: ", contract);

      // Читаем информацию о токене
      const name = await contract.read.name();
      const symbol = await contract.read.symbol();
      const decimals = await contract.read.decimals();
      const totalSupply = await contract.read.totalSupply();
      
      // Получаем баланс пользователя
      const addressToCheck = userAddress || currentAddress;
      const balance = await contract.read.balanceOf([addressToCheck as Address]);

      // Форматируем totalSupply и balance с учетом decimals
      const formattedTotalSupply = formatUnits(totalSupply, decimals);
      const formattedBalance = formatUnits(balance, decimals);

      setTokenInfo({
        name: name as string,
        symbol: symbol as string,
        decimals: Number(decimals),
        totalSupply: formattedTotalSupply,
        balance: formattedBalance
      });

      console.log(`Name: ${name}`);
      console.log(`Symbol: ${symbol}`);
      console.log(`Decimals: ${decimals}`);
      console.log(`Total Supply: ${formattedTotalSupply}`);
      console.log(`Balance: ${formattedBalance}`);

      alert(
        `Token Info:\n\n` +
        `Name: ${name}\n` +
        `Symbol: ${symbol}\n` +
        `Decimals: ${decimals}\n` +
        `Total Supply: ${formattedTotalSupply}\n` +
        `Balance of ${addressToCheck}: ${formattedBalance} ${symbol}`
      );
    } catch (error) {
      console.error("Error:", error);
      alert(`Error: ${error}`);
    }
  }

  return (
    <div className="card">
      <h2 className="text-2xl font-bold mb-4">ERC20 Token Info</h2>
      
      <label>
        Token Contract Address:
        <input
          placeholder="0x7b79995e5f793A07Bc00c21412e50Ecae098E7f9"
          value={contractAddress}
          onChange={setValue(setContractAddress)}
        />
      </label>
      <br />
      
      <label>
        User Address (optional):
        <input
          placeholder="Leave empty to use connected wallet"
          value={userAddress}
          onChange={setValue(setUserAddress)}
        />
      </label>

      <button
        className="px-8 py-2 rounded-md flex flex-row items-center justify-center bg-green-500 text-white hover:bg-green-600"
        onClick={getTokenInfo}
      >
        <h1 className="text-center">Get Token Info</h1>
      </button>

      {tokenInfo.name && (
        <div className="mt-6 p-4 bg-gray-100 rounded-lg">
          <h3 className="font-bold text-lg mb-2">Token Information:</h3>
          <p><strong>Name:</strong> {tokenInfo.name}</p>
          <p><strong>Symbol:</strong> {tokenInfo.symbol}</p>
          <p><strong>Decimals:</strong> {tokenInfo.decimals}</p>
          <p><strong>Total Supply:</strong> {tokenInfo.totalSupply}</p>
          <p><strong>Your Balance:</strong> {tokenInfo.balance} {tokenInfo.symbol}</p>
        </div>
      )}
    </div>
  );
}