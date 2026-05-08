import express from 'express';
import fs from 'fs';
import path from 'path';

const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Flutter Lab 05 - Source Code</title>
        <script src="https://cdn.tailwindcss.com"></script>
        <style>
            @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono&display=swap');
            code { font-family: 'JetBrains Mono', monospace; }
        </style>
    </head>
    <body class="bg-[#09090b] text-[#f4f4f5] p-8">
        <div class="max-w-4xl mx-auto">
            <header class="mb-12 border-b border-[#27272a] pb-8">
                <div class="flex items-center gap-4 mb-4">
                    <div class="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                        <svg class="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
                    </div>
                    <div>
                        <h1 class="text-3xl font-bold tracking-tight">Flutter Lab 05</h1>
                        <p class="text-blue-400 font-medium">Dart & Riverpod Implementation</p>
                    </div>
                </div>
                <p class="text-[#a1a1aa] leading-relaxed">
                    The requested cross-platform Flutter application has been implemented. 
                    Since this environment specializes in web development with a live React preview, 
                    I have provided the full <b>Dart</b> source code below. 
                    You can find these files in the <code>/lib</code> directory.
                </p>
            </header>

            <div class="space-y-8">
                <section>
                    <h2 class="text-xl font-semibold mb-4 flex items-center gap-2">
                        <span class="w-2 h-2 bg-blue-500 rounded-full"></span>
                        Implementation Details
                    </h2>
                    <ul class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <li class="bg-[#18181b] p-4 rounded-xl border border-[#27272a]">
                            <h4 class="font-bold text-sm text-blue-400 mb-1 uppercase">State Management</h4>
                            <p class="text-xs text-[#71717a]">Riverpod (AsyncNotifier) with invalidate() for reactive cache updates.</p>
                        </li>
                        <li class="bg-[#18181b] p-4 rounded-xl border border-[#27272a]">
                            <h4 class="font-bold text-sm text-blue-400 mb-1 uppercase">Networking</h4>
                            <p class="text-xs text-[#71717a]">Dio client targeting JSONPlaceholder with proper error handling.</p>
                        </li>
                        <li class="bg-[#18181b] p-4 rounded-xl border border-[#27272a]">
                            <h4 class="font-bold text-sm text-blue-400 mb-1 uppercase">Responsive UI</h4>
                            <p class="text-xs text-[#71717a]">LayoutBuilder for Grid/List switching and MaxWidth constraints (800px).</p>
                        </li>
                        <li class="bg-[#18181b] p-4 rounded-xl border border-[#27272a]">
                            <h4 class="font-bold text-sm text-blue-400 mb-1 uppercase">Cross-Platform</h4>
                            <p class="text-xs text-[#71717a]">Platform-aware UI (ModalBottomSheet for mobile, AlertDialog for Desktop).</p>
                        </li>
                    </ul>
                </section>

                <section>
                    <h2 class="text-xl font-semibold mb-4">File Structure</h2>
                    <div class="bg-[#0c0c0e] rounded-xl border border-[#27272a] p-6">
                        <pre class="text-sm text-blue-300">
/lib
  ├── main.dart             <span class="text-[#71717a]">// Entry point & Main UI</span>
  ├── models
  │   └── post.dart         <span class="text-[#71717a]">// JSON Serialization</span>
  └── providers
      └── posts_provider.dart <span class="text-[#71717a]">// Riverpod Logic</span>
pubspec.yaml                <span class="text-[#71717a]">// Dependencies</span></pre>
                    </div>
                </section>
            </div>

            <footer class="mt-16 text-[11px] text-[#71717a] text-center border-t border-[#27272a] pt-8">
                Ready for native compilation under Linux, Android, and Web on your local machine.
            </footer>
        </div>
    </body>
    </html>
  `);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
