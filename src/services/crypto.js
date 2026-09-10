// Сервис для шифрования текста с помощью AES-GCM.
// AES-GCM выбран, потому что он встроенно проверяет целостность данных
// (если кто-то подменит байты — расшифровка провалится).

// Формат ключа, который отдаём пользователю:
// base64url от 32 случайных байт (256 бит).
// Пользователь сохраняет его и использует для расшифровки.

const ALGORITHM = 'AES-GCM' // Алгоритм шифрования.
const KEY_LENGTH = 256      // Длина ключа в битах.
const IV_LENGTH = 12        // Длина IV (nonce) в байтах для GCM.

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
function base64UrlToBuffer(base64url) {
  const base64 = base64url
    .replace(/-/g, '+')
    .replace(/_/g, '/')
  const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4)
  const binary = atob(padded)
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
  // 1. Импортируем ключ из base64url в CryptoKey.
  const rawKey = base64UrlToBuffer(keyBase64Url)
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
  const rawKey = base64UrlToBuffer(keyBase64Url)
  const key = await crypto.subtle.importKey(
    'raw',
    rawKey,
    { name: ALGORITHM, length: KEY_LENGTH },
    false,
    ['decrypt']
  )

  // 2. Готовим IV и шифртекст.
  const iv = base64UrlToBuffer(ivBase64Url)
  const ciphertext = base64UrlToBuffer(ciphertextBase64Url)

  // 3. Расшифровываем.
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
export function unpackEncryptedMessage(jsonString) {
  const data = JSON.parse(jsonString)
  if (data.version !== 1 || data.algo !== 'AES-GCM-256') {
    throw new Error('Неподдерживаемый формат сообщения')
  }
  return {
    iv: data.iv,
    ciphertext: data.ciphertext
  }
}