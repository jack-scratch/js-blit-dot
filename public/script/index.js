document.addEventListener("DOMContentLoaded", async function() {
	window.canv = document.getElementById("disp");

	canv.width = wd;
	canv.height = ht;
	
	window.ctx = canv.getContext("2d");

	ctx.fillStyle = bg;
	ctx.fillRect(0, 0, wd, ht);

	ctx.fillStyle = js;

	const ln = 50;
	const offset = 10;
	const d = ln / 10;
	for (let x = 0; x < ln; x++) {
		for (let y = 0; y < ln; y++) {
			if ((x % d == 0) && (y % d == 0)) {
				ctx.fillRect(offset + x, offset + y, 1, 1);
			}
		}
	}
});
