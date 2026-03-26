document.addEventListener('alpine:init', () => {
  Alpine.data('todoApp', () => ({
    search: '',
    tasks: [],
    completed: null,
    newTask: '',

    init() {
      const saved = localStorage.getItem('tasks');

      if (saved) {
        this.tasks = JSON.parse(saved);
      } else {
        this.fetchTasks();
      }
    },

    async fetchTasks() {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos');

        if (!response.ok) {
          throw new Error(`HTTP error! Status ${response.status}`);
        }

        const data = await response.json();

        this.tasks = data.map(task => ({
          id: task.id,
          title: task.title,
          completed: task.completed,
        }));

        this.save();

      } catch (error) {
        console.error('Error fetching tasks:', error);
      }
    },
    
    save() {
      localStorage.setItem('tasks', JSON.stringify(this.tasks));
    },

    get filteredTasks() {
      return this.tasks.filter((task) => task.title.includes(this.search) && (
        this.completed === null ||
        task.completed === this.completed
      ));
    },

    setCompleted(value) {
      this.completed = value;
    },

    deleteTask(id) {
      let index = this.tasks.findIndex(task => task.id === id);
      this.tasks.splice(index, 1);
      this.save();
    },

    clearCompletedTasks() {
      this.tasks = this.tasks.filter(task => task.completed === false);
      this.save();
    },

    completeTask(id) {
      let index = this.tasks.findIndex(task => task.id === id);
      this.tasks[index].completed = true;
      this.save();
    },

    addTask() {
      if (this.newTask.trim() === '') {
        return;
      }

      let lenght = this.tasks.length - 1;
      let id = this.tasks[lenght].id + 1;

      this.tasks.push({
        id: id,
        title: this.newTask,
        completed: false,
      });

      this.save();
      this.newTask = '';
    },

  }))
})