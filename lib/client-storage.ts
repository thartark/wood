export interface Client {
  id: string
  name: string
  company?: string
  email: string
  phone: string
  address?: string
  city?: string
  state?: string
  zip?: string
  notes?: string
  createdAt: string
  projectCount: number
  totalRevenue: number
}

export interface Quote {
  id: string
  quoteNumber: string
  clientId: string
  clientName: string
  projectName: string
  description: string
  lineItems: QuoteLineItem[]
  subtotal: number
  taxRate: number
  taxAmount: number
  total: number
  status: "draft" | "sent" | "accepted" | "rejected"
  validUntil: string
  createdAt: string
  notes?: string
}

export interface QuoteLineItem {
  id: string
  description: string
  quantity: number
  unitPrice: number
  total: number
}

export interface Invoice {
  id: string
  invoiceNumber: string
  clientId: string
  clientName: string
  projectName: string
  description: string
  lineItems: InvoiceLineItem[]
  subtotal: number
  taxRate: number
  taxAmount: number
  total: number
  status: "draft" | "sent" | "paid" | "overdue"
  dueDate: string
  paidDate?: string
  createdAt: string
  notes?: string
  paymentTerms?: string
}

export interface InvoiceLineItem {
  id: string
  description: string
  quantity: number
  unitPrice: number
  total: number
}

const CLIENTS_KEY = "woodcraft_clients"
const QUOTES_KEY = "woodcraft_quotes"
const INVOICES_KEY = "woodcraft_invoices"

// Client functions
export function getClients(): Client[] {
  if (typeof window === "undefined") return []
  const data = localStorage.getItem(CLIENTS_KEY)
  return data ? JSON.parse(data) : []
}

export function saveClient(client: Omit<Client, "id" | "createdAt" | "projectCount" | "totalRevenue">): Client {
  const clients = getClients()
  const newClient: Client = {
    ...client,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    projectCount: 0,
    totalRevenue: 0,
  }
  clients.push(newClient)
  localStorage.setItem(CLIENTS_KEY, JSON.stringify(clients))
  return newClient
}

export function updateClient(id: string, updates: Partial<Client>): void {
  const clients = getClients()
  const index = clients.findIndex((c) => c.id === id)
  if (index !== -1) {
    clients[index] = { ...clients[index], ...updates }
    localStorage.setItem(CLIENTS_KEY, JSON.stringify(clients))
  }
}

export function deleteClient(id: string): void {
  const clients = getClients().filter((c) => c.id !== id)
  localStorage.setItem(CLIENTS_KEY, JSON.stringify(clients))
}

// Quote functions
export function getQuotes(): Quote[] {
  if (typeof window === "undefined") return []
  const data = localStorage.getItem(QUOTES_KEY)
  return data ? JSON.parse(data) : []
}

export function saveQuote(quote: Omit<Quote, "id" | "quoteNumber" | "createdAt">): Quote {
  const quotes = getQuotes()
  const quoteNumber = `Q-${String(quotes.length + 1).padStart(4, "0")}`
  const newQuote: Quote = {
    ...quote,
    id: crypto.randomUUID(),
    quoteNumber,
    createdAt: new Date().toISOString(),
  }
  quotes.push(newQuote)
  localStorage.setItem(QUOTES_KEY, JSON.stringify(quotes))
  return newQuote
}

export function updateQuote(id: string, updates: Partial<Quote>): void {
  const quotes = getQuotes()
  const index = quotes.findIndex((q) => q.id === id)
  if (index !== -1) {
    quotes[index] = { ...quotes[index], ...updates }
    localStorage.setItem(QUOTES_KEY, JSON.stringify(quotes))
  }
}

export function deleteQuote(id: string): void {
  const quotes = getQuotes().filter((q) => q.id !== id)
  localStorage.setItem(QUOTES_KEY, JSON.stringify(quotes))
}

// Invoice functions
export function getInvoices(): Invoice[] {
  if (typeof window === "undefined") return []
  const data = localStorage.getItem(INVOICES_KEY)
  return data ? JSON.parse(data) : []
}

export function saveInvoice(invoice: Omit<Invoice, "id" | "invoiceNumber" | "createdAt">): Invoice {
  const invoices = getInvoices()
  const invoiceNumber = `INV-${String(invoices.length + 1).padStart(4, "0")}`
  const newInvoice: Invoice = {
    ...invoice,
    id: crypto.randomUUID(),
    invoiceNumber,
    createdAt: new Date().toISOString(),
  }
  invoices.push(newInvoice)
  localStorage.setItem(INVOICES_KEY, JSON.stringify(invoices))
  return newInvoice
}

export function updateInvoice(id: string, updates: Partial<Invoice>): void {
  const invoices = getInvoices()
  const index = invoices.findIndex((i) => i.id === id)
  if (index !== -1) {
    invoices[index] = { ...invoices[index], ...updates }
    localStorage.setItem(INVOICES_KEY, JSON.stringify(invoices))
  }
}

export function deleteInvoice(id: string): void {
  const invoices = getInvoices().filter((i) => i.id !== id)
  localStorage.setItem(INVOICES_KEY, JSON.stringify(invoices))
}
