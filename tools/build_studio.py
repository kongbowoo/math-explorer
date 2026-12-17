"""Generate original educational props with Blender. Run: blender -b -t 4 -P tools/build_studio.py
Outputs GLB meshes with UV/material maps and transparent Cycles sprite renders."""
import bpy, math, os, random, sys
from mathutils import Vector
from array import array
OUT=os.path.abspath(os.path.join(os.path.dirname(__file__),'../assets/studio'))
os.makedirs(OUT,exist_ok=True)
random.seed(42)
def rgb(h):
    return tuple(((v/255+0.055)/1.055)**2.4 if v/255>.04045 else v/255/12.92 for v in bytes.fromhex(h))+(1,)
def mat(name, color, rough=.42, metal=0, coat=0, texture=None):
    m=bpy.data.materials.new(name);m.diffuse_color=rgb(color);m.use_nodes=True
    n=m.node_tree.nodes.get('Principled BSDF');n.inputs['Base Color'].default_value=rgb(color);n.inputs['Roughness'].default_value=rough;n.inputs['Metallic'].default_value=metal;n.inputs['Coat Weight'].default_value=coat;n.inputs['Coat Roughness'].default_value=.18
    if texture:
        N=64; pix=array('f');roughpx=array('f');normalpx=array('f')
        base=rgb(color)
        def noise(x,y):return math.sin(x*.76+math.sin(y*.23)*2)*.15+math.sin(x*2.9+y*.1)*.05 if texture=='wood' else math.sin(x*1.71+y*2.03)*.025+math.sin(x*2.7-y*1.02)*.018
        for y in range(N):
            for x in range(N):
                v=noise(x,y)
                pix.extend([max(0,min(1,c*(1+v))) for c in base[:3]]+[1])
                r=max(.08,min(.95,rough+v*.5));roughpx.extend([r,r,r,1])
                dx=(noise(x+1,y)-v)*.7;dy=(noise(x,y+1)-v)*.7
                normalpx.extend([.5+dx,.5+dy,.97,1])
        for kind,pixels in [('albedo',pix),('roughness',roughpx),('normal',normalpx)]:
            im=bpy.data.images.new(name+'_'+kind,width=N,height=N,alpha=True)
            if kind!='albedo':im.colorspace_settings.name='Non-Color'
            im.pixels.foreach_set(pixels);im.update();im.pack()
            it=m.node_tree.nodes.new('ShaderNodeTexImage');it.image=im
            if kind=='albedo':m.node_tree.links.new(it.outputs['Color'],n.inputs['Base Color'])
            elif kind=='roughness':m.node_tree.links.new(it.outputs['Color'],n.inputs['Roughness'])
            else:
                nm=m.node_tree.nodes.new('ShaderNodeNormalMap');nm.inputs['Strength'].default_value=.22;m.node_tree.links.new(it.outputs['Color'],nm.inputs['Color']);m.node_tree.links.new(nm.outputs['Normal'],n.inputs['Normal'])
    return m
def assign(o,m,smooth=True):
    o.data.materials.append(m)
    if smooth:
        for p in o.data.polygons:p.use_smooth=True
    return o
def box(name,loc,dims,m,b=.035):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc);o=bpy.context.object;o.name=name;o.dimensions=dims;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);assign(o,m,False)
    if b:
        v=o.modifiers.new('Precision bevel','BEVEL');v.width=b;v.segments=2
        v=o.modifiers.new('Weighted normals','WEIGHTED_NORMAL');v.keep_sharp=True
    return o
def ell(name,loc,scale,m,seg=24,rings=12):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg,ring_count=rings,location=loc);o=bpy.context.object;o.name=name;o.scale=scale;return assign(o,m)
def cyl(name,loc,r,d,m,axis='Z',r2=None):
    if r2 is None:bpy.ops.mesh.primitive_cylinder_add(vertices=24,radius=r,depth=d,location=loc)
    else:bpy.ops.mesh.primitive_cone_add(vertices=24,radius1=r,radius2=r2,depth=d,location=loc)
    o=bpy.context.object;o.name=name
    if axis=='Y':o.rotation_euler[0]=math.pi/2
    if axis=='X':o.rotation_euler[1]=math.pi/2
    assign(o,m);v=o.modifiers.new('Rounded lip','BEVEL');v.width=min(.015,r*.1,d*.12);v.segments=2;o.modifiers.new('Normals','WEIGHTED_NORMAL')
    return o
def torus(name,loc,major,minor,m,axis='Y'):
    bpy.ops.mesh.primitive_torus_add(major_segments=24,minor_segments=8,location=loc,major_radius=major,minor_radius=minor);o=bpy.context.object;o.name=name
    if axis=='Y':o.rotation_euler[0]=math.pi/2
    return assign(o,m)
