import re, base64, mimetypes
from pathlib import Path
def uri(path, mime=None):
    file = Path(path)
    return 'data:'+(mime or mimetypes.guess_type(path)[0])+';base64,'+base64.b64encode(file.read_bytes()).decode()
def script(m):
    src=Path(m[1]).read_text()
    src=re.sub(r"'(assets/(?:audio|images)/[^']+\.(?:ogg|mp3|png))'",lambda match: "'"+uri(match[1])+"'",src)
    if m[1]=='audio.js':
        src=src.replace("if (location.protocol === 'file:') el.volume", "if (location.protocol === 'file:' && !track.url.startsWith('data:')) el.volume")
        src=src.replace("&& location.protocol !== 'file:'", "&& track.url.startsWith('data:')")
    assert "</script" not in src.lower()
    scripts.append("<script>"+src+"</script>")
    return ""
scripts=[]
page=Path('index.html').read_text().replace('cycle/mark.svg',uri('cycle/mark.svg'))
page=re.sub('<script defer src="([^"?]+)\\?[^"]+"></script>',script,page)
page=re.sub('<link rel="stylesheet" href="([^"?]+)\\?[^"]+">',lambda m:'<style>'+Path(m[1]).read_text()+'</style>',page)
page=page.replace("</body>","\n".join(scripts)+"</body>")
Path('../The-Room-Remembers.html').write_text(page)
