"""Replace a prototype head with a UV-painted volumetric head; preserve its rig/clips."""
import base64,json,struct,math
from pathlib import Path
import numpy as np
import trimesh
import logging
logging.getLogger('trimesh').setLevel(logging.ERROR)
import sys
ID=sys.argv[1] if len(sys.argv)>1 else 'nox'
assert ID in ('nox','gonzalo','marouwa')

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'outputs/personnages-v2'
j=json.loads((ROOT/'work/nox-current.gltf').read_text())
buf=bytearray(base64.b64decode(j['buffers'][0]['uri'].split(',')[1]))
def block(b,target=None):
 while len(buf)%4:buf.append(0)
 v={'buffer':0,'byteOffset':len(buf),'byteLength':len(b)}
 if target:v['target']=target
 j['bufferViews'].append(v);buf.extend(b);return len(j['bufferViews'])-1
def acc(a,kind,ctype=5126,target=34962):
 a=np.asarray(a,dtype=np.float32 if ctype==5126 else np.uint32)
 q={'bufferView':block(a.tobytes(),target),'componentType':ctype,'count':len(a),'type':kind}
 if kind=='VEC3':q.update(min=a.min(axis=0).tolist(),max=a.max(axis=0).tolist())
 j['accessors'].append(q);return len(j['accessors'])-1
def material(name,col,unlit=False,texture=None):
 rgb=[int(col[i:i+2],16)/255 for i in (1,3,5)]
 rgb=[v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4 for v in rgb]
 p={'baseColorFactor':rgb+[1],'roughnessFactor':1,'metallicFactor':0}
 if texture is not None:p={'baseColorFactor':[1,1,1,1],'baseColorTexture':{'index':texture},'roughnessFactor':1,'metallicFactor':0}
 m={'name':name,'pbrMetallicRoughness':p}
 if unlit:m['extensions']={'KHR_materials_unlit':{}}
 j['materials'].append(m);return len(j['materials'])-1
def node_mesh(name,vertices,faces,mat,parent,uv=None,normals=None):
 a=np.array(vertices,dtype=float);f=np.array(faces,dtype=np.uint32)
 if normals is None:normals=trimesh.Trimesh(a,f,process=False).vertex_normals
 attrs={'POSITION':acc(a,'VEC3'),'NORMAL':acc(normals,'VEC3')}
 if uv is not None:attrs['TEXCOORD_0']=acc(uv,'VEC2')
 prim={'attributes':attrs,'indices':acc(f.reshape(-1),'SCALAR',5125,34963),'material':mat,'mode':4}
 j['meshes'].append({'name':name,'primitives':[prim]})
 j['nodes'].append({'name':name,'mesh':len(j['meshes'])-1})
 j['nodes'][parent].setdefault('children',[]).append(len(j['nodes'])-1)
 return len(j['nodes'])-1
def mesh(name,m,mat,parent):return node_mesh(name,m.vertices,m.faces,mat,parent,normals=m.vertex_normals)
def ball(name,xyz,scale,mat,parent,sub=2):
 m=trimesh.creation.icosphere(subdivisions=sub);m.apply_scale(scale);m.apply_translation(xyz);return mesh(name,m,mat,parent)
def box(name,xyz,size,mat,parent,angle=0):
 m=trimesh.creation.box(size)
 if angle:m.apply_transform(trimesh.transformations.rotation_matrix(angle,[0,0,1]))
 m.apply_translation(xyz);return mesh(name,m,mat,parent)

