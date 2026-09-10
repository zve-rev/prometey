// Сервис для работы с IPFS через локальный узел.
// Kubo RPC API принимает все команды только методом POST.

export async function uploadToIPFS(content, filename = 'message.json') {
  try {
    const blob = new Blob([content], { type: 'application/json' })

    const formData = new FormData()
    formData.append('file', blob, filename)

    // POST — обязательно.
    const response = await fetch('/ipfs-api/api/v0/add', {
      method: 'POST',
      body: formData
    })

    if (!response.ok) {
      throw new Error(`IPFS upload failed: ${response.status}`)
    }

    const result = await response.json()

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

    // Kubo API требует POST даже для чтения.
    const response = await fetch(`/ipfs-api/api/v0/cat?arg=${cleanCid}`, {
      method: 'POST'
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error('IPFS error response:', response.status, errorText)
      throw new Error(`IPFS fetch failed: ${response.status}`)
    }

    return await response.text()
  } catch (error) {
    console.error('IPFS fetch error:', error)
    throw error
  }
}