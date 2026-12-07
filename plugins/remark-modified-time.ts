import { execSync } from 'node:child_process';

interface RemarkFile {
  history: string[];
  data: {
    astro: {
      frontmatter: Record<string, unknown>;
    };
  };
}

export function remarkModifiedTime() {
  return function (_tree: unknown, file: RemarkFile) {
    const filepath = file.history[0];
    if (!filepath) return;
    try {
      const result = execSync(`git log -1 --pretty="format:%cI" "${filepath}"`);
      file.data.astro.frontmatter.lastModified = result.toString();
    } catch {
      // Ignore untracked files or environments without git history.
    }
  };
}
