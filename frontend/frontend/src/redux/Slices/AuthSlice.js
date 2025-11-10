import {createSlice} from '@reduxjs/toolkit'

// Starting point for authenticaton slice
const initialState = {
    Auth:null // no user is logged in
}

export const AuthSlice = createSlice({
    name: "Auth",
    initialState,
    // Mutate state 
    reducers: {
        setAuth: (state, action) => {
            state.Auth=action.payload
        },
        logout: (state) => {
            state.Auth = null
        }
    }
})

// Export the action
export const {setAuth, logout} = AuthSlice.actions

export default AuthSlice.reducer