j.setdefault('images',[]);j.setdefault('textures',[]);j.setdefault('samplers',[])
j['samplers'].append({'magFilter':9729,'minFilter':9987,'wrapS':33071,'wrapT':33071})
j['images'].append({'name':ID+' artwork face','mimeType':'image/png','bufferView':block((OUT/('textures/'+ID+'-face.png')).read_bytes())})
j['textures'].append({'source':len(j['images'])-1,'sampler':len(j['samplers'])-1})
j.setdefault('extensionsUsed',[])
if 'KHR_materials_unlit' not in j['extensionsUsed']:j['extensionsUsed'].append('KHR_materials_unlit')
SKIN='#bf865e' if ID=='marouwa' else '#e7ac78'
HC='#332720' if ID=='marouwa' else '#42312b' if ID=='gonzalo' else '#292725'
face_mat=material('Artwork_'+ID+'_Face',SKIN,True,len(j['textures'])-1)
skin=material('Artwork_Skin',SKIN,True);hair=material('Hair',HC);highlight=material('Hair_Lit','#705047' if ID=='gonzalo' else '#48433a')
ivory=material('Nox_Ivory','#e8d9b8');olive=material('Nox_Green','#495d35');ink=material('Nox_Ink','#232a25');gold=material('Nox_Goggles','#b89952');lens=material('Nox_Lens','#544d35');coral=material('Nox_Coral','#e47756')
head=next(i for i,n in enumerate(j['nodes']) if n.get('name')=='Head')
j['nodes'][head].pop('mesh',None);j['nodes'][head]['children']=[]
ys=[0,.018,.042,.075,.115,.155,.195,.23,.26,.282]
rx=[.013,.044,.077,.102,.12,.128,.126,.112,.079,.004]
rz=[.01,.026,.045,.066,.083,.093,.092,.084,.063,.004]
for front in (True,False):
 V=[];UV=[];F=[];segments=32
 for y,xr,zr in zip(ys,rx,rz):
  for k in range(segments+1):
   t=-math.pi/2+k/segments*math.pi+(0 if front else math.pi)
   x=xr*math.sin(t);z=.015+zr*math.cos(t)
   # Small real nose and brows; avoid the original sphere-with-box-eyes.
   if front:z+=.035*math.exp(-((y-.112)/.025)**2)*math.exp(-(t/.21)**2)
   V.append([x,y,z]);UV.append([.5+x/.266,1-y/.282])
 for row in range(len(ys)-1):
  for k in range(segments):
   a=row*(segments+1)+k;b=a+1;c=a+segments+1;d=c+1
   F.extend([[a,b,c],[b,d,c]])
 # glTF texture origin is top-left; artwork y must map upward on the mesh.
 node_mesh('ArtworkFace' if front else 'HeadBack',V,F,face_mat if front else skin,head,UV if front else None)
for side in (-1,1):
 ball('Ear', [side*.129,.141,.003],[.022,.035,.017],skin,head)
 ball('EarInset',[side*.142,.14,.012],[.004,.017,.007],material('EarShade','#bd835d',True),head,1)

# Hair uses broad tapered curved locks with an explicit ridge, not scattered cones.
def lock(name,points,widths,mat=hair):
 V=[];F=[]
 for i,(p,w) in enumerate(zip(points,widths)):
  p=np.array(p);d=np.array(points[min(i+1,len(points)-1)])-np.array(points[max(0,i-1)])
  side=np.cross(d,[0,0,1]);side/=np.linalg.norm(side)+1e-8
  for off in (-1,0,1):V.append((p+side*w*off+np.array([0,0,.009 if off==0 else -.003])).tolist())
 for i in range(len(points)-1):
  a=i*3;b=a+3;F.extend([[a,b,a+1],[a+1,b,b+1],[a+1,b+1,a+2],[a+2,b+1,b+2]])
 node_mesh(name,V,F,mat,head)
 # Back of the lock has volume and a dark edge.
 V2=[[x,y,z-.012] for x,y,z in V];F2=[[a,c,b] for a,b,c in F]
 node_mesh(name+'Back',V2,F2,hair,head)
cap=trimesh.creation.uv_sphere(count=[16,24]);cap.apply_scale([.142,.128,.108]);cap.apply_translation([0,.228,.003]);mesh('HairCrown',cap,hair,head)
locks=[
 ([[-.02,.315,.04],[-.09,.33,.06],[-.174,.3,.04]],[.05,.05,0]),
 ([[.025,.322,.03],[.09,.338,.035],[.15,.348,-.015]],[.052,.045,0]),
 ([[.045,.305,.078],[.115,.29,.097],[.18,.266,.045]],[.045,.04,0]),
 ([[.055,.282,.097],[.125,.255,.11],[.17,.23,.055]],[.045,.04,0]),
 ([[-.015,.3,.1],[-.065,.271,.126],[-.123,.233,.125]],[.048,.042,0]),
 ([[.035,.291,.102],[.035,.255,.135],[-.035,.211,.135]],[.044,.034,0]),
 ([[-.06,.285,.087],[-.121,.258,.107],[-.171,.225,.06]],[.044,.04,0]),
 ([[-.105,.247,.057],[-.149,.204,.049],[-.162,.166,.003]],[.034,.028,0]),
 ([[.105,.25,.045],[.144,.2,.04],[.155,.162,-.01]],[.033,.026,0]),
 ([[-.1,.204,-.025],[-.147,.17,-.035],[-.159,.135,-.025]],[.03,.026,0]),
 ([[.105,.202,-.025],[.145,.168,-.035],[.158,.139,-.04]],[.03,.026,0])]
