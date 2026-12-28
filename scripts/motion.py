from pathlib import Path
import shutil
for ext in ('js','css'):shutil.copyfile('public/motion.'+ext,'out/motion.'+ext)
for p in Path('out').rglob('*.html'):
 s=p.read_text()
 if '/motion.css' not in s:p.write_text(s.replace('</head>','<link rel="stylesheet" href="/motion.css"><script defer src="/motion.js"></script></head>'))