def wheel(x,y,z,tire,metal,dark,r=.19):
    torus('Rubber tread',(x,y,z),r*.73,r*.28,tire)
    cyl('Rim',(x,y,z),r*.64,.09,metal,'Y')
    sy=1 if y>0 else -1
    cyl('Hub',(x,y+sy*.06,z),r*.25,.026,dark,'Y')
    for i in range(5):
        a=i*math.tau/5;o=box('Alloy spoke',(x+math.sin(a)*r*.42,y+sy*.066,z+math.cos(a)*r*.42),(r*.14,.019,r*.59),metal,.009);o.rotation_euler[1]=a
def body_shell(name,sections,m):
    # Round car cross sections, in X; each section: x, halfwidth, lower, upper.
    verts=[];faces=[];N=12
    for x,w,lo,hi in sections:
        for j in range(N):
            a=j*math.tau/N
            yy=w*math.sin(a);zz=(lo+hi)/2+(hi-lo)/2*math.cos(a)
            # superellipse soft, flattened sides
            yy=math.copysign(abs(yy/w)**.58*w,yy) if w else 0
            verts.append((x,yy,zz))
    for i in range(len(sections)-1):
        for j in range(N):faces.append((i*N+j,i*N+(j+1)%N,(i+1)*N+(j+1)%N,(i+1)*N+j))
    faces.extend([tuple(range(N-1,-1,-1)),tuple(range((len(sections)-1)*N,len(sections)*N))])
    mesh=bpy.data.meshes.new(name);mesh.from_pydata(verts,[],faces);mesh.update();o=bpy.data.objects.new(name,mesh);bpy.context.collection.objects.link(o);assign(o,m)
    bpy.context.view_layer.objects.active=o;o.select_set(True);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.smart_project();bpy.ops.object.mode_set(mode='OBJECT');o.select_set(False)
    sub=o.modifiers.new('Coachwork smoothing','SUBSURF');sub.levels=1;sub.render_levels=1
    return o
def car(color):
    paint=mat('Body paint',color,.24,.48,.83,'paint');glass=mat('Tinted glazing','35566f',.19,.32,.9);rubber=mat('Tire rubber','202c33',.84,0,0,'rubber');trim=mat('Chrome','c1ccd1',.23,.9);dark=mat('Grille','23323e',.7);lamp=mat('Headlamp','f6dfac',.16,.2,.8);red=mat('Tail lamp','c63532',.2,.22,.6)
    body_shell('Sculpted body',[(-.88,.32,.30,.48),(-.80,.43,.27,.56),(-.63,.45,.25,.60),(.35,.45,.25,.58),(.76,.40,.30,.53),(.89,.31,.33,.46)],paint)
    body_shell('Panoramic cabin',[(-.58,.26,.55,.62),(-.40,.34,.54,.88),(-.27,.35,.55,.97),(.15,.34,.55,.93),(.38,.29,.55,.76),(.51,.25,.53,.59)],glass)
    body_shell('Painted roof',[(-.39,.28,.87,.90),(-.28,.34,.90,.96),(.10,.33,.89,.94),(.24,.27,.83,.88)],paint)
    for y in [-.41,.41]:
        box('Door sill',(-.02,y,.36),(.94,.045,.075),trim,.018)
        box('Door handle',(.01,y*1.04,.56),(.10,.026,.025),trim,.01)
        o=box('Window pillar',(-.10,y*.80,.72),(.04,.032,.35),dark,.012);o.rotation_euler[1]=-.13
        ell('Mirror',(.32,y*1.07,.69),(.085,.07,.045),paint)
        for x in [-.53,.53]:wheel(x,y,.22,rubber,trim,dark,.22)
    for y in [-.25,.25]:
        box('LED headlamp',(.812,y,.49),(.13,.17,.07),lamp,.032)
        box('Tail lens',(-.813,y,.47),(.095,.18,.075),red,.025)
    box('Front grille',(.87,0,.41),(.05,.40,.10),dark,.02);box('Chrome bumper',(.85,0,.32),(.09,.58,.045),trim,.018)
    for j in range(5):box('Grille rib',(.90,(j-2)*.07,.413),(.012,.014,.075),trim,.005)
