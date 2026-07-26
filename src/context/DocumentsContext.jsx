import React, { createContext, useContext, useEffect, useState } from 'react'
import { extractText } from '../utils/extractText.js'
import { analyzeText } from '../utils/analyzeText.js'

const STORAGE_KEY = 'ala:documents:v1'
const DocumentsContext = createContext(null)

const SUPPORTED_EXT = ['pdf', 'docx', 'txt', 'jpg', 'jpeg', 'png']
const MAX_SIZE_BYTES = 30 * 1024 * 1024 // 30MB, matches the upload page mockup

// Full extracted text and raw File objects are kept only in memory (not
// localStorage) — text can be large and File objects aren't serializable.
// Only lightweight metadata persists.
const textCache = new Map()
const fileCache = new Map()

function loadPersisted() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function persist(documents) {
  try {
    const lean = documents.map(({ file, ...rest }) => rest)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lean))
  } catch {
    // storage full or unavailable — fail silently, state still works in-memory
  }
}

export function DocumentsProvider({ children }) {
  const [documents, setDocuments] = useState(loadPersisted)

  useEffect(() => {
    persist(documents)
  }, [documents])

  function updateDoc(id, patch) {
    setDocuments((prev) =>
      prev.map((d) => (d.id === id ? { ...d, ...patch } : d))
    )
  }

  function validateFile(file) {
    const ext = file.name.split('.').pop().toLowerCase()
    if (!SUPPORTED_EXT.includes(ext)) {
      return `"${ext.toUpperCase()}" isn't supported. Use PDF, DOCX, TXT, JPG or PNG.`
    }
    if (file.size > MAX_SIZE_BYTES) {
      return `File is too large — max size is 30MB.`
    }
    return null
  }

  async function runPipeline(id, file) {
    updateDoc(id, { status: 'extracting' })
    const extracted = await extractText(file)

    if (!extracted.supported) {
      updateDoc(id, { status: 'unsupported', note: extracted.note })
      return
    }

    textCache.set(id, extracted.text)
    updateDoc(id, { status: 'analyzing', pageCount: extracted.pageCount })

    const result = analyzeText(extracted.text)

    if (!result) {
      updateDoc(id, {
        status: 'unsupported',
        note: 'No readable text was found in this file.',
      })
      return
    }

    updateDoc(id, {
      status: 'done',
      wordCount: result.wordCount,
      riskScore: result.riskScore,
      riskLevel: result.riskLevel,
      pii: result.pii,
      piiFoundCount: result.piiFoundCount,
      clauses: result.clauses,
      missingClauses: result.missingClauses,
    })
  }

  async function addDocument(file, { autoAnalyze = true } = {}) {
    const error = validateFile(file)
    if (error) return { ok: false, error }

    const id = `doc_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`
    const doc = {
      id,
      name: file.name,
      size: file.size,
      type: file.type || file.name.split('.').pop(),
      uploadedAt: new Date().toISOString(),
      status: autoAnalyze ? 'extracting' : 'ready',
      pageCount: null,
      wordCount: null,
      riskScore: null,
      riskLevel: null,
      pii: null,
      piiFoundCount: 0,
      clauses: null,
      missingClauses: null,
      note: null,
    }

    setDocuments((prev) => [doc, ...prev])
    fileCache.set(id, file)

    if (autoAnalyze) {
      await runPipeline(id, file)
    }

    return { ok: true, id }
  }

  async function analyzeDocument(id) {
    const file = fileCache.get(id)
    if (!file) {
      updateDoc(id, {
        status: 'error',
        note: 'The original file is no longer available in this session — please re-upload.',
      })
      return
    }
    await runPipeline(id, file)
  }

  function removeDocument(id) {
    textCache.delete(id)
    fileCache.delete(id)
    setDocuments((prev) => prev.filter((d) => d.id !== id))
  }

  function getText(id) {
    return textCache.get(id) || ''
  }

  return (
    <DocumentsContext.Provider
      value={{
        documents,
        addDocument,
        analyzeDocument,
        removeDocument,
        getText,
        MAX_SIZE_BYTES,
        SUPPORTED_EXT,
      }}
    >
      {children}
    </DocumentsContext.Provider>
  )
}

export function useDocuments() {
  const ctx = useContext(DocumentsContext)
  if (!ctx) throw new Error('useDocuments must be used within DocumentsProvider')
  return ctx
}
