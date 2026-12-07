// V26, answer to question 1 of ajout 5 (S321, David 07/12 09:33: "A"). Cloudflare Pages sends the WHOLE file
// (200) even when the browser asks for a piece of it (Range): measured on the test version on 07/12. Then every
// video player downloads the 10 MB again from the start, and Safari / iPhone need pieces to play an MP4.
// This route answers, for THIS video only, with the piece asked for (206), read from the same file.
// Everything else of the site is served as before (no other route).
export async function onRequest({ request, env }) {
	if (request.method !== 'GET') return addAcceptRanges(await env.ASSETS.fetch(request)); // HEAD and others: as before
	const range = request.headers.get('range');
	const asset = await env.ASSETS.fetch(range ? new Request(request.url, { headers: withoutRange(request.headers) }) : request);
	if (!range || asset.status !== 200) return addAcceptRanges(asset); // no piece asked, 304, 404...
	const m = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
	if (!m || (m[1] === '' && m[2] === '')) return addAcceptRanges(asset); // not understood: the whole file, as before
	// the size: from the header, or (if the file comes without it) by reading the file once
	let size = Number(asset.headers.get('content-length')), whole = null;
	if (!size) { whole = new Uint8Array(await asset.arrayBuffer()); size = whole.length; }
	let start, end;
	if (m[1] === '') { start = Math.max(0, size - Number(m[2])); end = size - 1; } // bytes=-500: the last 500 bytes
	else { start = Number(m[1]); end = m[2] === '' ? size - 1 : Math.min(Number(m[2]), size - 1); }
	const headers = new Headers(asset.headers);
	headers.set('accept-ranges', 'bytes');
	if (start >= size || start > end) {
		if (!whole) asset.body?.cancel();
		headers.set('content-range', `bytes */${size}`); headers.delete('content-length');
		return new Response(null, { status: 416, headers });
	}
	headers.set('content-range', `bytes ${start}-${end}/${size}`);
	headers.set('content-length', String(end - start + 1));
	const body = whole ? whole.slice(start, end + 1) : piece(asset.body, start, end);
	return new Response(body, { status: 206, headers });
}

function withoutRange(h) { const c = new Headers(h); c.delete('range'); c.delete('if-range'); return c; }

function addAcceptRanges(res) {
	const r = new Response(res.body, res);
	r.headers.set('accept-ranges', 'bytes');
	return r;
}

// the bytes start..end (included) of a stream, without keeping the whole file in memory
function piece(stream, start, end) {
	const reader = stream.getReader();
	let pos = 0;
	return new ReadableStream({
		async pull(ctrl) {
			for (;;) {
				const { done, value } = await reader.read();
				if (done) { ctrl.close(); return; }
				const a = pos; pos += value.length;
				if (pos <= start) continue;
				ctrl.enqueue(value.subarray(Math.max(0, start - a), Math.min(value.length, end + 1 - a)));
				if (pos > end) { reader.cancel(); ctrl.close(); }
				return;
			}
		},
		cancel(reason) { return reader.cancel(reason); },
	});
}
