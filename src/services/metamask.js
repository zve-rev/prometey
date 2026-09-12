import { ethers } from 'ethers'

class MetaMaskService {
  constructor() {
    this.provider = null
    this.signer = null
    this.account = null
    this.chainId = null
  }

  // Проверяем, установлен ли MetaMask в браузере.
  isMetaMaskInstalled() {
    return typeof window.ethereum !== 'undefined'
  }

  // Подключение кошелька. Запрашивает доступ к аккаунту
  // и сохраняет провайдер, signer и адрес.
  async connect() {
    if (!this.isMetaMaskInstalled()) {
      throw new Error('MetaMask не установлен')
    }

    try {
      // ethers v6: BrowserProvider вместо Web3Provider.
      this.provider = new ethers.BrowserProvider(window.ethereum)

      // Запрашиваем доступ к аккаунтам.
      await this.provider.send('eth_requestAccounts', [])

      this.signer = await this.provider.getSigner()
      this.account = await this.signer.getAddress()

      const network = await this.provider.getNetwork()
      this.chainId = network.chainId.toString()

      return {
        account: this.account,
        chainId: this.chainId
      }
    } catch (error) {
      console.error('MetaMask connect error:', error)
      throw error
    }
  }

  // Отключение. MetaMask не даёт программно «отключиться» —
  // мы просто сбрасываем локальное состояние сервиса.
  disconnect() {
    this.provider = null
    this.signer = null
    this.account = null
    this.chainId = null
  }

  // Проверка уже подключённого аккаунта (без запроса).
  // Полезно при загрузке страницы: если пользователь уже подключался,
  // MetaMask вернёт аккаунт молча.
  async checkConnection() {
    if (!this.isMetaMaskInstalled()) {
      return null
    }

    try {
      const accounts = await window.ethereum.request({
        method: 'eth_accounts'
      })

      if (accounts.length === 0) {
        return null
      }

      this.provider = new ethers.BrowserProvider(window.ethereum)
      this.signer = await this.provider.getSigner()
      this.account = accounts[0]

      const network = await this.provider.getNetwork()
      this.chainId = network.chainId.toString()

      return {
        account: this.account,
        chainId: this.chainId
      }
    } catch (error) {
      console.error('MetaMask check error:', error)
      return null
    }
  }

  // Подписка на смену аккаунта.
  onAccountChange(callback) {
    if (!this.isMetaMaskInstalled()) return

    window.ethereum.on('accountsChanged', (accounts) => {
      if (accounts.length === 0) {
        this.disconnect()
      } else {
        this.account = accounts[0]
      }
      callback(accounts)
    })
  }

  // Подписка на смену сети.
  onChainChange(callback) {
    if (!this.isMetaMaskInstalled()) return

    window.ethereum.on('chainChanged', (chainId) => {
      this.chainId = chainId
      callback(chainId)
    })
  }

  // Отписка от событий (при размонтировании компонента).
  removeListeners() {
    if (!this.isMetaMaskInstalled()) return

    window.ethereum.removeAllListeners('accountsChanged')
    window.ethereum.removeAllListeners('chainChanged')
  }

  // Проверка, что пользователь в сети Sepolia.
  // Sepolia chainId = 11155111, в hex = '0xaa36a7'.
  isSepolia() {
    return this.chainId === '11155111'
  }
}

export default new MetaMaskService()