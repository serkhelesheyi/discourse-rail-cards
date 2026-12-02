"""Check actual YAML settings against the preserved 0.2.0 data and locales."""
import json
from pathlib import Path
import subprocess
import yaml

ROOT = Path(__file__).resolve().parents[1]
setting = yaml.safe_load((ROOT / "settings.yml").read_text())["hadiths"]
assert setting["type"] == "objects"
properties = setting["schema"]["properties"]
assert setting["schema"]["identifier"] == "source"
assert setting["schema"]["name"] == "حدیث / Hadith"
assert set(properties) == {"id", "enabled", "arabic", "translation", "source", "topicUrl"}
assert properties["arabic"]["textarea"] is True
assert properties["translation"]["textarea"] is True
assert properties["enabled"]["type"] == "boolean"
assert all(properties[key]["required"] is True for key in ["id", "arabic", "source", "enabled"])

original = json.loads(subprocess.check_output([
    "node", "--input-type=module", "-e",
    'import {readFileSync} from "node:fs"; const code = readFileSync("javascripts/discourse/data/hadiths.js", "utf8"); const {default: rows} = await import(`data:text/javascript;base64,${Buffer.from(code).toString("base64")}`); process.stdout.write(JSON.stringify(rows));',
], cwd=ROOT, text=True))
records = setting["default"]
assert len(records) == len(original) == 4
assert all(row["enabled"] is True for row in records)
assert [{k: v for k, v in row.items() if k != "enabled"} for row in records] == original
assert records[-1]["id"] == "0001"
for locale in ("en", "fa_IR"):
    text = yaml.safe_load((ROOT / "locales" / f"{locale}.yml").read_text())[locale]
    metadata = text["theme_metadata"]["settings"]["hadiths"]
    assert metadata["description"].strip()
    fields = metadata["schema"]["properties"]
    assert fields.keys() == properties.keys()
    for field in fields.values():
        assert field["label"].strip() and field["description"].strip()
print("Hadith settings: schema, all 4 original records, and both locale field sets verified.")
