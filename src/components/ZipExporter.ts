import JSZip from 'jszip';

export async function exportSatarkProjectZip(): Promise<void> {
  const zip = new JSZip();

  // 1. package.json
  zip.file(
    'package.json',
    JSON.stringify(
      {
        name: 'satark-website',
        private: true,
        version: '1.2.4',
        type: 'module',
        scripts: {
          dev: 'vite',
          build: 'tsc && vite build',
          preview: 'vite preview',
        },
        dependencies: {
          react: '^19.0.1',
          'react-dom': '^19.0.1',
          three: '^0.174.0',
          '@types/three': '^0.174.0',
          'lucide-react': '^0.546.0',
          motion: '^12.23.24',
          jszip: '^3.10.1',
          '@tailwindcss/vite': '^4.3.3',
          tailwindcss: '^4.3.3',
        },
        devDependencies: {
          typescript: '^7.0.2',
          vite: '^8.3.0',
          '@types/react': '^19.3.0',
          '@types/react-dom': '^19.3.0',
        },
      },
      null,
      2
    )
  );

  // 2. index.html
  zip.file(
    'index.html',
    `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>SATARK — AI-Powered Personal Safety Platform</title>
    <meta name="description" content="Futuristic interactive website for SATARK, an AI-powered personal safety platform." />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Orbitron:wght@600;700;800;900&display=swap" rel="stylesheet" />
  </head>
  <body class="bg-[#030B16] text-[#F5F7FA]">
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>`
  );

  // 3. vite.config.ts
  zip.file(
    'vite.config.ts',
    `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
});`
  );

  // 4. tsconfig.json
  zip.file(
    'tsconfig.json',
    JSON.stringify(
      {
        compilerOptions: {
          target: 'ES2022',
          module: 'ESNext',
          moduleResolution: 'bundler',
          jsx: 'react-jsx',
          strict: true,
          skipLibCheck: true,
        },
        include: ['src'],
      },
      null,
      2
    )
  );

  // 5. README.md
  zip.file(
    'README.md',
    `# PROJECT SATARK — AI-Powered Personal Safety Platform

> "You Are Safer With Awareness"

Developed by:
- **Dirgh Dewa** — Lead Fullstack, AI/ML Work & System Integration (dirghdewa@gmail.com)
- **Ayush Yadav** — Backend Architect & Database Engineer
- **Disha Tomar** — UI/UX Research, Quality Assurance & Documentation

## How to Run Locally

1. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

2. Run development server:
   \`\`\`bash
   npm run dev
   \`\`\`
   Open http://localhost:5173

3. Build for production:
   \`\`\`bash
   npm run build
   \`\`\`
`
  );

  // Generate ZIP blob and trigger browser download
  const blob = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'satark-website-source.zip';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
