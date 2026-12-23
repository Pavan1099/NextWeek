# mksec.sh <part dir> <section js> S1 S2 ...
P=$1; JS=$2; shift 2
for s in "$@"; do d=$P/sec/$s; mkdir -p $d; for f in common.js kit.js kino.js chin1.js $JS logo.png fonts; do ln -sfn /root/lf/common/$f $d/$f; done
  ln -sfn $P/media $d/media; ln -sfn $P/timeline.json $d/timeline.json
  cat > $d/index.html <<H
<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;background:#000;overflow:hidden}canvas{display:block}</style></head><body>
<script type="module">
import { loadTimeline, boot } from './common.js';
import { drawSection } from './$JS';
window.IMGS = await (await fetch('media/imgs.json')).json();
const tl = await loadTimeline(); const sec = tl.sections.find(s => s.id === '$s');
window.SEC = sec; window.DUR = +(sec.t1 - sec.t0).toFixed(4);
boot(drawSection); window.READY = true;
</script></body></html>
H
done
