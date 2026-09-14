// Сервис для работы с контрактом TextStorage в Sepolia.
// Чтение (view-функции) идёт через независимый RPC — не зависит от MetaMask.
// Запись (saveText) требует signer, то есть подключённого MetaMask.

import { ethers } from 'ethers'
import TextStorageABI from '../contracts/TextStorage.abi.json'
import { CONTRACT_ADDRESS } from '../contracts/address'

// Публичный RPC Sepolia для чтения.
// Не зависит от MetaMask и его кэша — это устраняет ошибку "could not coalesce".
const READ_RPC_URL = 'https://rpc.sepolia.org'

// Провайдер только для чтения.
function getReadProvider() {
  return new ethers.JsonRpcProvider(READ_RPC_URL)
}

// Контракт только для чтения (view-функции). Работает без кошелька.
export function getReadOnlyContract() {
  const provider = getReadProvider()
  return new ethers.Contract(CONTRACT_ADDRESS, TextStorageABI, provider)
}

// Контракт с signer — для отправки транзакций. Требует MetaMask.
export async function getSignedContract() {
  if (typeof window === 'undefined' || !window.ethereum) {
    throw new Error('MetaMask не установлен')
  }
  const provider = new ethers.BrowserProvider(window.ethereum)
  const signer = await provider.getSigner()
  return new ethers.Contract(CONTRACT_ADDRESS, TextStorageABI, signer)
}

/**
 * Записать CID в блокчейн. Требует MetaMask.
 * Возвращает объект транзакции ethers — у него есть .hash и .wait().
 */
export async function saveTextToChain(cid) {
  if (typeof cid !== 'string' || cid.length === 0) {
    throw new Error('CID не может быть пустым')
  }
  const contract = await getSignedContract()

  // Явный gasLimit обходит eth_estimateGas.
  // Оценка газа в MetaMask может зависнуть так же, как eth_getCode.
  // 300 000 газа — с большим запасом для записи строки CID.
  const tx = await contract.saveText(cid, { gasLimit: 300000n })
  return tx
}

/** Проверить, записан ли CID в контракте. Не требует кошелька. */
export async function cidExists(cid) {
  const contract = getReadOnlyContract()
  return await contract.cidExists(cid)
}

/** Получить метаданные записи по CID. Не требует кошелька. */
export async function getTextInfo(cid) {
  const contract = getReadOnlyContract()
  const record = await contract.getTextInfo(cid)
  return {
    cid: record.cid,
    author: record.author,
    timestamp: Number(record.timestamp),
    exists: record.exists
  }
}

/** Получить все CID пользователя (для небольших списков). */
export async function getUserTexts(address) {
  const contract = getReadOnlyContract()
  return await contract.getUserTexts(address)
}

/** Получить страницу CID пользователя (для больших списков). */
export async function getUserTextsPaginated(address, offset, limit) {
  const contract = getReadOnlyContract()
  return await contract.getUserTextsPaginated(address, offset, limit)
}

/** Количество записей у пользователя. */
export async function getUserTextCount(address) {
  const contract = getReadOnlyContract()
  return Number(await contract.getUserTextCount(address))
}

/** Ссылка на транзакцию в Etherscan (Sepolia). */
export function getTxUrl(txHash) {
  return `https://sepolia.etherscan.io/tx/${txHash}`
}

/** Ссылка на адрес контракта в Etherscan (Sepolia). */
export function getContractUrl() {
  return `https://sepolia.etherscan.io/address/${CONTRACT_ADDRESS}`
}