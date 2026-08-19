import Task from './Task';
export default {
  component: Task,
  title: 'Task',
};
export const Default = {
  args: {
    task: {
      id: '1',
      title: 'Test Task from Storybook',
      state: 'TASK_INBOX',
    },
  },
};