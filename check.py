"""Build and verify the browser release, using Python 3 and Node 20+."""
from pathlib import Path
import subprocess, sys
root=Path(__file__).resolve().parent
subprocess.run([sys.executable,'build.py','.'],cwd=root,check=True)
for suite in ['verify','v30','reef','persistence','progression','sky','v32','v33','v34','art34','aura342','catalog342','v343','maps343','ages354','traffic355','origins36','life37','destiny38','dynasty39','characters392','social40','sense41','wound42','squad43','craft44','past45','art46','art47']:
    subprocess.run(['node','qa/'+suite+'.cjs','index.html'],cwd=root,check=True)
