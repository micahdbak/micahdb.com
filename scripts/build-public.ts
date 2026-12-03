import { $ } from "bun";
import { join } from "node:path";

const BUILD_DIR = "build";
const PUBLIC_DIR = "public";
const PUBLIC_FILES = `${PUBLIC_DIR}/**/*`;

async function copyPublic(): Promise<void> {
	for await (const path of new Bun.Glob(PUBLIC_FILES).scan(".")) {
		const relative_path = path.slice(PUBLIC_DIR.length + 1);

		await Bun.write(join(BUILD_DIR, relative_path), Bun.file(path));
	}
}

export async function buildPublic(): Promise<void> {
	await copyPublic();
	await $`bun run scripts/css.ts`;
	await $`bun run scripts/icons.ts`;
}

if (import.meta.main) {
	await buildPublic();
}
