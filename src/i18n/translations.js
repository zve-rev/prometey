// Словарь переводов. Кнопка переключения языка показывает ТЕКУЩИЙ язык,
// тултип — язык, на который произойдёт переключение.

export const translations = {
  ru: {
    nav: {
      langSwitchLabel: 'RU',
      githubLabel: 'GitHub',
      xLabel: 'X'
    },
    home: {
      title: 'Prometey',
      subtitle: 'На страже вашей безопасности.',
      send: 'Отправить',
      decrypt: 'Расшифровать'
    },
    send: {
      modeGuest: 'Гостевой режим',
      modeWeb3Prefix: 'Продолжить с',
      encryptOn: 'Зашифровать сообщение',
      encryptOff: 'Без шифрования',

      info: {
        web3EncryptedPrefix: 'Сообщение будет зашифровано, загружено в IPFS и его CID записан в блокчейн Sepolia. По завершении вы получите CID, ключ шифрования и хеш транзакции. Любой, кому вы передадите CID, сможет найти это сообщение и сохранить копию, но расшифровать сможет лишь владелец ключа. ',
        web3PlainPrefix: 'Сообщение будет загружено в IPFS и его CID записан в блокчейн Sepolia. По завершении вы получите CID и хеш транзакции. Любой, кому вы передадите CID, сможет найти это сообщение и сохранить копию. ',
        guestEncryptedPrefix: 'Сообщение будет зашифровано и загружено в IPFS. По завершении вы получите CID и ключ шифрования. Любой, кому вы передадите CID, сможет найти это сообщение и сохранить копию, но расшифровать сможет лишь владелец ключа. Записи в блокчейн в гостевом режиме не происходит. ',
        guestPlain: 'Сообщение будет загружено в IPFS в открытом виде. По завершении вы получите CID. Любой, кому вы передадите CID, сможет найти это сообщение и сохранить копию. Записи в блокчейн в гостевом режиме не происходит.',
        aboutEncryption: 'Подробнее о шифровании',
        howToMetaMask: 'Как подключить MetaMask',
        and: ' и '
      },

      wallet: {
        connecting: 'Подключение...',
        connected: 'MetaMask подключен',
        connect: 'Подключить MetaMask'
      },

      placeholder: {
        web3: 'Введите сообщение для публикации в блокчейн...',
        guest: 'Введите ваше послание...'
      },

      submit: {
        confirmInMetaMask: 'Подтвердите в MetaMask...',
        awaitingBlock: 'Ожидание блока...',
        sending: 'Отправка...',
        send: 'Отправить'
      },

      tx: {
        pending: 'Ожидание подтверждения в MetaMask...',
        confirmingPrefix: 'Транзакция отправлена. Ожидание подтверждения в сети...',
        hashLink: 'Хеш',
        success: 'Транзакция подтверждена в Sepolia.',
        errorFallback: 'Не удалось записать CID в блокчейн',
        rejected: 'Транзакция отклонена пользователем'
      },

      result: {
        title: {
          web3Encrypted: 'Зашифровано, загружено и записано в блокчейн',
          web3Plain: 'Загружено и записано в блокчейн',
          guestEncrypted: 'Успешно зашифровано и сохранено',
          guestPlain: 'Успешно сохранено'
        },
        cid: 'CID:',
        key: 'Ключ:',
        tx: 'Tx:',
        link: 'Ссылка:',
        openEncrypted: 'Открыть локально (зашифрованный JSON)',
        openPlain: 'Открыть локально (открытый текст)',
        copied: 'Скопировано!',
        warningSaveKey: 'Сохраните ключ отдельно от CID. Без него расшифровать сообщение невозможно.',
        warningPlain: 'Сообщение сохранено без шифрования. Любой, у кого есть CID, сможет его прочитать.'
      },

      alerts: {
        connectFirst: 'Сначала подключите MetaMask',
        switchToSepolia: 'Переключитесь на сеть Sepolia в MetaMask',
        sendErrorPrefix: 'Ошибка при отправке: ',
        copyFailed: 'Не удалось скопировать:'
      }
    }
  },

  en: {
    nav: {
      langSwitchLabel: 'EN',
      githubLabel: 'GitHub',
      xLabel: 'X'
    },
    home: {
      title: 'Prometey',
      subtitle: 'Guarding your security.',
      send: 'Send',
      decrypt: 'Decrypt'
    },
    send: {
      modeGuest: 'Guest mode',
      modeWeb3Prefix: 'Continue with',
      encryptOn: 'Encrypt message',
      encryptOff: 'No encryption',

      info: {
        web3EncryptedPrefix: 'The message will be encrypted, uploaded to IPFS, and its CID will be recorded on the Sepolia blockchain. When done, you will receive a CID, an encryption key, and a transaction hash. Anyone you share the CID with can find the message and save a copy, but only the key holder can decrypt it. ',
        web3PlainPrefix: 'The message will be uploaded to IPFS, and its CID will be recorded on the Sepolia blockchain. When done, you will receive a CID and a transaction hash. Anyone you share the CID with can find the message and save a copy. ',
        guestEncryptedPrefix: 'The message will be encrypted and uploaded to IPFS. When done, you will receive a CID and an encryption key. Anyone you share the CID with can find the message and save a copy, but only the key holder can decrypt it. No blockchain record is made in guest mode. ',
        guestPlain: 'The message will be uploaded to IPFS in plain form. When done, you will receive a CID. Anyone you share the CID with can find the message and save a copy. No blockchain record is made in guest mode.',
        aboutEncryption: 'About encryption',
        howToMetaMask: 'How to connect MetaMask',
        and: ' and '
      },

      wallet: {
        connecting: 'Connecting...',
        connected: 'MetaMask connected',
        connect: 'Connect MetaMask'
      },

      placeholder: {
        web3: 'Enter a message to publish on the blockchain...',
        guest: 'Enter your message...'
      },

      submit: {
        confirmInMetaMask: 'Confirm in MetaMask...',
        awaitingBlock: 'Awaiting block...',
        sending: 'Sending...',
        send: 'Send'
      },

      tx: {
        pending: 'Awaiting confirmation in MetaMask...',
        confirmingPrefix: 'Transaction sent. Awaiting network confirmation...',
        hashLink: 'Hash',
        success: 'Transaction confirmed on Sepolia.',
        errorFallback: 'Failed to record CID on the blockchain',
        rejected: 'Transaction rejected by user'
      },

      result: {
        title: {
          web3Encrypted: 'Encrypted, uploaded, and recorded on-chain',
          web3Plain: 'Uploaded and recorded on-chain',
          guestEncrypted: 'Successfully encrypted and saved',
          guestPlain: 'Successfully saved'
        },
        cid: 'CID:',
        key: 'Key:',
        tx: 'Tx:',
        link: 'Link:',
        openEncrypted: 'Open locally (encrypted JSON)',
        openPlain: 'Open locally (plain text)',
        copied: 'Copied!',
        warningSaveKey: 'Store the key separately from the CID. Without it, decryption is impossible.',
        warningPlain: 'The message was saved without encryption. Anyone with the CID can read it.'
      },

      alerts: {
        connectFirst: 'Please connect MetaMask first',
        switchToSepolia: 'Switch to the Sepolia network in MetaMask',
        sendErrorPrefix: 'Send error: ',
        copyFailed: 'Failed to copy:'
      }
    }
  }
}