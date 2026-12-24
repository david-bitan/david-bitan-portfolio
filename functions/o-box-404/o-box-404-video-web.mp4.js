// V34 ajout 7: the O-Box 404 video. Cloudflare Pages limits each file to 25 MiB, so the sharp video
// is stored in 24 small pieces (o-box-404-video-hd-01.bin ... -24.bin, 2 MiB each). This route joins them:
// the browser sees ONE file, o-box-404-video-web.mp4, and can ask for any part of it (needed to seek, and by the iPhone).
// Small pieces matter: to start in the middle of a piece, its beginning has to be read and thrown away, and the
// free plan limits the computing time of a request. With 2 MiB pieces there is almost nothing to throw away.
// If a piece is missing, or in local dev, the lighter o-box-404-video-web.mp4 is served instead.
const SIZE = 48722972; // the whole video
const PIECE = 2097152; // every piece, except the last one (shorter)
const CHUNK = 262144; // read this much at a time: by default the stream comes in small blocks, and each block costs computing time
const COUNT = Math.ceil(SIZE / PIECE); // 24
const ETAG = '"obx-hd-v18"'; // change it each time the video changes
const path = (i) => `/o-box-404/o-box-404-video-hd-${String(i + 1).padStart(2, '0')}.bin`;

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

	const load = (i) => env.ASSETS.fetch(new Request(new URL(path(i), request.url)));
	const first = Math.floor(start / PIECE), last = Math.floor(end / PIECE);
	const file = await load(first);
	if (!isPiece(file)) {
		file.body?.cancel();
		return env.ASSETS.fetch(request); // a piece is missing: the lighter video
	}
	const { readable, writable } = new FixedLengthStream(end - start + 1);
	waitUntil(join({ load, file, first, last, start, end, writable }).catch((e) => writable.abort(e).catch(() => {}))); // the visitor closed the page or moved in the video
	return new Response(readable, { status, headers });
}

const isPiece = (f) => f.status === 200 && f.body && !(f.headers.get('content-type') || '').includes('text/html');

async function join({ load, file, first, last, start, end, writable }) {
	for (let i = first; i <= last; i++) {
		if (i > first) file = await load(i); // one piece at a time, only when it is needed
		if (!isPiece(file)) throw new Error('missing piece');
		const size = i === COUNT - 1 ? SIZE - i * PIECE : PIECE;
		const a = i === first ? start - i * PIECE : 0, b = i === last ? end - i * PIECE : size - 1;
		if (b === size - 1) { // up to the end of the piece: skip the start, then copy the rest without reading it
			if (a > 0) {
				const reader = file.body.getReader({ mode: 'byob' }), writer = writable.getWriter();
				for (let pos = 0; pos < a;) {
					const { done, value } = await reader.readAtLeast(Math.min(CHUNK, size - pos), new Uint8Array(CHUNK));
					if (done) break;
					if (pos + value.length > a) await writer.write(value.subarray(a - pos));
					pos += value.length;
				}
				reader.releaseLock(); writer.releaseLock();
			}
			await file.body.pipeTo(writable, { preventClose: true });
		} else { // a small part in the middle of the piece
			const reader = file.body.getReader({ mode: 'byob' }), writer = writable.getWriter();
			for (let pos = 0; pos <= b;) {
				const { done, value } = await reader.readAtLeast(Math.min(CHUNK, size - pos), new Uint8Array(CHUNK));
				if (done) break;
				if (pos + value.length > a) await writer.write(value.subarray(Math.max(0, a - pos), Math.min(value.length, b + 1 - pos)));
				pos += value.length;
			}
			reader.cancel().catch(() => {}); writer.releaseLock();
		}
	}
	await writable.close();
}
