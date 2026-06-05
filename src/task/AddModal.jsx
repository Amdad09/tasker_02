import { useState } from "react";

export default function AddModal({ onClose, onSave, editTask }) {
    const [task, setTask] = useState(editTask || {
        id: crypto.randomUUID(),
        title: '',
        description: '',
        priority: '',
        tags: [],
        isFavorite: false,
    });

    const [isAdd, setIsAdd] = useState(Object.is(editTask, null));

    function handleChange(e) {
        const { name, value } = e.target;
        // if (name === 'tags') {
        //     name.split(',');
        // }
        setTask((pre) => ({
            ...pre,
            [name]: name === 'tags' ? value.split(',') : value,
        }));
    }

    return (
        <>
            <div className="bg-black opacity-70 absolute h-full w-full top-0 left-0 z-10"></div>
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    onSave(e,task,isAdd);
                }}
                class="mx-auto my-10 w-full max-w-185 rounded-xl border border-[#FEFBFB]/36 bg-[#191D26] p-9 max-md:px-4 lg:my-20 lg:p-11 absolute z-10 top-1/10 left-1/3"
            >
                <h2 class="mb-9 text-center text-2xl font-bold text-white lg:mb-11 lg:text-[28px]">
                    {isAdd ? 'Add New Task': 'Update Task'}
                    
                </h2>

                <div class="space-y-9 text-white lg:space-y-10">
                    <div class="space-y-2 lg:space-y-3">
                        <label for="title">Title</label>
                        <input
                            class="block w-full rounded-md bg-[#2D323F] px-3 py-2.5"
                            type="text"
                            name="title"
                            id="title"
                            value={task.title}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div class="space-y-2 lg:space-y-3">
                        <label for="description">Description</label>
                        <textarea
                            class="block min-h-[120px] w-full rounded-md bg-[#2D323F] px-3 py-2.5 lg:min-h-[180px]"
                            type="text"
                            name="description"
                            id="description"
                            value={task.description}
                            onChange={handleChange}
                            required
                        ></textarea>
                    </div>
                    <div class="grid-cols-2 gap-x-4 max-md:space-y-9 md:grid lg:gap-x-10 xl:gap-x-20">
                        <div class="space-y-2 lg:space-y-3">
                            <label for="tags">Tags</label>
                            <input
                                class="block w-full rounded-md bg-[#2D323F] px-3 py-2.5"
                                type="text"
                                name="tags"
                                id="tags"
                                value={task.tags}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div class="space-y-2 lg:space-y-3">
                            <label for="priority">Priority</label>
                            <select
                                class="block w-full cursor-pointer rounded-md bg-[#2D323F] px-3 py-2.5"
                                name="priority"
                                id="priority"
                                value={task.priority}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select Priority</option>
                                <option value="Low">Low</option>
                                <option value="Medium">Medium</option>
                                <option value="High">High</option>
                            </select>
                        </div>
                    </div>
                </div>
                <div class="mt-16 flex justify-between lg:mt-20">
                    <button
                        onClick={onClose}
                        class="rounded bg-red-600 px-4 py-2 text-white transition-all hover:opacity-80"
                    >
                        Close
                    </button>
                    <button
                        type="submit"
                        class="rounded bg-blue-600 px-4 py-2 text-white transition-all hover:opacity-80"
                    >
                        {isAdd?'Create new Task':'Update Task'}
                        
                    </button>
                </div>
            </form>
        </>
    );
}
