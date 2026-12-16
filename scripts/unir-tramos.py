"""Une los tramos de una captura de página completa (salida.tramo-NN.png → salida.png)."""
import sys, glob
from PIL import Image
for out in sys.argv[1:]:
    parts = sorted(glob.glob(out.replace('.png', '.tramo-*.png')))
    ims = [Image.open(p) for p in parts]
    W = ims[0].width; H = sum(i.height for i in ims)
    full = Image.new('RGB', (W, H))
    y = 0
    for i in ims:
        full.paste(i, (0, y)); y += i.height
    full.save(out)
    for p in parts:
        import os; os.remove(p)
    print(out, W, H)
