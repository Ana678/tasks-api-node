import { parse } from 'csv-parse';
import fs from 'node:fs';

const csvPath = new URL('../tasks.csv', import.meta.url);

async function importCSV() {

    // Allows us to use streams to read the CSV file, process the data and send it
    // to the API without having to wait for the complete upload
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
