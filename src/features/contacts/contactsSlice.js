import { createSlice, nanoid } from '@reduxjs/toolkit'

const STORAGE_KEY = 'contacts_state_v1'

const initialState = (() => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch {}
  return {
    items: [
      { id: '1', nome: 'Ada Lovelace', email: 'ada@exemplo.com', telefone: '(11) 99999-1111' },
      { id: '2', nome: 'Alan Turing', email: 'turing@exemplo.com', telefone: '(21) 98888-2222' },
    ]
  }
})()

const contactsSlice = createSlice({
  name: 'contacts',
  initialState,
  reducers: {
    addContact: {
      reducer(state, action) {
        state.items.push(action.payload)
      },
      prepare({ nome, email, telefone }) {
        return {
          payload: {
            id: nanoid(),
            nome,
            email,
            telefone,
          }
        }
      }
    },
    removeContact(state, action) {
      state.items = state.items.filter(c => c.id !== action.payload)
    },
    updateContact(state, action) {
      const { id, nome, email, telefone } = action.payload
      const idx = state.items.findIndex(c => c.id === id)
      if (idx !== -1) {
        state.items[idx] = { id, nome, email, telefone }
      }
    }
  }
})

export const { addContact, removeContact, updateContact } = contactsSlice.actions

export default contactsSlice.reducer

// persist to localStorage
export const persistMiddleware = store => next => action => {
  const result = next(action)
  try {
    const state = store.getState()
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.contacts))
  } catch {}
  return result
}
