export const uploadToIPFS = async (text) => {
  try {
    const formData = new FormData()
    const blob = new Blob([text], { type: 'text/plain' })
    formData.append('file', blob, 'message.txt')

    const response = await fetch('/ipfs-api/api/v0/add', {
      method: 'POST',
      body: formData
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const result = await response.json()
    console.log('CID:', result.Hash)

    return {
      cid: result.Hash,
      url: `http://127.0.0.1:8080/ipfs/${result.Hash}`
    }
  } catch (error) {
    console.error('Upload error:', error)
    throw error
  }
}