if ID=='gonzalo':
 # Sweep the front towards the right as in his approved artwork.
 locks[4]=([[-.05,.306,.09],[.025,.275,.126],[.078,.207,.128]],[.05,.04,0])
 locks[5]=([[-.08,.29,.097],[-.03,.257,.136],[.002,.214,.137]],[.04,.032,0])
for i,(p,w) in enumerate(locks):
 if ID!='marouwa':lock('HairLock_%02d'%i,p,w,highlight if i in (1,4) else hair)
# Back locks, visible on a genuine turn-around.
for i in range(7 if ID!='marouwa' else 0):
 a=(i/6-.5)*math.pi
 p0=[math.sin(a)*.1,.275,-.07-math.cos(a)*.03]
 p1=[math.sin(a)*.13,.205,-.085-math.cos(a)*.026]
 p2=[math.sin(a)*.14,.135+(i%2)*.02,-.075-math.cos(a)*.02]
 lock('NapeLock_%02d'%i,[p0,p1,p2],[.035,.034,0])

# Nox's recognizable goggles sit ON the crown and follow the animated head.
if ID=='nox':
 for side in (-1,1):
  ball('GoggleRim',[side*.062,.29,.104],[.052,.032,.019],gold,head)
  ball('GoggleGlass',[side*.062,.291,.12],[.039,.021,.006],lens,head)
  ball('GoggleGlint',[side*.062-.01,.298,.126],[.012,.003,.0015],ivory,head,1)
 box('GoggleBridge',[0,.29,.115],[.029,.012,.014],gold,head)
 box('GoggleStrap',[0,.284,-.085],[.235,.023,.02],ink,head)
if ID=='marouwa':
 cloth=material('Marouwa_Scarf','#79794d')
 ball('Turban',[0,.256,0],[.151,.064,.115],cloth,head)
 ball('TurbanKnot',[.02,.311,.078],[.034,.029,.025],cloth,head)
 for i in range(15):
  a=i*2.399;y=.355+((i*7)%11)/11*.105;r=.065*math.sqrt(max(.05,1-((y-.4)/.08)**2))
  ball('HighCurl_%02d'%i,[math.sin(a)*r,y,-.015+math.cos(a)*r],[.042,.042,.037],hair,head,1)
 # Scarf ends and two deliberate framing curls are actual meshes.
 lock('ScarfTail',[[.04,.305,.04],[.13,.287,.04],[.177,.23,.025]],[.022,.032,0],cloth)
 lock('ScarfIvoryEdge',[[.051,.306,.053],[.13,.278,.053],[.17,.239,.04]],[.005,.006,0],ivory)
 for side in (-1,1):
  lock('TempleCurl',[[side*.10,.245,.09],[side*.135,.203,.085],[side*.105,.166,.09],[side*.137,.119,.078]],[.013,.014,.012,0])

# Keep original body and animation hierarchy; add only identity accessories.
chest=next(i for i,n in enumerate(j['nodes']) if n.get('name')=='Chest')
hips=next(i for i,n in enumerate(j['nodes']) if n.get('name')=='Hips')
if ID=='nox':
 box('Radio',[-.118,.08,.096],[.045,.072,.028],ink,chest)
 box('RadioAntenna',[-.13,.13,.094],[.005,.06,.005],ink,chest)
 box('RadioLight',[-.118,.096,.112],[.018,.006,.003],coral,chest)
