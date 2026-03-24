//  Baseclly this function takes the request, reads the incoming data, and tries to parse it as JSON.
// If it can, it puts the result in req.body, and if it can't, it puts null.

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
