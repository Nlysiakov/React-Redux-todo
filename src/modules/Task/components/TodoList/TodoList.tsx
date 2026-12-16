import './style.scss';
import Add from '../../../../shared/assets/icons/add.svg?react';
import { AddEditTaskModal } from '../AddEditTaskModal/AddEditTaskModal';
import { Button } from '../../../../shared/UI/Button/Button';
import { DeleteModal } from '../DeleteModal/DeleteModal';
import { TaskCard } from '../TaskCard/TaskCard';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { TTask } from '../../models/types';
import { TRootState } from '../Store/store';
import { addTask, deleteTask, editTask } from '../Store/todoSlice';


export const TodoList = () => {

    const tasks=useSelector((state: TRootState)=>state.todos.todos)
    const dispatch=useDispatch()

    const [isOpenAddModal, setIsOpenAddModal] = useState(false)
    const [isOpenEditModal, setIsOpenEditModal] = useState(false)
    const [isOpenDeleteModal, setIsOpenDeleteModal] = useState(false)

    const [taskToDelete, setTaskToDelete] = useState<null | TTask>(null)
    const [taskToEdit, setTaskToEdit] = useState<null | TTask>(null)

    const openAddModal = () => {
        setTaskToEdit(null)
        setIsOpenAddModal(true)
    }

    const openEditModal = (task: TTask): void => {
        setTaskToEdit(task)
        setIsOpenEditModal(true)
    }

    const closeAddEditModal = () => {
        setIsOpenAddModal(false)
        setIsOpenEditModal(false)
        setTaskToEdit(null)
    }

    const closeDeleteModal = () => {
        setIsOpenDeleteModal(false)
        setTaskToDelete(null)
    }

    const openDeleteModal = (task: TTask): void => {
        setIsOpenDeleteModal(true)
        setTaskToDelete(task)
    }


    const handleDeleteTask = () => {
        if (taskToDelete) {
           dispatch(deleteTask(taskToDelete.id))
            closeDeleteModal()
        }
    }


    const handleAddTask = (taskData: Omit<TTask, "id" | "progress">) => {
        dispatch(addTask(taskData))
        closeAddEditModal()
    }

    const handleEditTask = (taskData: TTask) => {
        dispatch(editTask(taskData))
        closeAddEditModal()
    }


    return (
        <>
            <div className="page-wrapper">
                <div className="top-title">
                    <h2>Список задач</h2>
                    <Button title="Добавить задачу" icon={<Add/>} onClick={openAddModal}/>
                </div>
                <div className="task-container">
                    {tasks.map((task) => (
                        <TaskCard
                            task={task}
                            key={task.id}
                            onDelete={() => openDeleteModal(task)}
                            onEdit={() => openEditModal(task)}/>
                    ))}
                </div>
            </div>
            {(isOpenAddModal || isOpenEditModal) && (
                <AddEditTaskModal 
                onClose={closeAddEditModal} 
                addTodo={handleAddTask} 
                editTodo={handleEditTask} 
                initialData={taskToEdit}
                />
                )}                   
            {isOpenDeleteModal &&
                <DeleteModal
                    onDelete={handleDeleteTask}
                    onClose={closeDeleteModal}
                />}
        </>
    );
};
