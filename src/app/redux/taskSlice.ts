import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Task {
  id: string;
  title: string;
  state: 'TASK_INBOX' | 'TASK_PINNED' | 'TASK_ARCHIVED';
}

interface TaskState {
  tasks: Task[];
}

const initialState: TaskState = {
  tasks: [
    { id: '1', title: 'Build UI Component with Tailwind', state: 'TASK_INBOX' },
    { id: '2', title: 'Connect Redux Store', state: 'TASK_PINNED' },
  ],
};

const taskSlice = createSlice({
  name: 'taskbox',
  initialState,
  reducers: {
    addTask: (state, action: PayloadAction<string>) => {
      const newTask: Task = {
        id: Date.now().toString(),
        title: action.payload,
        state: 'TASK_INBOX',
      };
      state.tasks.push(newTask);
    },
    deleteTask: (state, action: PayloadAction<string>) => {
      state.tasks = state.tasks.filter((t) => t.id !== action.payload);
    },
    updateTaskState: (
      state,
      action: PayloadAction<{ id: string; newTaskState: Task['state'] }>
    ) => {
      const { id, newTaskState } = action.payload;
      const task = state.tasks.find((t) => t.id === id);
      if (task) {
        task.state = newTaskState;
      }
    },
  },
});
export const { addTask, deleteTask, updateTaskState } = taskSlice.actions;
export default taskSlice.reducer;