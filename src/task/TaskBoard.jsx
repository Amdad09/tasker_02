import { useState } from 'react';
import ActionTask from './ActionTask';
import AddModal from './AddModal';
import SearchBox from './SearchBox';
import TaskList from './TaskList';

export default function TaskBoard() {
    const [isOpenModal, setIsOpenModal] = useState(false);
    const [editTask, setEditTask] = useState(null);
    const [tasks, setTasks] = useState([
        {
            id: crypto.randomUUID(),
            title: 'React native',
            description:
                'React lets you combine your markup, CSS, and JavaScript into custom “components”, reusable UI elements for your app. ',
            priority: 'High',
            tags: ['js', 'ts', 'java', 'next.js'],
            isFavorite: true,
        },
    ]);

    function handleEditTask(task) {
        console.log(task);
        setEditTask(task)
        setIsOpenModal(true);
    }

    function handleAddEditTask(e,newTask,isAdd) {
        e.preventDefault();
        if (isAdd) {
            setTasks((pre) => [...pre, newTask]);
        } else {
            setTasks(pre => pre.map(task => (
                task.id === newTask.id? {...task, ...newTask}:task
            )))
        }
        setEditTask(null);
        setIsOpenModal(false);
    }


    function handleDelete(taskId) {
        setTasks((pre) => pre.filter((task) => task.id !== taskId));
    }

    function handleAllDelete() {
        setTasks([]);
    }

    return (
        <section className="mb-20" id="tasks">
            <div className="container">
                {isOpenModal && (
                    <AddModal
                        editTask={editTask}
                        onSave={handleAddEditTask}
                        onClose={() => setIsOpenModal(false)}
                    />
                )}
                <div className="p-2 flex justify-end">
                    <SearchBox />
                </div>
                <div className="rounded-xl border border-[rgba(206,206,206,0.12)] bg-[#1D212B] px-6 py-8 md:px-9 md:py-16">
                    <ActionTask
                        onAllDelete={handleAllDelete}
                        onAdd={() => setIsOpenModal(true)}
                    />

                    <TaskList onDelete={handleDelete} onEdit={handleEditTask} tasks={tasks} />
                </div>
            </div>
        </section>
    );
}
