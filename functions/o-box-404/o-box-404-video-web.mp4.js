// V34 ajout 5: the O-Box 404 video. Cloudflare Pages limits each file to 25 MiB, so the sharp video
// is stored in 2 pieces (o-box-404-video-hd-1.bin, then -2.bin). This route joins them: the browser sees
// ONE file, o-box-404-video-web.mp4, and can ask for any part of it (needed to seek, and by the iPhone).
// If a piece is missing, or in local dev, the lighter o-box-404-video-web.mp4 is served instead.
const PIECES = [
	{ path: '/o-box-404/o-box-404-video-hd-1.bin', size: 24367764 },
	{ path: '/o-box-404/o-box-404-video-hd-2.bin', size: 24367763 },
];
const SIZE = PIECES[0].size + PIECES[1].size; // 48735527
const ETAG = '"obx-hd-v17"'; // change it each time the video changes

export async function onRequest({ request, env, waitUntil }) {
	if (request.method !== 'GET' && request.method !== 'HEAD') return new Response(null, { status: 405, headers: { allow: 'GET, HEAD' } });
	const headers = new Headers({ 'content-type': 'video/mp4', 'accept-ranges': 'bytes', etag: ETAG, 'cache-control': 'public, max-age=0, must-revalidate', 'x-content-type-options': 'nosniff' });
	if ((request.headers.get('if-none-match') || '').includes(ETAG)) return new Response(null, { status: 304, headers });

	let start = 0, end = SIZE - 1, status = 200;
	const ifRange = request.headers.get('if-range');
	const m = /^bytes=(\d*)-(\d*)$/.exec((request.headers.get('range') || '').trim());
	if (m && (m[1] || m[2]) && (!ifRange || ifRange === ETAG)) {
		if (m[1] === '') start = Math.max(0, SIZE - Number(m[2])); // bytes=-500: the last 500 bytes
		else { start = Number(m[1]); if (m[2] !== '') end = Math.min(Number(m[2]), SIZE - 1); }
		if (start >= SIZE || start > end) { headers.set('content-range', `bytes */${SIZE}`); return new Response(null, { status: 416, headers }); }
		status = 206;
		headers.set('content-range', `bytes ${start}-${end}/${SIZE}`);
	}
	headers.set('content-length', String(end - start + 1));
	if (request.method === 'HEAD') return new Response(null, { status, headers });

	// only the piece(s) that hold the bytes asked for
	const jobs = [];
	let offset = 0;
	for (const p of PIECES) {
		const a = Math.max(start, offset) - offset, b = Math.min(end, offset + p.size - 1) - offset;
		if (a <= b) jobs.push({ p, a, b });
		offset += p.size;
	}
	const files = await Promise.all(jobs.map(({ p }) => env.ASSETS.fetch(new Request(new URL(p.path, request.url)))));
	if (files.some((f) => f.status !== 200 || !f.body || (f.headers.get('content-type') || '').includes('text/html'))) {
		files.forEach((f) => f.body?.cancel());
		return env.ASSETS.fetch(request); // a piece is missing: the lighter video
	}
	const { readable, writable } = new FixedLengthStream(end - start + 1);
	waitUntil(join(files, jobs, writable).catch(() => {})); // the visitor closed the page or moved in the video
	return new Response(readable, { status, headers });
}

async function join(files, jobs, writable) {
	for (let i = 0; i < files.length; i++) {
		const { p, a, b } = jobs[i];
		if (b === p.size - 1) { // up to the end of the piece: skip the start, then copy the rest without reading it
			let rest = files[i].body;
			if (a > 0) {
				const reader = rest.getReader(), writer = writable.getWriter();
				for (let pos = 0; pos < a;) {
					const { done, value } = await reader.read();
					if (done) break;
					if (pos + value.length > a) await writer.write(value.subarray(a - pos));
					pos += value.length;
				}
				reader.releaseLock(); writer.releaseLock();
			}
			await rest.pipeTo(writable, { preventClose: true });
		} else { // a small part in the middle of the piece
			const reader = files[i].body.getReader(), writer = writable.getWriter();
			for (let pos = 0; pos <= b;) {
				const { done, value } = await reader.read();
				if (done) break;
				if (pos + value.length > a) await writer.write(value.subarray(Math.max(0, a - pos), Math.min(value.length, b + 1 - pos)));
				pos += value.length;
			}
			reader.cancel().catch(() => {}); writer.releaseLock();
		}
	}
	await writable.close();
}
