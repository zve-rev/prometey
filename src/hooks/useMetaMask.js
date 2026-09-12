import { useState, useEffect, useCallback } from 'react'
import metaMaskService from '../services/metamask'

export function useMetaMask() {
  const [account, setAccount] = useState(null)
  const [chainId, setChainId] = useState(null)
  const [isConnected, setIsConnected] = useState(false)
  const [isConnecting, setIsConnecting] = useState(false)
  const [error, setError] = useState(null)

  // При монтировании проверяем, не подключён ли аккаунт уже.
  useEffect(() => {
    checkConnection()

    metaMaskService.onAccountChange((accounts) => {
      if (accounts.length > 0) {
        setAccount(accounts[0])
        setIsConnected(true)
        // Перечитываем chainId после смены аккаунта.
        if (metaMaskService.chainId) {
          setChainId(metaMaskService.chainId)
        }
      } else {
        setAccount(null)
        setIsConnected(false)
        setChainId(null)
      }
    })

    metaMaskService.onChainChange((newChainId) => {
      // MetaMask возвращает chainId в hex ('0xaa36a7').
      // Приводим к десятичной строке для удобства.
      const decimalChainId = parseInt(newChainId, 16).toString()
      setChainId(decimalChainId)
    })

    return () => {
      metaMaskService.removeListeners()
    }
  }, [])

  const checkConnection = async () => {
    const result = await metaMaskService.checkConnection()
    if (result) {
      setAccount(result.account)
      setChainId(result.chainId)
      setIsConnected(true)
    }
  }

  const connect = useCallback(async () => {
    setIsConnecting(true)
    setError(null)

    try {
      const result = await metaMaskService.connect()
      setAccount(result.account)
      setChainId(result.chainId)
      setIsConnected(true)
    } catch (err) {
      // Пользователь может отклонить подключение — это не ошибка,
      // а нормальное поведение. Обрабатываем отдельно.
      if (err.code === 4001) {
        setError('Подключение отклонено пользователем')
      } else {
        setError(err.message || 'Не удалось подключиться')
      }
    } finally {
      setIsConnecting(false)
    }
  }, [])

  const disconnect = useCallback(() => {
    metaMaskService.disconnect()
    setAccount(null)
    setChainId(null)
    setIsConnected(false)
    setError(null)
  }, [])

  // Проверка, что сеть — Sepolia.
  const isSepolia = chainId === '11155111'

  return {
    account,
    chainId,
    isConnected,
    isConnecting,
    error,
    isSepolia,
    connect,
    disconnect,
    isMetaMaskInstalled: metaMaskService.isMetaMaskInstalled()
  }
}