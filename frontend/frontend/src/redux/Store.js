import { configureStore } from '@reduxjs/toolkit'
import { rootReducers } from './reducers'
import storage from "redux-persist/lib/storage"
import { persistReducer, persistStore } from "redux-persist"
import {
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist'


const persistConfig = {
    key: 'root',
    storage,
    whitelist: [
        'auth'
    ]
}

const persistedReducer = persistReducer(persistConfig, rootReducers)




// Create the store
export const store=configureStore({
    reducer: persistedReducer,

     // ✅ Fix the warning here:
    middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
})


// Create the persistor
export const persistor = persistStore(store)