else:
 box('PenClip',[.09,.07,.111],[.012,.07,.012],ivory,chest,-.08)
 box('CoralCord',[0,-.01,.12],[.065,.009,.009],coral,chest)
BELT=olive if ID!='nox' else ivory
box('BeltKnot', [.04,.01,.125],[.055,.04,.025],BELT,hips,.2)
box('BeltTailL',[.025,-.065,.132],[.025,.12,.012],BELT,hips,-.14)
box('BeltTailR',[.063,-.059,.13],[.023,.11,.012],BELT,hips,.18)
if ID=='marouwa':
 for i in range(2):box('Key_%d'%i,[.15+i*.02,-.08,.09],[.009,.055,.009],gold,hips,.1-i*.2)
j['nodes'][0]['name']=ID+'_Artwork'
def recolor(m,col):
 rgb=[int(col[i:i+2],16)/255 for i in (1,3,5)];m['pbrMetallicRoughness']['baseColorFactor']=[v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4 for v in rgb]+[1]
if ID!='nox':
 palette={0:'#eee0c8' if ID=='marouwa' else '#403c40',1:'#35342f',2:'#77784c',3:'#d77859',5:'#eee0c8',6:'#cdbfa8' if ID=='marouwa' else '#393539',10:'#39342f',11:'#252821'}
 for i,col in palette.items():recolor(j['materials'][i],col)
for m in j['materials']:
 if m.get('name')=='GC-c38d67':
  m['pbrMetallicRoughness']['baseColorFactor']=j['materials'][skin]['pbrMetallicRoughness']['baseColorFactor'][:]
  m['extensions']={'KHR_materials_unlit':{}}
j['asset']['generator']='GC Shift — UV artwork head pilot on existing animated rig'
j['asset']['extras']={'reference':'Roster v0.4 / approved '+ID+' artwork','real3D':True,'faceTexture':ID+'-face.png','sourceRig':'cx-nox at c934bc2'}
# Batch static decorations by material and attachment joint to avoid dozens of draw calls.
def read_acc(i):
 a=j['accessors'][i];v=j['bufferViews'][a['bufferView']];k={'VEC3':3,'VEC2':2,'SCALAR':1}[a['type']]
 dt=np.float32 if a['componentType']==5126 else np.uint32
 return np.frombuffer(buf,dtype=dt,count=a['count']*k,offset=v.get('byteOffset',0)+a.get('byteOffset',0)).copy().reshape(-1,k)
for parent in (head,chest,hips):
 groups={};old=[]
 for ni in j['nodes'][parent].get('children',[])[:]:
  if ni<24:continue
  n=j['nodes'][ni]
  if 'mesh' not in n:continue
  p=j['meshes'][n['mesh']]['primitives'][0];groups.setdefault(p['material'],[]).append(p);old.append(ni)
 for mat,prims in groups.items():
  V=[];N=[];UV=[];F=[];offset=0
  for p in prims:
   a=p['attributes'];pos=read_acc(a['POSITION']);V.extend(pos);N.extend(read_acc(a['NORMAL']));F.extend((read_acc(p['indices']).reshape(-1,3)+offset).tolist());offset+=len(pos)
   if 'TEXCOORD_0' in a:UV.extend(read_acc(a['TEXCOORD_0']))
  name='ArtworkFace' if mat==face_mat else 'Batched_'+str(parent)+'_'+j['materials'][mat]['name']
  node_mesh(name,V,F,mat,parent,UV if UV else None,N)
 j['nodes'][parent]['children']=[n for n in j['nodes'][parent]['children'] if n not in old]
while len(buf)%4:buf.append(0)
j['buffers']=[{'byteLength':len(buf)}]
jb=json.dumps(j,separators=(',',':'),ensure_ascii=False).encode()
while len(jb)%4:jb+=b' '
glb=struct.pack('<III',0x46546c67,2,12+8+len(jb)+8+len(buf))+struct.pack('<II',len(jb),0x4e4f534a)+jb+struct.pack('<II',len(buf),0x004e4942)+buf
(OUT/('models/'+ID+'-artwork.glb')).write_bytes(glb)
print('Exported',len(glb),'bytes;',len(j['nodes']),'nodes;', [a.get('name') for a in j.get('animations',[])])
