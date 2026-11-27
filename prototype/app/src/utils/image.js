// Read a local image file into a small square data URL.
// The file stays in the browser: nothing is uploaded or sent over the network.
export function readImageFile(file, size = 160) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error("Could not read image"))
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error("Could not load image"))
      img.onload = () => {
        const canvas = document.createElement("canvas")
        canvas.width = size
        canvas.height = size
        const ctx = canvas.getContext("2d")
        // Center-crop to a square (cover)
        const scale = Math.max(size / img.width, size / img.height)
        const width = img.width * scale
        const height = img.height * scale
        ctx.drawImage(img, (size - width) / 2, (size - height) / 2, width, height)
        resolve(canvas.toDataURL("image/jpeg", 0.85))
      }
      img.src = reader.result
    }
    reader.readAsDataURL(file)
  })
}

// Read a local image into a data URL that keeps its aspect ratio, scaled to fit
// within maxDimension. Used for date backgrounds, which are not square.
export function readBackgroundFile(file, maxDimension = 1280) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error("Could not read image"))
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error("Could not load image"))
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height))
        const width = Math.round(img.width * scale)
        const height = Math.round(img.height * scale)
        const canvas = document.createElement("canvas")
        canvas.width = width
        canvas.height = height
        canvas.getContext("2d").drawImage(img, 0, 0, width, height)
        resolve(canvas.toDataURL("image/jpeg", 0.85))
      }
      img.src = reader.result
    }
    reader.readAsDataURL(file)
  })
}
