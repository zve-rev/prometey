// Сервис для работы с IPFS через локальный узел.
// Kubo RPC API принимает все команды только методом POST.

// БЕЗОПАСНОСТЬ: разумные ограничения для MVP, чтобы случайный
// или злонамеренный ввод не мог положить локальный узел / вкладку браузера.
const MAX_UPLOAD_BYTES = 2 * 1024 * 1024   // 2 МБ — с большим запасом для текстовых сообщений.
const MAX_DOWNLOAD_BYTES = 5 * 1024 * 1024 // 5 МБ — верхняя граница на то, что мы согласны скачать по CID.
const REQUEST_TIMEOUT_MS = 30_000          // Таймаут на случай зависшего/недоступного узла.

// БЕЗОПАСНОСТЬ: разрешаем только "разумный" алфавит и длину CID,
// прежде чем вообще подставлять его в URL. Это не полноценный парсер CID,
// а защитный фильтр от инъекции в query-string и от заведомо мусорного ввода.
// Покрывает как CIDv0 (Qm...), так и CIDv1 (base32, начинается с 'b'/'B' и т.п.).
const CID_PATTERN = /^[A-Za-z0-9]{40,120}$/

function assertValidCid(cid) {
  if (typeof cid !== 'string' || !CID_PATTERN.test(cid)) {
    throw new Error('Некорректный формат CID')
  }
}

// Обёртка над fetch с таймаутом через AbortController.
async function fetchWithTimeout(url, options = {}, timeoutMs = REQUEST_TIMEOUT_MS) {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs)

  try {
    return await fetch(url, { ...options, signal: controller.signal })
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new Error('Превышено время ожидания ответа от IPFS-узла')
    }
    throw error
  } finally {
    clearTimeout(timeoutId)
  }
}

// Читает тело ответа потоково, обрывая скачивание, если оно превышает лимит.
// БЕЗОПАСНОСТЬ: защита от чрезмерно больших объектов, отданных по CID.
async function readTextWithLimit(response, maxBytes) {
  if (!response.body || !response.body.getReader) {
    // Фолбэк для окружений без поддержки потоков.
    const text = await response.text()
    if (new TextEncoder().encode(text).length > maxBytes) {
      throw new Error('Данные по этому CID превышают допустимый размер')
    }
    return text
  }

  const reader = response.body.getReader()
  const chunks = []
  let received = 0

  while (true) {
    const { done, value } = await reader.read()
    if (done) break

    received += value.byteLength
    if (received > maxBytes) {
      reader.cancel()
      throw new Error('Данные по этому CID превышают допустимый размер')
    }
    chunks.push(value)
  }

  const merged = new Uint8Array(received)
  let offset = 0
  for (const chunk of chunks) {
    merged.set(chunk, offset)
    offset += chunk.byteLength
  }

  return new TextDecoder().decode(merged)
}

export async function uploadToIPFS(content, filename = 'message.json') {
  try {
    if (typeof content !== 'string' || content.length === 0) {
      throw new Error('Нет данных для загрузки')
    }

    const sizeBytes = new TextEncoder().encode(content).length
    if (sizeBytes > MAX_UPLOAD_BYTES) {
      throw new Error('Сообщение слишком большое для загрузки')
    }

    const blob = new Blob([content], { type: 'application/json' })

    const formData = new FormData()
    formData.append('file', blob, filename)

    // POST — обязательно.
    const response = await fetchWithTimeout('/ipfs-api/api/v0/add', {
      method: 'POST',
      body: formData
    })

    if (!response.ok) {
      throw new Error(`IPFS upload failed: ${response.status}`)
    }

    const result = await response.json()

    // БЕЗОПАСНОСТЬ/надёжность: не доверяем слепо ответу узла,
    // проверяем, что действительно получили CID.
    if (!result || typeof result.Hash !== 'string' || result.Hash.length === 0) {
      throw new Error('IPFS вернул некорректный ответ')
    }

    return {
      cid: result.Hash,
      size: result.Size
    }
  } catch (error) {
    console.error('IPFS upload error:', error)
    throw error
  }
}

export async function getFromIPFS(cid) {
  try {
    // Убираем все пробельные символы.
    const cleanCid = cid.replace(/\s+/g, '').trim()

    // БЕЗОПАСНОСТЬ: валидируем формат до похода в сеть.
    assertValidCid(cleanCid)

    // БЕЗОПАСНОСТЬ: экранируем значение перед подстановкой в URL,
    // чтобы пользовательский ввод не мог исказить запрос к Kubo RPC API.
    const encodedCid = encodeURIComponent(cleanCid)

    // Kubo API требует POST даже для чтения.
    const response = await fetchWithTimeout(`/ipfs-api/api/v0/cat?arg=${encodedCid}`, {
      method: 'POST'
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error('IPFS error response:', response.status, errorText)
      throw new Error(`IPFS fetch failed: ${response.status}`)
    }

    return await readTextWithLimit(response, MAX_DOWNLOAD_BYTES)
  } catch (error) {
    console.error('IPFS fetch error:', error)
    throw error
  }
}