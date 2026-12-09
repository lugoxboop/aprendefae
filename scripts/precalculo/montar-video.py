import os, subprocess, sys
orden_r = ['B0','F1','F2','F5','F3','F4','F6','F7','F8','F9','F10','F11','B1','B2','B3','B4','B5','B6','B7']
deseado = ['B0','B1','B2','B3','B4','B5','B6','B7','F1','F2','F3','F4','F5','F6','F7','F8','F9','F10','F11']
for w in ['320','375']:
    d=f'video-{w}'
    fs=sorted([os.path.join(d,f) for f in os.listdir(d) if f.endswith('.webm')], key=os.path.getmtime)
    assert len(fs)==19
    mapa=dict(zip(orden_r,fs))
    partes=[]
    for i,k in enumerate(deseado):
        out=f'/tmp/pc/parte-{w}-{i:02d}.mp4'
        # rótulo con el nombre de la pieza arriba durante 1.5 s
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i',mapa[k],'-vf',f"scale={int(w)*2}:1400:flags=lanczos,fps=30,drawbox=x=0:y=0:w=iw:h=64:color=black@0.85:t=fill:enable='lt(t,2)',drawtext=text='{k}':x=24:y=14:fontsize=34:fontcolor=white:enable='lt(t,2)'",'-c:v','libx264','-pix_fmt','yuv420p','-crf','23','-preset','veryfast','-an',out],check=True)
        partes.append(out)
    lista=f'/tmp/pc/lista-{w}.txt'
    open(lista,'w').write(''.join(f"file '{p}'\n" for p in partes))
    os.makedirs('/mnt/project-files/precalculo-piloto',exist_ok=True)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',lista,'-c','copy',f'/mnt/project-files/precalculo-piloto/piloto-factorizacion-{w}px.mp4'],check=True)
    print(w,'ok')
