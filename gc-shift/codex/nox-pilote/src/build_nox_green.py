"""Nox vert: géométrie rigide sur le rig déjà livré à Claude, sans image générée."""
import json,struct,pathlib,math,hashlib
import numpy as np
import trimesh
ROOT=pathlib.Path(__file__).resolve().parent;OUT=ROOT.parent
def load(p):
 b=p.read_bytes();n=struct.unpack_from('<I',b,12)[0];return json.loads(b[20:20+n]),b[28+n:]
base,old=load(ROOT/'noam-base.glb');motions=json.loads((ROOT/'motions.json').read_text())
def read(g,b,i):
 a=g['accessors'][i];v=g['bufferViews'][a['bufferView']];dtype={5126:'<f4',5125:'<u4',5123:'<u2',5121:'u1'}[a['componentType']];dim={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}[a['type']]
 return np.frombuffer(b,dtype=dtype,count=a['count']*dim,offset=v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(a['count'],dim).copy()
g={'asset':{'version':'2.0','generator':'GC Shift / Nox vert — pilote de volumes et animations'},'scene':0,'scenes':base['scenes'],'nodes':base['nodes'],'meshes':[],'materials':[],'accessors':[],'bufferViews':[],'buffers':[{}],'animations':[]}
g['nodes'][0]['name']='nox';data=bytearray()
def acc(a,kind,component=5126,target=None):
 a=np.asarray(a,dtype={5126:'<f4',5123:'<u2'}[component]);data.extend(b'\0'*((-len(data))%4));v={'buffer':0,'byteOffset':len(data),'byteLength':a.nbytes}
 if target:v['target']=target
 vi=len(g['bufferViews']);g['bufferViews'].append(v);data.extend(a.tobytes());o={'bufferView':vi,'componentType':component,'count':len(a),'type':kind}
 if kind in ('SCALAR','VEC3'):o.update(min=np.min(a,axis=0).reshape(-1).tolist(),max=np.max(a,axis=0).reshape(-1).tolist())
 i=len(g['accessors']);g['accessors'].append(o);return i
def material(name,color):
 c=np.array([int(color[i:i+2],16)/255 for i in (0,2,4)]);c=np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
 i=len(g['materials']);g['materials'].append({'name':name,'pbrMetallicRoughness':{'baseColorFactor':[*c.tolist(),1],'metallicFactor':0,'roughnessFactor':1}});return i
colors=[('Veste olive','59654c'),('Encre','292d27'),('Pli olive','424d38'),('Chevron corail','e87942'),('Peau','e4b782'),('Blanc des yeux','eee2c2'),('Iris noisette','514326'),('Cheveux charbon','30352e'),('Bouche','815d41'),('Mèche éclairée','424a3b'),('Cargo olive','576148'),('Semelle','817252'),('Chaussure sable','bda779'),('Métal patiné','bdad7b'),('Sous-vêtement','c6b68d')]
for name,c in colors:material(name,c)
node_prims={i:[] for i,n in enumerate(g['nodes']) if 'mesh'in n}
def prim(pos,normal,indices,mat):
 return {'attributes':{'POSITION':acc(pos,'VEC3',target=34962),'NORMAL':acc(normal,'VEC3',target=34962)},'indices':acc(np.asarray(indices).reshape(-1,1),'SCALAR',5123,34963),'material':mat}
def add(i,mesh,mat):
 # Duplicate vertices by triangle to retain the low-poly planes.
 pos=np.asarray(mesh.vertices)[mesh.faces].reshape(-1,3);norm=np.repeat(mesh.face_normals,3,axis=0);node_prims.setdefault(i,[]).append(prim(pos,norm,np.arange(len(pos)),mat))
def box(i,center,extent,mat):
 m=trimesh.creation.box(extents=extent);m.apply_translation(center);add(i,m,mat)
def ellipsoid(i,center,scale,mat,sub=1):
 m=trimesh.creation.icosphere(subdivisions=sub);m.vertices=np.asarray(m.vertices)*scale+center;add(i,m,mat)
def patch(i,points,mat):
 m=trimesh.Trimesh(vertices=points,faces=[[0,k,k+1]for k in range(1,len(points)-1)],process=False)
 if m.face_normals[:,2].mean()<0:m.invert()
 add(i,m,mat)
def lock(i,start,end,radius,mat):
 vec=np.array(end)-start;m=trimesh.creation.cone(radius=radius,height=np.linalg.norm(vec),sections=5);m.apply_transform(trimesh.geometry.align_vectors([0,0,1],vec));m.apply_translation(start);add(i,m,mat)
# Reuse the established body volumes and joint positions; remove the old wrap tunic and slick fringe.
for ni,node in enumerate(base['nodes']):
 if 'mesh'not in node:continue
 for pi,p in enumerate(base['meshes'][node['mesh']]['primitives']):
  if ni in (18,19,20,21,22,23):continue
  if ni==3 and pi>0:continue
  if ni in (10,16)and pi>0:continue
  pos=read(base,old,p['attributes']['POSITION']);normal=read(base,old,p['attributes']['NORMAL']);indices=read(base,old,p['indices']);mat=p['material']
  if ni==5:
   pos[:,0]*=1.08
   if pi in (1,2,3):pos[:,1]=.158+(pos[:,1]-.158)*1.6;pos[:,0]*=1.1
  if ni in (11,17):mat=12 if pi==0 else 11
  node_prims[ni].append(prim(pos,normal,indices,mat))
# Jacket hem is split in front and closed at the back, with practical pockets.
box(18,[-.102,-.04,.072],[.155,.24,.085],0);box(18,[.102,-.04,.072],[.155,.24,.085],0);box(18,[0,-.04,-.075],[.35,.24,.075],0)
for x in [-.11,.11]:
 box(18,[x,-.06,.12],[.095,.095,.025],2);box(18,[x,-.012,.133],[.105,.026,.027],0)
 box(3,[x,-.005,.12],[.095,.07,.022],2);box(3,[x,.025,.135],[.1,.022,.024],0);box(3,[x,.026,.150],[.012,.012,.008],13)
# Open collar and shirt; these details are geometry on all sides rather than painted lighting.
patch(3,[[-.044,.12,.119],[.044,.12,.119],[.018,-.15,.12],[-.018,-.15,.12]],14)
patch(3,[[-.13,.12,.05],[-.055,.165,.035],[-.046,.10,.138],[-.09,.025,.144]],2)
patch(3,[[.13,.12,.05],[.09,.025,.144],[.046,.10,.138],[.055,.165,.035]],2)
box(3,[0,.12,-.07],[.23,.09,.07],2)
for y in [-.09,-.035,.022]:box(3,[-.042,y,.135],[.009,.013,.008],13)
# Rolled sleeves, orange insignia and cargo pockets.
for ni,sgn in [(7,-1),(13,1)]:
 box(ni,[sgn*.004,.015,0],[.112,.055,.116],2)
for ni,sgn in [(9,-1),(15,1)]:
 box(ni,[sgn*.075,-.17,.012],[.07,.15,.13],2);box(ni,[sgn*.078,-.103,.015],[.076,.038,.135],0)
for ni in (10,16):
 box(ni,[0,-.11,.006],[.15,.25,.13],10);box(ni,[0,-.225,.006],[.16,.045,.145],2);box(ni,[0,-.265,.002],[.09,.05,.083],4)
for ni in (11,17):box(ni,[0,.035,.01],[.115,.11,.105],12)
patch(12,[[.055,-.065,.079],[.102,-.093,.079],[.151,-.065,.079],[.151,-.097,.079],[.102,-.127,.079],[.055,-.097,.079]],3)
# Dark tousled hair, including the crown, temples and nape.
ellipsoid(19,[0,.224,-.014],[.145,.098,.123],7,2)
locks=[([-.08,.235,.055],[-.15,.19,.09],.047),([-.035,.27,.078],[-.082,.159,.119],.047),([.025,.275,.08],[-.008,.172,.126],.05),([.08,.25,.065],[.061,.177,.13],.05),([.11,.23,.015],[.153,.171,.035],.044),([-.108,.22,-.01],[-.145,.147,.008],.045),([-.08,.25,-.08],[-.136,.20,-.132],.05),([.08,.25,-.08],[.14,.20,-.12],.05),([0,.27,-.075],[.03,.319,-.09],.047),([-.05,.275,-.02],[-.09,.318,-.015],.04),([.065,.275,.0],[.115,.30,.015],.04),([-.01,.22,-.09],[-.035,.135,-.12],.055)]
for k,(a,b,r) in enumerate(locks):lock(19,a,b,r,7 if k%3 else 9)
# Replace every mesh index; empty historical helper nodes stay for rig compatibility.
for ni,node in enumerate(g['nodes']):
 if node_prims.get(ni):node['mesh']=len(g['meshes']);g['meshes'].append({'name':node['name'],'primitives':node_prims[ni]})
 else:node.pop('mesh',None)
# Keep Idle/Walk from Noam. New clips share exactly the same 17 joint names.
for a in base['animations']:
 a=json.loads(json.dumps(a))
 for sampler in a['samplers']:
  for key in ('input','output'):
   ai=sampler[key];sampler[key]=acc(read(base,old,ai),base['accessors'][ai]['type'])
 g['animations'].append(a)
for a in motions:
 for sampler in a['samplers']:
  for key in ('input','output'):
   d=sampler[key];sampler[key]=acc(d['values'],d['type'])
 g['animations'].append(a)
g['extras']={'appearanceReference':'GC-Shift-Atelier.html / cauterets/production/modeles/nox.webp','rigReference':'gc-shift/codex/duo/glb/noam.glb','status':'Pilote à vérifier en jeu par Claude','forward':'+Z','units':'mètres'}
g['buffers'][0]['byteLength']=len(data);jb=json.dumps(g,separators=(',',':'),ensure_ascii=False).encode();jb+=b' '*((-len(jb))%4);data.extend(b'\0'*((-len(data))%4));dest=OUT/'nox.glb';dest.write_bytes(struct.pack('<III',0x46546c67,2,28+len(jb)+len(data))+struct.pack('<II',len(jb),0x4e4f534a)+jb+struct.pack('<II',len(data),0x004e4942)+data)
report={'appearanceReference':g['extras']['appearanceReference'],'rigReference':g['extras']['rigReference'],'sha256':hashlib.sha256(dest.read_bytes()).hexdigest(),'bytes':dest.stat().st_size,'meshCount':len(g['meshes']),'rigidMeshes':True,'joints':17,'clips':[a['name']for a in g['animations']],'creditBaseline':496.24619,'status':'Pilote, intégration et appréciation artistique en jeu à confirmer'}
(OUT/'manifest.json').write_text(json.dumps(report,indent=2,ensure_ascii=False)+'\n');print(json.dumps(report))
