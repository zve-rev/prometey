// Сервис для шифрования текста с помощью AES-GCM.
// AES-GCM выбран, потому что он встроенно проверяет целостность данных
// (если кто-то подменит байты — расшифровка провалится).

// Формат ключа, который отдаём пользователю:
// base64url от 32 случайных байт (256 бит).
// Пользователь сохраняет его и использует для расшифровки.

const ALGORITHM = 'AES-GCM' // Алгоритм шифрования.
const KEY_LENGTH = 256      // Длина ключа в битах.
const KEY_BYTE_LENGTH = KEY_LENGTH / 8 // 32 байта — ожидаемая длина сырого ключа.
const IV_LENGTH = 12        // Длина IV (nonce) в байтах для GCM.

// БЕЗОПАСНОСТЬ: строгая проверка алфавита base64url,
// чтобы не подсовывать в atob() произвольный мусор от пользователя
// и получать понятную ошибку вместо непредсказуемого поведения.
const BASE64URL_PATTERN = /^[A-Za-z0-9_-]+$/

// Утилита: ArrayBuffer → base64url (без символов, ломающих URL).
function bufferToBase64Url(buffer) {
  const bytes = new Uint8Array(buffer)
  let binary = ''
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i])
  }
  return btoa(binary)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '')
}

// Утилита: base64url → Uint8Array.
// БЕЗОПАСНОСТЬ: валидируем формат перед декодированием и даём понятную ошибку,
// а не позволяем atob()/дальнейшему коду падать на произвольном вводе пользователя.
function base64UrlToBuffer(base64url, fieldName = 'значение') {
  if (typeof base64url !== 'string' || base64url.length === 0) {
    throw new Error(`Некорректный формат: ${fieldName} отсутствует или пусто`)
  }
  if (!BASE64URL_PATTERN.test(base64url)) {
    throw new Error(`Некорректный формат: ${fieldName} содержит недопустимые символы`)
  }

  const base64 = base64url
    .replace(/-/g, '+')
    .replace(/_/g, '/')
  const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4)

  let binary
  try {
    binary = atob(padded)
  } catch {
    throw new Error(`Некорректный формат: не удалось декодировать ${fieldName}`)
  }

  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i)
  }
  return bytes
}

// Генерирует случайный AES-256 ключ и возвращает его в base64url.
export async function generateKey() {
  const key = await crypto.subtle.generateKey(
    { name: ALGORITHM, length: KEY_LENGTH },
    true,               // extractable — чтобы можно было экспортировать.
    ['encrypt', 'decrypt']
  )

  const raw = await crypto.subtle.exportKey('raw', key)
  return bufferToBase64Url(raw)
}

// Шифрует текст с помощью AES-GCM.
// Возвращает объект с зашифрованными данными и IV.
export async function encryptText(text, keyBase64Url) {
  if (typeof text !== 'string' || text.length === 0) {
    throw new Error('Сообщение не может быть пустым')
  }

  // 1. Импортируем ключ из base64url в CryptoKey.
  const rawKey = base64UrlToBuffer(keyBase64Url, 'ключ')

  // БЕЗОПАСНОСТЬ: ключ должен быть ровно 256 бит (32 байта).
  // Иначе это либо повреждённый, либо подсунутый вручную "неправильный" ключ.
  if (rawKey.byteLength !== KEY_BYTE_LENGTH) {
    throw new Error('Некорректная длина ключа')
  }

  const key = await crypto.subtle.importKey(
    'raw',
    rawKey,
    { name: ALGORITHM, length: KEY_LENGTH },
    false,
    ['encrypt']
  )

  // 2. Генерируем случайный IV (одноразовый номер).
  //    Для GCM — 12 байт, это стандарт.
  const iv = crypto.getRandomValues(new Uint8Array(IV_LENGTH))

  // 3. Кодируем текст в UTF-8 и шифруем.
  const encoded = new TextEncoder().encode(text)
  const ciphertext = await crypto.subtle.encrypt(
    { name: ALGORITHM, iv },
    key,
    encoded
  )

  // 4. Возвращаем IV и шифртекст в base64url.
  return {
    iv: bufferToBase64Url(iv),
    ciphertext: bufferToBase64Url(ciphertext)
  }
}

// Расшифровывает данные обратно в текст.
// Пригодится на странице восстановления сообщения.
export async function decryptText(ciphertextBase64Url, ivBase64Url, keyBase64Url) {
  // 1. Импортируем ключ.
  const rawKey = base64UrlToBuffer(keyBase64Url, 'ключ')

  if (rawKey.byteLength !== KEY_BYTE_LENGTH) {
    throw new Error('Некорректная длина ключа')
  }

  const key = await crypto.subtle.importKey(
    'raw',
    rawKey,
    { name: ALGORITHM, length: KEY_LENGTH },
    false,
    ['decrypt']
  )

  // 2. Готовим IV и шифртекст.
  const iv = base64UrlToBuffer(ivBase64Url, 'IV')

  // БЕЗОПАСНОСТЬ: некорректная длина IV — явный признак повреждённых
  // или подделанных данных, лучше остановиться сразу с понятной ошибкой.
  if (iv.byteLength !== IV_LENGTH) {
    throw new Error('Некорректная длина IV — данные повреждены')
  }

  const ciphertext = base64UrlToBuffer(ciphertextBase64Url, 'шифртекст')

  // 3. Расшифровываем.
  // Если ключ неверный или данные подделаны — AES-GCM бросит OperationError
  // (это штатное поведение встроенной проверки целостности).
  const decrypted = await crypto.subtle.decrypt(
    { name: ALGORITHM, iv },
    key,
    ciphertext
  )

  // 4. Декодируем UTF-8 и возвращаем строку.
  return new TextDecoder().decode(decrypted)
}

// Упаковывает зашифрованное сообщение в единый объект для IPFS.
// Этот объект будет сериализован в JSON и загружен в IPFS.
export function packEncryptedMessage({ iv, ciphertext }) {
  return JSON.stringify({
    version: 1,
    algo: 'AES-GCM-256',
    iv,
    ciphertext
  })
}

// Обратная операция — распаковка JSON из IPFS.
// БЕЗОПАСНОСТЬ: строго проверяем структуру и типы полей, не доверяя
// произвольному JSON, полученному из внешнего источника (IPFS).
export function unpackEncryptedMessage(jsonString) {
  let data
  try {
    data = JSON.parse(jsonString)
  } catch {
    throw new Error('По этому CID хранятся не зашифрованные данные')
  }

  if (
    !data ||
    typeof data !== 'object' ||
    data.version !== 1 ||
    data.algo !== 'AES-GCM-256'
  ) {
    throw new Error('Неподдерживаемый формат сообщения')
  }

  if (typeof data.iv !== 'string' || typeof data.ciphertext !== 'string') {
    throw new Error('Неподдерживаемый формат сообщения')
  }

  return {
    iv: data.iv,
    ciphertext: data.ciphertext
  }
}