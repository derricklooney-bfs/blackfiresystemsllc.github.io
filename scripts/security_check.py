#!/usr/bin/env python3
"""Validate and optionally stage the exact public files. Standard library only."""
import argparse, base64, hashlib, re, shutil
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
from datetime import datetime, timezone

ROOT=Path(__file__).resolve().parent.parent
PAGES="index.html products.html rulithane.html tour.html quick-tour.html research.html government.html about.html contact.html 404.html".split()
CSS="styles.css corporate.css product.css tour.css app-tour.css".split()
JS="site.js product.js tour-data.js tour.js quick-tour.js".split()
PUBLIC=set(PAGES+CSS+JS+["logo.png","assets/mission-lab.jpg","assets/research-lab.jpg","CNAME","robots.txt","sitemap.xml",".well-known/security.txt"])
CSP="default-src 'none'; script-src 'self'; script-src-attr 'none'; style-src 'self'; style-src-attr 'none'; img-src 'self'; font-src 'none'; connect-src 'none'; media-src 'none'; object-src 'none'; frame-src 'none'; child-src 'none'; worker-src 'none'; manifest-src 'none'; base-uri 'none'; form-action 'none'"
DOMAIN="blackfiresystemsllc.com"
CONTACT="derrick.looney@blackfiresystemsllc.com"
def check(ok,msg):
    if not ok: raise ValueError(msg)
def safe_path(relative):
    p=ROOT
    for part in Path(relative).parts:
        p=p/part
        check(not p.is_symlink(),f"symlink denied: {relative}")
    check(p.is_file(),f"missing public file: {relative}")
    return p
def integrity(relative):
    return "sha384-"+base64.b64encode(hashlib.sha384(safe_path(relative).read_bytes()).digest()).decode()
def local_path(url,page):
    u=urlsplit(url)
    check(not u.scheme and not u.netloc and not u.query and "\\" not in url,f"{page}: disallowed local URL: {url}")
    p=unquote(u.path).lstrip("/") if u.path else page
    p=p or "index.html"
    check(p in PUBLIC,f"{page}: unlisted/missing URL: {url}")
    return p,unquote(u.fragment)
def refresh():
    # Explicit maintenance only: CI checks hashes, never rewrites them.
    for file in PAGES:
        p=safe_path(file); txt=p.read_text(encoding="utf-8")
        def tag(m):
            old=m.group(0)
            attrs=dict(re.findall(r'([\w-]+)="([^"]*)"',old))
            url=attrs.get("src") if old.startswith("<script") else attrs.get("href") if attrs.get("rel")=="stylesheet" else None
            if not url:return old
            path,_=local_path(url,file)
            old=re.sub(r'\s+integrity="[^"]*"', "",old)
            return old[:-1]+' integrity="'+integrity(path)+'">'
        txt=re.sub(r'<(?:script|link)\b[^>]*>',tag,txt)
        p.write_text(txt,encoding="utf-8")
