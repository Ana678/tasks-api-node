// Basicamente essa função pega a requisição, lê os dados que estão chegando, e tenta parsear como JSON.
// Se conseguir, ele coloca o resultado no req.body, e se não conseguir, ele coloca null.

export async function json(req, res) {

    const buffers = [];

    for await (const chuck of req){
        buffers.push(chuck);

    }

    try {
        req.body = JSON.parse(Buffer.concat(buffers).toString());
    } catch {
        req.body = null;
    }

    return res.setHeader('Content-Type', 'application/json');
}
