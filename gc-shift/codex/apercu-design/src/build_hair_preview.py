"""Replace only hair surfaces in approved GLBs; preserve every face byte and clip."""
import json,struct,math,hashlib
from pathlib import Path
import numpy as np
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'outputs/apercu-design/gc-shift/m/characters'
OUT.mkdir(parents=True,exist_ok=True)
def load(path):
 b=path.read_bytes();n=struct.unpack_from('<I',b,12)[0];j=json.loads(b[20:20+n]);off=20+n;ln=struct.unpack_from('<I',b,off)[0];return j,bytearray(b[off+8:off+8+ln])
def build(id,path):
 j,buf=load(path);original=bytes(buf);head=next(i for i,n in enumerate(j['nodes']) if n.get('name')=='Head')
 hair=next(i for i,m in enumerate(j['materials']) if m.get('name')=='Hair');lit=next(i for i,m in enumerate(j['materials']) if m.get('name')=='Hair_Lit')
 hairmats={hair,lit};removed=[]
 for ni in j['nodes'][head]['children'][:]:
  n=j['nodes'][ni]
  if 'mesh' in n and all(p.get('material') in hairmats for p in j['meshes'][n['mesh']]['primitives']):removed.append(ni)
 j['nodes'][head]['children']=[i for i in j['nodes'][head]['children'] if i not in removed]
 groups={hair:[[],[]],lit:[[],[]]}
 def add(V,F,mat):
  verts,faces=groups[mat];offset=len(verts);verts.extend(V);faces.extend([[a+offset,b+offset,c+offset] for a,b,c in F])
 def curve(points,q):
  pts=np.array(points,dtype=float);t=q*(len(pts)-1);i=min(len(pts)-2,int(t));u=t-i
  a,b,c,d=pts[max(0,i-1)],pts[i],pts[i+1],pts[min(len(pts)-1,i+2)]
  return .5*((2*b)+(-a+c)*u+(2*a-5*b+4*c-d)*u*u+(-a+3*b-3*c+d)*u*u*u)
 def strand(points,widths,depths,mat=hair,out=(0,0,1),steps=14):
  V=[];F=[];out=np.array(out,dtype=float);sides=8
  for i in range(steps+1):
   q=i/steps;p=curve(points,q);tangent=curve(points,min(1,q+.001))-curve(points,max(0,q-.001));tangent/=np.linalg.norm(tangent)
   across=np.cross(tangent,out);across/=np.linalg.norm(across)+1e-8;normal=np.cross(across,tangent)
   w=max(.001,float(np.interp(q,np.linspace(0,1,len(widths)),widths)));d=max(.001,float(np.interp(q,np.linspace(0,1,len(depths)),depths)))
   for k in range(sides):
    a=k/sides*math.tau;V.append((p+across*w*math.cos(a)+normal*d*math.sin(a)).tolist())
  for i in range(steps):
   for k in range(sides):
    a=i*sides+k;b=i*sides+(k+1)%sides;c=a+sides;d=b+sides;F.extend([[a,b,c],[b,d,c]])
  # Close roots and tips; no zero-width triangles or open ribbon undersides.
  for ring,reverse in [(0,True),(steps,False)]:
   center=len(V);V.append(curve(points,ring/steps).tolist())
   for k in range(sides):
    a=ring*sides+k;b=ring*sides+(k+1)%sides;F.append([center,b,a] if reverse else [center,a,b])
  add(V,[[a,c,b] for a,b,c in F],mat)
 # Crown follows a hairline rather than placing an entire sphere over the forehead.
 V=[];F=[];rings=11;segments=40
 for r in range(rings):
  q=.015+(1-.015)*r/(rings-1)
  for k in range(segments+1):
   a=k/segments*math.tau;front=max(0,math.cos(a));back=max(0,-math.cos(a))
   hem=.155+.067*front-.025*back
   phi=q*math.acos(max(-.98,min(.98,(hem-.235)/.112)))
   x=.137*math.sin(phi)*math.sin(a);z=-.006+.108*math.sin(phi)*math.cos(a);y=.235+.112*math.cos(phi)
   V.append([x,y,z])
 for r in range(rings-1):
  for k in range(segments):
   a=r*(segments+1)+k;b=a+1;c=a+segments+1;d=c+1;F.extend([[a,c,b],[b,c,d]])
 add(V,F,hair)
 if id=='nox':
  # Directional, overlapping anime locks. Broad roots, arched ridges, few clean tips.
  clumps=[
   ([[.07,.31,.025],[.015,.335,.04],[-.07,.328,.04],[-.18,.295,.015]],[.028,.051,.041,.001],[.016,.025,.018,.002],hair),
   ([[.035,.304,.043],[-.04,.291,.065],[-.12,.246,.115],[-.193,.226,.083]],[.028,.036,.030,.001],[.012,.014,.013,.002],hair),
   ([[.09,.284,.078],[.045,.262,.111],[-.015,.238,.137],[-.072,.2,.125]],[.031,.038,.029,.001],[.013,.018,.013,.002],hair),
   ([[-.035,.297,.072],[-.095,.284,.083],[-.156,.273,.06],[-.21,.263,.005]],[.029,.038,.027,.001],[.012,.018,.013,.002],hair),
   ([[-.10,.267,.048],[-.132,.235,.085],[-.163,.204,.082],[-.185,.184,.023]],[.028,.032,.024,.001],[.015,.019,.013,.002],hair),
   ([[.075,.302,-.015],[.122,.317,-.02],[.159,.318,-.055]],[.039,.028,.001],[.022,.02,.002],hair),
   ([[.107,.279,.043],[.142,.268,.062],[.183,.243,.025]],[.031,.032,.001],[.019,.02,.002],hair),
   ([[.115,.245,.031],[.149,.215,.055],[.166,.177,.008]],[.028,.027,.001],[.019,.018,.002],hair)]
  clumps.append(([[.035,.31,-.035],[-.045,.34,-.045],[-.12,.34,-.045],[-.196,.329,-.035]],[.03,.04,.025,.001],[.014,.022,.015,.002],hair))
  for p,w,d,m in clumps:strand(p,w,d,m)
  strand([[.01,.31,.069],[-.06,.283,.091],[-.132,.247,.125],[-.17,.23,.097]],[.003,.005,.004,.001],[.002,.003,.002,.001],lit)
  for i in range(7):
   a=math.pi/2+i/6*math.pi;s,c=math.sin(a),math.cos(a)
   strand([[s*.115,.24,c*.085-.012],[s*.14,.18,c*.105-.012],[s*.153,.118+(i%2)*.012,c*.10-.015]],[.031,.037,.001],[.014,.02,.002],hair,out=(s*.5,0,c),steps=10)
 else:
  # Jade: straight broad draping sections, curved at the shoulder and separated at the ends.
  for i in range(7):
   a=math.pi/2+i/6*math.pi;s,c=math.sin(a),math.cos(a)
   strand([[s*.115,.265,c*.09-.01],[s*.142,.10,c*.108-.025],[s*.157,-.08,c*.12-.075],[s*.16,-.25,c*.12-.10],[s*.129,-.39+(i%3)*.018,c*.11-.085]],
          [.033,.044,.047,.044,.035,.025,.008,.002],[.014,.021,.022,.017,.002],lit if i in (1,5) else hair,out=(s,0,c),steps=20)
  strand([[.075,.304,.059],[.019,.29,.097],[-.071,.25,.12],[-.133,.176,.088],[-.143,.085,.047]], [.028,.034,.03,.021,.002],[.014,.015,.013,.009,.002],lit)
  strand([[.105,.26,.055],[.133,.16,.075],[.145,.01,.068],[.148,-.16,.093],[.127,-.32,.11]], [.025,.025,.024,.024,.022,.02,.018,.014,.009,.002],[.014,.015,.014,.013,.002],hair,steps=20)
  strand([[-.125,.195,.035],[-.153,.035,.051],[-.163,-.15,.077],[-.142,-.31,.10]], [.022,.026,.026,.024,.023,.02,.015,.007,.002],[.012,.014,.013,.002],hair,steps=18)
 def block(data,target=None):
  while len(buf)%4:buf.append(0)
  v={'buffer':0,'byteOffset':len(buf),'byteLength':len(data)}
  if target:v['target']=target
  j['bufferViews'].append(v);buf.extend(data);return len(j['bufferViews'])-1
 def accessor(a,kind,index=False):
  a=np.asarray(a,dtype=np.uint32 if index else np.float32);v={'bufferView':block(a.tobytes(),34963 if index else 34962),'componentType':5125 if index else 5126,'count':len(a),'type':kind}
  if kind=='VEC3':v.update(min=a.min(axis=0).tolist(),max=a.max(axis=0).tolist())
  j['accessors'].append(v);return len(j['accessors'])-1
 total=0
 for mat,(V,F) in groups.items():
  V=np.asarray(V);F=np.asarray(F);normals=np.zeros_like(V)
  fn=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]])
  for c in range(3):np.add.at(normals,F[:,c],fn)
  n=np.linalg.norm(normals,axis=1);normals[n<1e-10]=[0,1,0];normals/=np.linalg.norm(normals,axis=1)[:,None]
  prim={'attributes':{'POSITION':accessor(V,'VEC3'),'NORMAL':accessor(normals,'VEC3')},'indices':accessor(F.reshape(-1),'SCALAR',True),'material':mat,'mode':4}
  j['meshes'].append({'name':'HairV3_'+str(mat),'primitives':[prim]});j['nodes'].append({'name':'HairV3_'+str(mat),'mesh':len(j['meshes'])-1});j['nodes'][head]['children'].append(len(j['nodes'])-1);total+=len(F)
 # A tapered neck supports the jaw; the original oval read as a separate bead.
 neck=next(i for i,n in enumerate(j['nodes']) if n.get('name')=='Neck');mi=j['nodes'][neck]['mesh'];skin=j['meshes'][mi]['primitives'][0]['material']
 V=[];F=[];segments=20
 for r in range(5):
  q=r/4;y=-.09+.185*q;rx=.048-.009*q;rz=.033-.006*q
  for k in range(segments):
   a=k/segments*math.tau;V.append([math.sin(a)*rx,y,-.003*q+math.cos(a)*rz])
 for r in range(4):
  for k in range(segments):
   a=r*segments+k;b=r*segments+(k+1)%segments;c=a+segments;d=b+segments;F.extend([[a,b,c],[b,d,c]])
 V=np.asarray(V);F=np.asarray(F);N=np.zeros_like(V);fn=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]])
 for k in range(3):np.add.at(N,F[:,k],fn)
 N/=np.linalg.norm(N,axis=1)[:,None]
 j['meshes'][mi]={'name':'NeckV3','primitives':[{'attributes':{'POSITION':accessor(V,'VEC3'),'NORMAL':accessor(N,'VEC3')},'indices':accessor(F.reshape(-1),'SCALAR',True),'material':skin,'mode':4}]}
 j['asset']['generator']='GC Shift — sculpted hair preview, original face and animations preserved'
 j['asset'].setdefault('extras',{})['hairRevision']=3
 while len(buf)%4:buf.append(0)
 j['buffers']=[{'byteLength':len(buf)}];jb=json.dumps(j,separators=(',',':'),ensure_ascii=False).encode()
 while len(jb)%4:jb+=b' '
 result=struct.pack('<III',0x46546c67,2,28+len(jb)+len(buf))+struct.pack('<II',len(jb),0x4e4f534a)+jb+struct.pack('<II',len(buf),0x004e4942)+buf
 dest=OUT/(id+'-cheveux-v3.glb');dest.write_bytes(result)
 assert bytes(buf[:len(original)])==original,'original UV/textures/face geometry changed'
 return {'id':id,'hairTriangles':total,'originalBufferPreserved':True,'animations':[a['name'] for a in j['animations']],'bytes':len(result),'file':str(dest.relative_to(ROOT))}
report=[build('nox',ROOT/'outputs/personnages-v2/models/nox-artwork.glb'),build('jade',ROOT/'outputs/renforts-declinaisons/models/jade-artwork.glb')]
(ROOT/'outputs/apercu-design/gc-shift/codex/apercu-design/verification-geometrie.json').write_text(json.dumps(report,indent=2));print(json.dumps(report))