class Page(HTMLParser):
    def __init__(self,name):
        super().__init__(convert_charrefs=True)
        self.name=name;self.ids=set();self.refs=[];self.csp=0;self.referrer=0;self.subresources=0
    def handle_starttag(self,tag,pairs):
        check(len(dict(pairs))==len(pairs),f"{self.name}: duplicate attributes")
        a=dict(pairs)
        check(tag not in {"base","form","iframe","frame","object","embed","applet","style","portal","video","audio","svg","math"},f"{self.name}: prohibited tag {tag}")
        check(not any(k.startswith("on") or k in {"style","srcdoc","srcset","ping","action","formaction"} for k in a),f"{self.name}: forbidden attribute")
        if "id" in a:
            check(a["id"] not in self.ids,f"{self.name}: duplicate ID {a['id']}");self.ids.add(a["id"])
        if tag=="meta":
            if "http-equiv" in a:
                check(a["http-equiv"].lower()=="content-security-policy" and a.get("content")==CSP,f"{self.name}: missing/incorrect CSP")
                check(self.subresources==0,f"{self.name}: late CSP");self.csp+=1
            if a.get("name")=="referrer":
                check(a.get("content")=="no-referrer" and self.subresources==0,f"{self.name}: wrong/late referrer");self.referrer+=1
            return
        if tag=="script":
            check("src" in a and a.get("src") and "defer" in a,f"{self.name}: inline/non-deferred script")
        for attr in ("src","href"):
            url=a.get(attr)
            if url is None:continue
            if tag=="a" and url.startswith("mailto:"):
                u=urlsplit(url)
                check(u.path==CONTACT and (not u.query or re.fullmatch(r"subject=[A-Za-z0-9% .&_-]+",u.query)) and not any(c in unquote(url) for c in "\r\n"),f"{self.name}: invalid mail link")
                continue
            if tag=="link" and a.get("rel")=="canonical":
                u=urlsplit(url);check(u.scheme=="https" and u.netloc==DOMAIN and not u.query and not u.fragment,f"{self.name}: invalid canonical")
                continue
            path,fragment=local_path(url,self.name);self.refs.append((path,fragment))
            if tag in {"script","link","img"}:
                self.subresources+=1
                check(self.csp==1 and self.referrer==1,f"{self.name}: security meta must precede resources")
            if tag=="script" or tag=="link" and a.get("rel")=="stylesheet":
                check(path in (JS if tag=="script" else CSS),f"{self.name}: unexpected script/style")
                check(a.get("integrity")==integrity(path),f"{self.name}: integrity mismatch for {path}")
            if tag=="link":check(a.get("rel") in {"stylesheet","icon"},f"{self.name}: unexpected link relation")
            if tag=="img":check(path.endswith((".jpg",".png")),f"{self.name}: unexpected image")
    def handle_startendtag(self,tag,attrs):self.handle_starttag(tag,attrs)
def validate():
    for path in PUBLIC:safe_path(path)
    parsers={}
    for file in PAGES:
        txt=safe_path(file).read_text(encoding="utf-8")
        parser=Page(file);parser.feed(txt);parser.close()
        check(parser.csp==1 and parser.referrer==1,f"{file}: security metadata missing/duplicate")
        # Reject inline script content, including content accompanying external scripts.
        for body in re.findall(r"<script\b[^>]*>(.*?)</script\s*>",txt,re.I|re.S):check(not body.strip(),f"{file}: inline script text")
        parsers[file]=parser
    for file,p in parsers.items():
        for target,fragment in p.refs:
            if fragment and target in parsers:check(fragment in parsers[target].ids,f"{file}: broken fragment {target}#{fragment}")
    for file in CSS:
        css=safe_path(file).read_text(encoding="utf-8")
        check(not re.search(r"@import\b",css,re.I),f"{file}: CSS @import denied")
        for url in re.findall(r"url\(\s*[\"']?([^\"'\s)]+)",css,re.I):
            target,_=local_path(url,file);check(target.endswith((".jpg",".png")),f"{file}: unexpected CSS asset")
    check(safe_path("CNAME").read_text().strip()==DOMAIN,"CNAME mismatch")
    sec=safe_path(".well-known/security.txt").read_text()
    check("Contact: mailto:"+CONTACT in sec,"security.txt contact missing")
    expiry=re.search(r"^Expires: (.+)$",sec,re.M)
    check(expiry is not None,"security.txt expiry missing")
    date=datetime.fromisoformat(expiry.group(1).replace("Z","+00:00"))
    check(date>datetime.now(timezone.utc),"security.txt expired; update reviewed contact and expiry")
    print(f"PASS: {len(PAGES)} pages, CSP/referrer, SRI, local links, CSS assets, {len(PUBLIC)} allowlisted public files")
def stage(dest):
    check(not dest.exists() and not dest.is_symlink(),"stage output must be a new directory")
    dest.mkdir(parents=True)
    for name in sorted(PUBLIC):
        target=dest/name;target.parent.mkdir(parents=True,exist_ok=True)
        shutil.copyfile(safe_path(name),target)
    actual={str(x.relative_to(dest)) for x in dest.rglob("*") if x.is_file()}
    check(actual==PUBLIC,"stage file mismatch")
    print(f"PASS: staged {len(actual)} files, no unlisted repository files")
if __name__=="__main__":
    a=argparse.ArgumentParser();a.add_argument("--refresh-integrity",action="store_true");a.add_argument("--stage",type=Path);args=a.parse_args()
    if args.refresh_integrity:refresh()
    validate()
    if args.stage:stage(args.stage)
