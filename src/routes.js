
import { randomUUID } from 'node:crypto';
import { Database } from './database.js';
import { buildRoutePath } from './utils/build-route-path.js';
import { ConflictError } from './errors/conflict-error.js';

const database = new Database();

export const routes = [
    {
        method: 'GET',
        path: buildRoutePath('/tasks'),
        handler: (req, res) => {

            const { search } = req.query;
            const tasks = database.select('tasks', search ? {
                title: search,
                description: search
            } : null);
            return res.end(JSON.stringify(tasks));
        }
    },
    {
        method: 'POST',
        path: buildRoutePath('/tasks'),
        handler: (req, res) => {
            const { title, description } = req.body;

            if(title === undefined || description === undefined){
                return res.writeHead(400).end(JSON.stringify({ message: 'Title and description are required' }));
            }


            const created_at = new Date();
            const task = {
                id: randomUUID(),
                title,
                description,
                created_at,
                updated_at : created_at,
                completed_at : null
            };

            database.insert('tasks', task);
            return res.end(JSON.stringify(task));
        }
    },
    {
        method: 'DELETE',
        path: buildRoutePath('/tasks/:id'),
        handler: (req, res) => {
            const { id } = req.params;
            try{
                database.delete('tasks', id);
                return res.end(JSON.stringify({ message: 'Task deleted successfully' }));

            } catch (error) {
                return res.writeHead(404).end(JSON.stringify(error.message));
            }
        }
    },
    {
        method: 'PUT',
        path: buildRoutePath('/tasks/:id'),
        handler: (req, res) => {
            const { id } = req.params;
            const { title, description } = req.body;

            const task = {
                updated_at : new Date(),
            };

            if(title){
                task.title = title;
            }

            if(description){
                task.description = description;
            }

            try{
                database.update('tasks', id, task);
                return res.end(JSON.stringify(task));
            }catch (error) {
                return res.writeHead(404).end(JSON.stringify(error.message));
            }
        }
    },
    {
        method: 'PATCH',
        path: buildRoutePath('/tasks/:id/completed'),
        handler: (req, res) => {
            const { id } = req.params;

            const halfTask = {
                completed_at : new Date(),
                updated_at : new Date()
            };

            try{
                database.patch('tasks', id, halfTask);
                return res.end(JSON.stringify(halfTask));
            }catch (error) {
                if (error instanceof ConflictError) {
                    return res.writeHead(409).end(JSON.stringify(error.message));
                }else {
                    return res.writeHead(404).end(JSON.stringify(error.message));
                }
            }
        }
    }
];
