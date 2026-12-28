#!/usr/bin/env python3
"""Regression for cache-safe immutable assets. Temporary files only."""
from pathlib import Path
from tempfile import TemporaryDirectory
import json
import shutil
import subprocess

ROOT=Path(__file__).resolve().parent.parent
with TemporaryDirectory() as temp:
    base=Path(temp)
    clone=base/"release"
    shutil.copytree(ROOT,clone,ignore=shutil.ignore_patterns(".git",".env*","*.zip","node_modules","__pycache__","dist","_site"))
    manifest=json.loads((clone/"asset-release.json").read_text(encoding="utf-8"))
    old=manifest["current"]["app-tour.css"]
    old_bytes=(clone/old).read_bytes()
    source=clone/"app-tour.css"
    source.write_bytes(source.read_bytes()+b"\r\n/* SYNTHETIC CACHE REGRESSION */\r\n")
    def check(*args):
        return subprocess.run(["python3",str(clone/"scripts/security_check.py"),*args],capture_output=True,text=True)
    assert check().returncode!=0, "unrefreshed source should fail validation"
    result=check("--refresh-integrity","--stage",str(base/"staged"))
    assert result.returncode==0,result.stderr
    current=json.loads((clone/"asset-release.json").read_text(encoding="utf-8"))
    assert old!=current["current"]["app-tour.css"]
    assert old in current["retained"]
    assert (base/"staged"/old).read_bytes()==old_bytes
    assert current["current"]["app-tour.css"] in (base/"staged"/"tour.html").read_text(encoding="utf-8")
    assert b"\r\n" not in source.read_bytes()
    assert not (base/"staged"/"asset-release.json").exists()
    (clone/old).write_bytes(old_bytes+b"tampered")
    assert check().returncode!=0, "tampered retained asset should fail validation"
    print("PASS: stale source rejected, new URL on refresh, previous URL retained, CRLF normalized, tamper rejected.")
