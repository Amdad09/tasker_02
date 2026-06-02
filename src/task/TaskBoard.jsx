import { useState } from 'react';
import ActionTask from './ActionTask';
import SearchTask from './SearchTask';
import TaskList from './TaskList';
import AddTaskModal from './AddTaskModal';

export default function TaskBoard() {
    const defaultTask = {
        id: crypto.randomUUID(),
        title: 'Learn React',
        description:
            'React lets you build user interfaces out of individual pieces called components. Create your own React components like Thumbnail, LikeButton, and Video',
        tags: ['web', 'react', 'js'],
        priority: 'high',
        isFavorite: false,
    };

    const [tasks, setTasks] = useState([defaultTask]);
    const [showAddModal, setShowAddModal] = useState(false);

    function handleAddTask(task) {
        console.log(task);
        setTasks([...tasks, task]);
        setShowAddModal(false);
    }
    function handleEditTask(task) {
        
    }
    console.log(tasks)
    return (
        <section className="mb-20" id="tasks">
            {showAddModal && <AddTaskModal onSave={handleAddTask} />}
            <div className="container">
                <div className="p-2 flex justify-end">
                    <SearchTask />
                </div>

                <div className="rounded-xl border border-[rgba(206,206,206,0.12)] bg-[#1D212B] px-6 py-8 md:px-9 md:py-16">
                    <ActionTask
                        onAddClick={() => setShowAddModal((pre) => !pre)}
                    />
                    <TaskList tasks={tasks} onEdit={handleEditTask} />
                </div>
            </div>
        </section>
    );
}
