import fs from 'node:fs/promises';
import { ConflictError } from './errors/conflict-error.js';
import { NotFoundError } from './errors/not-found-error.js';

const databasePath = new URL('../db.json', import.meta.url);

export class Database {

    #database = {}

    constructor() {
        fs.readFile(databasePath, 'utf-8').then(data => {
            this.#database = JSON.parse(data);
        }).catch(() => {
            this.#persist();
        });
    }

    #persist() {
        fs.writeFile(databasePath, JSON.stringify(this.#database));
    }

    insert(table, data) {

        if (Array.isArray(this.#database[table])) {
            this.#database[table].push(data);
        } else {
            this.#database[table] = [data];
        }

        this.#persist();
    }

    select(table, search) {

        let data = this.#database[table] || [];

        if (search) {
            data = data.filter(row => {
                return Object.entries(search).some(([key, value]) => {
                    return row[key].toLocaleLowerCase().includes(value.toLocaleLowerCase());
                });
            });
        }

        return data;
    }


    delete(table, id) {

        const rowIndex = this.#database[table].findIndex(row => row.id === id);

        if (rowIndex === -1) {
            throw new NotFoundError('Registro não encontrado');
        }

        this.#database[table].splice(rowIndex, 1);
        this.#persist();
    }

    update(table, id, data) {

        const rowIndex = this.#database[table].findIndex(row => row.id === id);

        if (rowIndex === -1) {
            throw new NotFoundError('Registro não encontrado');
        }

        const currentRow = this.#database[table][rowIndex];
        this.#database[table][rowIndex] = { id, ...currentRow, ...data };
        this.#persist();


    }

    patch(table, id, data) {

        const rowIndex = this.#database[table].findIndex(row => row.id === id);

        if (rowIndex === -1) {
            throw new NotFoundError('Registro não encontrado');
        }

        const currentRow = this.#database[table][rowIndex];

        if(currentRow.completed_at !== null){
            throw new ConflictError('Tarefa já concluída');
        }

        this.#database[table][rowIndex] = { id, ...currentRow, ...data };
        this.#persist();


    }
}