def bird(rabbit=False):
    fur=mat('Fur' if rabbit else 'Feathers','6ab7a0' if rabbit else '538acb',.64,.0,0,'fur');shade=mat('Accent','287d70' if rabbit else '32598d',.59);cream=mat('Cream','edf3dc',.7);pink=mat('Inner ear','e8a8a2',.65);beak=mat('Beak and feet','e8aa46',.5);black=mat('Eyes','172735',.16);white=mat('Eye highlight','ffffff',.18);red=mat('Comb','d8664c',.52)
    ell('Body',(0,0,.40),(.37,.25,.29),fur)
    ell('Chest',(.18,0,.43),(.24,.21,.24),cream)
    ell('Head',(.26,0,.70),(.24,.19,.22),fur)
    for y in [-.16,.16]:
        ell('Eye',(.40,y,.76),(.041,.036,.047),black);ell('Eye highlight',(.415,y*1.06,.78),(.014,.011,.014),white)
    if rabbit:
        for y in [-.11,.11]:
            o=ell('Tall ear',(.22,y,1.04),(.068,.078,.29),fur);o.rotation_euler[1]=-.12
            o=ell('Ear lining',(.263,y,1.055),(.025,.045,.21),pink);o.rotation_euler[1]=-.12
        ell('Nose',(.48,0,.70),(.043,.054,.036),pink);ell('Cotton tail',(-.35,0,.41),(.145,.14,.14),cream)
        for x in [-.22,.20]:
            for y in [-.14,.14]:
                ell('Leg',(x+y*.36,y,.18),(.10,.079,.15),shade);ell('Paw',(x+.052+y*.36,y,.052),(.145,.079,.055),fur)
    else:
        o=cyl('Beak',(.48,0,.70),.083,.15,beak,'X',.0)
        for i in range(3):ell('Comb',(.16+i*.065,0,.91),(.05,.05,.09),red)
        for y in [-.22,.22]:ell('Wing',(-.04,y,.43),(.25,.07,.14),shade)
        for i in range(3):
            o=ell('Tail feather',(-.32,(i-1)*.07,.57),(.11,.06,.22),shade);o.rotation_euler[1]=-.5
        for y in [-.12,.12]:
            cyl('Leg',(.04+y*.55,y,.14),.031,.23,beak)
            for j in range(3):
                o=ell('Toe',(.11+y*.55,y+(j-1)*.036,.032),(.10,.025,.026),beak);o.rotation_euler[2]=(j-1)*.25
def tree():
    trunk=mat('Bark','9d734e',.9,0,0,'wood');greens=[mat('Leaves '+str(i),c,.68,0,0,'leaf') for i,c in enumerate(['2f8054','4b9f66','72b87b'])]
    cyl('Tapered trunk',(0,0,.40),.09,.80,trunk,'Z',.055)
    for i in range(12):
        a=i*2.399;rad=.17 if i<10 else .04
        ell('Leaf cluster',(math.cos(a)*rad,math.sin(a)*rad,.75+i%3*.16),(.22,.205,.24),greens[i%3],16,10)
def bottle():
    blue=mat('Bottle blue recyclable PET','4389bb',.25,.12,.85,'paint');label=mat('Paper label','e1ede8',.75);rim=mat('Cap','357c9a',.5);dark=mat('Label stripe','135d77',.38)
    pts=[(0,0),(.29,0),(.35,.045),(.36,.15),(.34,.30),(.34,.75),(.35,.85),(.30,.93),(.16,1.07),(.145,1.25),(.17,1.27),(.17,1.30),(0,1.30)]
    v=[];f=[];N=32
    for r,z in pts:
        for i in range(N):a=i*math.tau/N;v.append((r*math.cos(a),r*math.sin(a),z))
    for j in range(len(pts)-1):
        for i in range(N):f.append((j*N+i,j*N+(i+1)%N,(j+1)*N+(i+1)%N,(j+1)*N+i))
    me=bpy.data.meshes.new('Bottle lathed surface');me.from_pydata(v,[],f);o=bpy.data.objects.new('Molded bottle',me);bpy.context.collection.objects.link(o);assign(o,blue)
    cyl('Paper wrap',(0,0,.54),.351,.27,label);cyl('Printed band',(0,0,.59),.353,.045,dark);cyl('Screw cap',(0,0,1.31),.18,.13,rim)
    for i in range(16):a=i*math.tau/16;box('Cap rib',(.18*math.cos(a),.18*math.sin(a),1.31),(.018,.018,.09),rim,.003)
def crate(wood):
    m=mat('Timber' if wood else 'Cardboard','b1895f' if wood else '91b8aa',.84,0,0,'wood' if wood else 'paper');trim=mat('Slats' if wood else 'Tape','8b6343' if wood else 'dce5c9',.78,0,0,'wood' if wood else None)
    w,h,d=(1.9,.75,1.08) if wood else (.82,.60,.85)
    box('Crate body',(0,0,h/2),(w,d,h),m,.035)
    if wood:
        for y in [-d*.51,d*.51]:
            for x in [-w*.43,w*.43]:box('Side reinforcement',(x,y,h/2),(.13,.035,h*.96),trim,.01)
            for j in [1,2]:box('Plank seam',(0,y,j*h/3),(w*.91,.018,.018),trim,.003)
        for x in [-w*.43,w*.43]:box('Top batten',(x,0,h),(.14,d,.045),trim,.012)
    else:
        box('Packing tape',(0,0,h+.005),(w*.19,d,.015),trim,.004)
        box('Paper label',(0,-d*.505,h*.60),(w*.43,.012,h*.27),trim,.005)
