import React, { useState } from 'react';

const TaskItem = ({ task, onUpdate, onDelete }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editTitle, setEditTitle] = useState(task.title);
    const [editDesc, setEditDesc] = useState(task.description);

    const handleStatusCycle = () => {
        const statuses = ['todo', 'in-progress', 'done'];
        const currentIndex = statuses.indexOf(task.status);
        const nextStatus = statuses[(currentIndex + 1) % statuses.length];
        onUpdate(task._id, { status: nextStatus });
    };

    const handleSave = () => {
        onUpdate(task._id, { title: editTitle, description: editDesc });
        setIsEditing(false);
    };

    return (
        <div className={`task-item ${task.status}`}>
            {isEditing ? (
                <div className="edit-mode">
                    <input
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                    />
                    <input
                        value={editDesc}
                        onChange={(e) => setEditDesc(e.target.value)}
                    />
                    <button onClick={handleSave}>Save</button>
                    <button onClick={() => setIsEditing(false)}>Cancel</button>
                </div>
            ) : (
                <>
                    <div className="task-content">
                        <h3>{task.title}</h3>
                        <p>{task.description}</p>
                        <span className="status-badge">{task.status}</span>
                    </div>
                    <div className="task-actions">
                        <button onClick={handleStatusCycle}>
                            {task.status === 'done' ? 'Restart' : task.status === 'todo' ? 'Start' : 'Complete'}
                        </button>
                        <button onClick={() => setIsEditing(true)}>Edit</button>
                        <button onClick={() => onDelete(task._id)} className="delete-btn">Delete</button>
                    </div>
                </>
            )}
        </div>
    );
};

export default TaskItem;
