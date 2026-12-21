import sys; sys.path.insert(0,'/home/user/oscar-1-editor/tools/cine3d')
src=open('/home/user/oscar-1-editor/tools/cine3d/prueba.py').read().rsplit('globals()[which]',1)[0]
sys.argv=['x','destructor','o','100','4']; exec(src); destructor()
s=bpy.context.scene; s.render.film_transparent=True; s.render.image_settings.color_mode='RGBA'
for o in list(bpy.data.objects):
    m=[x.name.split('.')[0] for x in getattr(o.data,'materials',[]) if x] if o.type=='MESH' else []
    if 'fog' in m or 'luna' in m: bpy.data.objects.remove(o)
render('/tmp/claude-0/s/180036947712/scratchpad/bl/out/mask.png')