def train():
    paint=mat('Train enamel','3677b1',.28,.44,.83,'paint');glass=mat('Window glass','9bc1d8',.17,.40,.9);rubber=mat('Wheel','233039',.75);metal=mat('Brushed steel','c4cbd1',.31,.85);gold=mat('Stripe','e9b758',.46)
    for i in range(3):
        x=-i*.94
        box('Carriage',(x,0,.61),(.87,.87,.53),paint,.092);box('Curved roof',(x,0,.91),(.88,.81,.15),metal,.055);box('Belt line',(x,0,.46),(.86,.89,.055),gold,.012)
        for y in [-.44,.44]:
            for j in [-.25,0,.25]:box('Passenger window',(x+j,y,.69),(.18,.027,.18),glass,.022)
            for dx in [-.27,.27]:wheel(x+dx,y*.79,.24,rubber,metal,rubber,.123)
        if i<2:box('Coupler',(x-.47,0,.39),(.12,.39,.12),rubber,.015)
    box('Cab nose',(.43,0,.61),(.24,.80,.50),paint,.09);box('Cab windshield',(.555,0,.75),(.03,.55,.22),glass,.035)
    for y in [-.25,.25]:box('Train headlamp',(.558,y,.48),(.035,.10,.05),gold,.016)
def clear():
    bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
    for m in list(bpy.data.materials):
        if m.users==0:bpy.data.materials.remove(m)
def point_at(obj,p):obj.rotation_euler=(Vector(p)-obj.location).to_track_quat('-Z','Y').to_euler()
def studio_render(name,objs):
    scene=bpy.context.scene;scene.render.engine='CYCLES';scene.cycles.samples=144;scene.cycles.use_denoising=False
    scene.render.resolution_x=600;scene.render.resolution_y=450;scene.render.resolution_percentage=100;scene.render.film_transparent=True
    scene.render.image_settings.file_format='PNG';scene.render.image_settings.color_mode='RGBA'
    scene.world.color=(.32,.32,.32);scene.view_settings.view_transform='AgX'
    coords=[o.matrix_world@Vector(c) for o in objs for c in o.bound_box]
    lo=Vector([min(v[i] for v in coords) for i in range(3)]);hi=Vector([max(v[i] for v in coords) for i in range(3)]);center=(lo+hi)*.5
    bpy.ops.object.camera_add(location=center+Vector((2.7,-8,6)));cam=bpy.context.object;point_at(cam,center);cam.data.type='ORTHO';cam.data.ortho_scale=max((hi.x-lo.x+(.32*(hi.y-lo.y)))*1.19,(hi.z-lo.z+(.65*(hi.y-lo.y))+.2*(hi.x-lo.x))*1.42);scene.camera=cam
    for loc,power,size,col in [((-3,-4,6),420,5,(1,.90,.79)),((4,-2,4),260,4,(.82,.92,1)),((1,4,5),470,3,(.88,.96,1))]:
        bpy.ops.object.light_add(type='AREA',location=center+Vector(loc));o=bpy.context.object;o.data.energy=power;o.data.shape='DISK';o.data.size=size;o.data.color=col;point_at(o,center)
    scene.render.filepath=os.path.join(OUT,name+'.png');bpy.ops.render.render(write_still=True)
    # Record sprite world-space bounds matching the orthographic projection.
    return cam.data.ortho_scale,center.z
jobs={'car-blue':lambda:car('3977bd'),'car-green':lambda:car('159b84'),'chicken':lambda:bird(False),'rabbit':lambda:bird(True),'tree':tree,'bottle':bottle,'wood-crate':lambda:crate(True),'paper-crate':lambda:crate(False),'train':train}
import json
meta={}
for name,fn in jobs.items():
    clear();fn();bpy.context.view_layer.update();objs=[o for o in bpy.context.scene.objects if o.type=='MESH']
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs:o.select_set(True)
    if name!='car-green':bpy.ops.export_scene.gltf(filepath=os.path.join(OUT,name+'.glb'),export_format='GLB',use_selection=True,export_apply=True,export_texcoords=True,export_normals=True,export_materials='EXPORT')
    width,z=studio_render(name,objs);meta[name]={'width':width,'height':width*450/600,'centerY':z}
    print('STUDIO_DONE',name,flush=True)
with open(os.path.join(OUT,'sprites.json'),'w') as f:json.dump(meta,f)
