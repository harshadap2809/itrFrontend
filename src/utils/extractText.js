/**
 * Extracts real text from a File where possible in the browser.
 * - .txt          -> read directly
 * - .pdf          -> parsed with pdf.js (pdfjs-dist), real per-page text
 * - .docx/images  -> not supported client-side yet; these need the FastAPI
 *                    backend (python-docx / Tesseract OCR) from the project
 *                    report. We say so honestly instead of faking content.
 */
export async function extractText(file) {
  const ext = file.name.split('.').pop().toLowerCase()

  try {
    if (ext === 'txt') {
      const text = await file.text()
      return { text, pageCount: 1, supported: true }
    }

    if (ext === 'pdf') {
      const pdfjsLib = await import('pdfjs-dist/build/pdf.mjs')
      pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`

      const buffer = await file.arrayBuffer()
      const doc = await pdfjsLib.getDocument({ data: buffer }).promise

      let text = ''
      for (let i = 1; i <= doc.numPages; i++) {
        const page = await doc.getPage(i)
        const content = await page.getTextContent()
        text += content.items.map((item) => item.str).join(' ') + '\n'
      }

      return { text, pageCount: doc.numPages, supported: true }
    }

    return {
      text: '',
      pageCount: null,
      supported: false,
      note: 'Text extraction for this format runs on the backend (docx parsing / Tesseract OCR) — not yet connected.',
    }
  } catch (err) {
    return {
      text: '',
      pageCount: null,
      supported: false,
      note: `Couldn't read this file automatically (${err.message}).`,
    }
  }
}
