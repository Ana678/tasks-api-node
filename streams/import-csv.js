import { parse } from 'csv-parse';
import fs from 'node:fs';

const csvPath = new URL('../tasks.csv', import.meta.url);

async function importCSV() {

    // Permite usar streams para ler o arquivo CSV, processar os dados e enviar
    // para a API sem precisar esperar o upload completo
    const stream = fs.createReadStream(csvPath);

    const csvParser = parse({
        delimiter: ',',
        skip_empty_lines: true,
        from_line: 2
    });

    const parser = stream.pipe(csvParser);

    for await (const task of parser) {

        const [title, description] = task;

        try{
            await fetch('http://localhost:3333/tasks', {

                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ title, description })

            });
        }catch(error){
            console.error('Error importing task:', error);
        }
    }
}

importCSV();
