import { createSlice } from "@reduxjs/toolkit"

const taskSlice = createSlice({
  name: "tasks",
  initialState: {
    items: []
  },

  reducers: {
    setTasks: (state, action) => {
      state.items = action.payload
    },

    addTask: (state, action) => {
      state.items.push(action.payload)
    },

    updateTask: (state, action) => {
      const index = state.items.findIndex(t => t.id === action.payload.id)
      if (index !== -1) state.items[index] = action.payload
    },

    deleteTask: (state, action) => {
      state.items = state.items.filter(t => t.id !== action.payload)
    }
  }
})

export const {
  setTasks,
  addTask,
  updateTask,
  deleteTask
} = taskSlice.actions

export default taskSlice.reducer