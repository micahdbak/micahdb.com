import { watch } from "node:fs";
import { buildPublic } from "./build-public.ts";

const PUBLIC_DIR = "public";
const REBUILD_DELAY_MS = 100;
const BUNDLE_COMMAND = ["bun", "build", "./src/index.ts", "--outdir", "./build", "--watch"];

function watchPublic(): void {
	let pending: ReturnType<typeof setTimeout> | undefined;

	watch(PUBLIC_DIR, { recursive: true }, () => {
		clearTimeout(pending);

		pending = setTimeout(() => buildPublic().catch(console.error), REBUILD_DELAY_MS);
	});
}

await buildPublic();
watchPublic();

const bundle = Bun.spawn(BUNDLE_COMMAND, { stdout: "inherit", stderr: "inherit" });

process.on("SIGINT", () => bundle.kill());
process.on("SIGTERM", () => bundle.kill());

process.exit(await bundle.exited);
