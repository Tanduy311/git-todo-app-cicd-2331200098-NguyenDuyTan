const { TodoService } = require('../../js/model');

describe('TodoService Unit Tests', () => {
    let service;

    beforeEach(() => {
        // Create a new service instance for each test to ensure isolation
        service = new TodoService();
        // This is a bit of a hack to reset the singleton for testing purposes
        service.todos = [];
        service.observers = [];
    });

    test('should add a new todo', () => {
        service.addTodo('Learn Jest');

        const todos = service.getTodos();

        expect(todos).toHaveLength(1);
        expect(todos[0].text).toBe('Learn Jest');
        expect(todos[0].completed).toBe(false);
    });

    test('should toggle the completed state of a todo', () => {
        service.addTodo('Toggle me');
        const todoId = service.getTodos()[0].id;

        service.toggleTodoComplete(todoId);
        expect(service.getTodos()[0].completed).toBe(true);

        service.toggleTodoComplete(todoId);
        expect(service.getTodos()[0].completed).toBe(false);
    });

    test('should remove a todo', () => {
        service.addTodo('Delete me');
        const todoId = service.getTodos()[0].id;

        service.removeTodo(todoId);

        expect(service.getTodos()).toHaveLength(0);
    });

    test('should not add a todo if text is empty', () => {
        service.addTodo('');

        expect(service.getTodos()).toHaveLength(0);
    });
});
