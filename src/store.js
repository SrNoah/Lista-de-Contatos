import { configureStore } from '@reduxjs/toolkit'
import contactsReducer, { persistMiddleware } from './features/contacts/contactsSlice.js'

export default configureStore({
  reducer: {
    contacts: contactsReducer,
  },
  middleware: (getDefault) => getDefault().concat(persistMiddleware)
})
