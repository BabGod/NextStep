"""Export tracked source and the full bundled unlazy skill, never browser data."""
from pathlib import Path
import subprocess, zipfile, hashlib, json

root = Path(__file__).resolve().parent.parent
dest = root / 'exports'
dest.mkdir(exist_ok=True)
tracked = subprocess.check_output(['git', 'ls-files', '-z'], cwd=root).decode().split('\0')
tracked = [name for name in tracked if name]
assert tracked and 'dist/index.html' in tracked and 'AGENTS.md' in tracked
files = {}
with zipfile.ZipFile(dest / 'NextStep-source.zip', 'w', zipfile.ZIP_DEFLATED) as archive:
    for name in tracked:
        data = (root / name).read_bytes()
        archive.writestr(name, data)
        files[name] = hashlib.sha256(data).hexdigest()
skill_files = {}
skill = root / '.agents' / 'skills' / 'unlazy'
with zipfile.ZipFile(dest / 'unlazy-skill.zip', 'w', zipfile.ZIP_DEFLATED) as archive:
    for file in sorted(skill.rglob('*')):
        if file.is_file():
            name = file.relative_to(skill).as_posix()
            data = file.read_bytes()
            archive.writestr('unlazy/' + name, data)
            skill_files[name] = hashlib.sha256(data).hexdigest()
for archive_name, expected in [('NextStep-source.zip', files), ('unlazy-skill.zip', {'unlazy/'+k:v for k,v in skill_files.items()})]:
    with zipfile.ZipFile(dest / archive_name) as archive:
        assert archive.testzip() is None
        actual = {name: hashlib.sha256(archive.read(name)).hexdigest() for name in archive.namelist()}
        assert actual == expected
(dest / 'manifest.json').write_text(json.dumps({'source':files,'skill':skill_files}, indent=2)+'\n', encoding='utf8')
print('SOURCE_AND_SKILL_ZIPS_VERIFIED')
