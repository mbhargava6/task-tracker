import React from 'react';

const TaskFilter = ({ currentFilter, onFilterChange }) => {
    const filters = ['all', 'todo', 'in-progress', 'done'];

    return (
        <div className="task-filter">
            {filters.map((filter) => (
                <button
                    key={filter}
                    className={currentFilter === filter ? 'active' : ''}
                    onClick={() => onFilterChange(filter)}
                >
                    {filter.charAt(0).toUpperCase() + filter.slice(1).replace('-', ' ')}
                </button>
            ))}
        </div>
    );
};

export default TaskFilter;
