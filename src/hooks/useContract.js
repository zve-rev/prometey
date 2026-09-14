// Хук для управления жизненным циклом транзакции saveText.
// Статусы:
//   idle        — ничего не происходит
//   pending     — ждём подписи в MetaMask
//   confirming  — транзакция ушла в сеть, ждём подтверждения
//   success     — транзакция подтверждена
//   error       — что-то пошло не так

import { useState, useCallback } from 'react'
import {
  saveTextToChain,
  getTextInfo,
  cidExists
} from '../services/contract'

const INITIAL_STATE = {
  status: 'idle',
  txHash: null,
  receipt: null,
  error: null
}

export function useSaveText() {
  const [state, setState] = useState(INITIAL_STATE)

  const reset = useCallback(() => {
    setState(INITIAL_STATE)
  }, [])

  const save = useCallback(async (cid) => {
    setState({ status: 'pending', txHash: null, receipt: null, error: null })

    try {
      // 1. Отправляем транзакцию. MetaMask покажет окно подтверждения.
      const tx = await saveTextToChain(cid)

      setState(prev => ({
        ...prev,
        status: 'confirming',
        txHash: tx.hash
      }))

      // 2. Ждём майнинга.
      const receipt = await tx.wait()

      setState({
        status: 'success',
        txHash: tx.hash,
        receipt,
        error: null
      })

      return { txHash: tx.hash, receipt }
    } catch (err) {
      // Отказ пользователя в MetaMask.
      const isRejected =
        err?.code === 'ACTION_REJECTED' ||
        err?.code === 4001 ||
        /user rejected/i.test(err?.message || '')

      // Revert контракта (например, "CID already exists").
      const revertReason =
        err?.reason ||
        err?.shortMessage ||
        err?.info?.error?.message ||
        err?.message

      const message = isRejected
        ? 'Транзакция отклонена пользователем'
        : revertReason || 'Не удалось записать CID в блокчейн'

      setState({
        status: 'error',
        txHash: null,
        receipt: null,
        error: message
      })

      const wrapped = new Error(message)
      wrapped.original = err
      throw wrapped
    }
  }, [])

  return {
    save,
    reset,
    status: state.status,
    txHash: state.txHash,
    receipt: state.receipt,
    error: state.error,
    isPending: state.status === 'pending' || state.status === 'confirming'
  }
}

/**
 * Хук для чтения метаданных по CID.
 * Не требует кошелька — работает через публичный RPC Sepolia.
 */
export function useReadText() {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)

  const fetchByCid = useCallback(async (cid) => {
    setLoading(true)
    setData(null)
    setError(null)
    try {
      const info = await getTextInfo(cid)
      setData(info)
      return info
    } catch (err) {
      const message = err?.reason || err?.message || 'Не удалось получить данные'
      setError(message)
      return null
    } finally {
      setLoading(false)
    }
  }, [])

  const check = useCallback(async (cid) => {
    try {
      return await cidExists(cid)
    } catch {
      return false
    }
  }, [])

  return { fetchByCid, check, loading, data, error }
}