import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';

/** Create a temp file with the given content and return its absolute path. */
export function createTempFile(name: string, content: string): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pw-framework-'));
  const filePath = path.join(dir, name);
  fs.writeFileSync(filePath, content, 'utf8');
  return filePath;
}

/** Absolute path to the project's `downloads/` directory (created on demand). */
export function getDownloadPath(): string {
  const dir = path.resolve(process.cwd(), 'downloads');
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  return dir;
}

/** Remove every file in the project's downloads directory. */
export function cleanDownloads(): void {
  const dir = getDownloadPath();
  for (const entry of fs.readdirSync(dir)) {
    const full = path.join(dir, entry);
    try {
      const stat = fs.statSync(full);
      if (stat.isFile()) fs.unlinkSync(full);
      else fs.rmSync(full, { recursive: true, force: true });
    } catch {
      // best effort — ignore individual delete errors
    }
  }
}
