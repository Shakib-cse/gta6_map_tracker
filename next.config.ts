import type { NextConfig } from "next";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

async function precompileTailwindCss(): Promise<void> {
  try {
    const twNode = require("@tailwindcss/node") as {
      compile: (
        css: string,
        opts: {
          base: string;
          from: string;
          onDependency: (dep: string) => void;
        }
      ) => Promise<{ build: (candidates: string[]) => string }>;
    };
    const twOxide = require("@tailwindcss/oxide") as {
      Scanner: new (opts: {
        sources: Array<{ base: string; pattern: string; negated: boolean }>;
      }) => { scan: () => string[] };
    };

    const appDir = path.resolve(process.cwd(), "src/app");
    const srcDir = path.resolve(process.cwd(), "src");
    const outPath = path.join(appDir, "tailwind.generated.css");

    const compiler = await twNode.compile('@import "tailwindcss";', {
      base: appDir,
      from: path.join(appDir, "globals.css"),
      onDependency: () => {},
    });

    const scanner = new twOxide.Scanner({
      sources: [{ base: srcDir, pattern: "**/*", negated: false }],
    });

    const candidates = scanner.scan();
    const compiledCss = compiler.build(candidates);
    fs.writeFileSync(outPath, compiledCss, "utf8");
  } catch (err) {
    console.warn("Tailwind precompile warning:", err);
  }
}

export default async function config(): Promise<NextConfig> {
  await precompileTailwindCss();

  const nextConfig: NextConfig = {
    reactStrictMode: false,
    cacheComponents: true,
    partialPrefetching: true,
    reactCompiler: false,
  };

  return nextConfig;
}
