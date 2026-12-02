"""Approved crew designs on the existing animated object-joint rig. No Blender."""
from pathlib import Path
src=Path(__file__).with_name('build_character_head.py').read_text()
# Reuse the GLB writer/geometry utilities, not the previous character's design.
pre=src[:src.index("j.setdefault('images',[])")]
pre=pre.replace("assert ID in ('nox','gonzalo','marouwa')","assert ID in ('jade','thomas','oceane')")
pre=pre.replace("OUT=ROOT/'outputs/personnages-v2'","OUT=ROOT/'outputs/renforts-declinaisons'")
pre=pre.replace("attrs={'POSITION':", "normals=np.array(normals,dtype=float);lengths=np.linalg.norm(normals,axis=1);normals[lengths<1e-6]=[0,0,1];normals/=np.linalg.norm(normals,axis=1)[:,None]\n attrs={'POSITION':")
exec(pre)
def joint(name):return next(i for i,n in enumerate(j['nodes']) if n.get('name')==name)
head,chest,hips=map(joint,['Head','Chest','Hips'])
j['nodes'][head].pop('mesh',None);j['nodes'][head]['children']=[]
# Remove old radio, overlapping straps and jacket lapels from the torso.
j['meshes'][j['nodes'][chest]['mesh']]['primitives']=j['meshes'][j['nodes'][chest]['mesh']]['primitives'][:1]
j.setdefault('images',[]);j.setdefault('textures',[]);j.setdefault('samplers',[])
j['samplers'].append({'magFilter':9729,'minFilter':9987,'wrapS':33071,'wrapT':33071})
j['images'].append({'name':'Approved crew face paint','mimeType':'image/png','bufferView':block((OUT/'textures/staff-face-atlas.png').read_bytes())})
j['textures'].append({'source':len(j['images'])-1,'sampler':len(j['samplers'])-1})
j.setdefault('extensionsUsed',[])
if 'KHR_materials_unlit' not in j['extensionsUsed']:j['extensionsUsed'].append('KHR_materials_unlit')
skin=material('Skin','#e8ad7b',True)
face_mat=material('Artwork_'+ID+'_Face','#e8ad7b',True,len(j['textures'])-1)
HC='#b97c42' if ID=='thomas' else '#3b302b'
hair=material('Hair',HC);highlight=material('Hair_Lit','#d8a064' if ID=='thomas' else '#53423b')
ivory=material('Ivory','#eee0c7');olive=material('Olive','#737744');ink=material('Charcoal','#35312f')
coral=material('Coral','#dd7657');silver=material('Shaker','#bdc6c3');wood=material('Spoon','#bc8b50')
ys=[0,.018,.042,.075,.115,.155,.195,.23,.26,.282]
rx=[.013,.044,.077,.102,.12,.128,.126,.112,.079,.004]
rz=[.01,.026,.045,.066,.083,.093,.092,.084,.063,.004]
column=['jade','thomas','oceane'].index(ID)
for front in (True,False):
 V=[];UV=[];F=[];segments=32
 for y,xr,zr in zip(ys,rx,rz):
  for k in range(segments+1):
   t=-math.pi/2+k/segments*math.pi+(0 if front else math.pi)
   x=xr*math.sin(t);z=.015+zr*math.cos(t)
   if front:z+=.027*math.exp(-((y-.112)/.025)**2)*math.exp(-(t/.21)**2)
   V.append([x,y,z]);UV.append([(column+.5+x/.266)/3,1-y/.282])
 for row in range(len(ys)-1):
  for k in range(segments):
   a=row*(segments+1)+k;b=a+1;c=a+segments+1;d=c+1;F.extend([[a,b,c],[b,d,c]])
 node_mesh('ArtworkFace' if front else 'HeadBack',V,F,face_mat if front else skin,head,UV if front else None)
for side in (-1,1):ball('Ear',[side*.129,.141,.003],[.019,.032,.016],skin,head)
# Curved locks have a ridge and a closed underside, so they remain volumes in profile.
def lock(name,points,widths,mat=hair):
 V=[];F=[]
 for i,(p,w) in enumerate(zip(points,widths)):
  p=np.array(p);d=np.array(points[min(i+1,len(points)-1)])-np.array(points[max(0,i-1)])
  side=np.cross(d,[0,0,1]);side/=np.linalg.norm(side)+1e-8
  for off in (-1,0,1):V.append((p+side*w*off+[0,0,.012 if off==0 else -.006]).tolist())
 for i in range(len(points)-1):
  a=i*3;b=a+3;F.extend([[a,b,a+1],[a+1,b,b+1],[a+1,b+1,a+2],[a+2,b+1,b+2]])
 count=len(V);V+= [[x,y,z-.022] for x,y,z in V];F+=[[a+count,c+count,b+count] for a,b,c in F[:]]
 for side in (0,2):
  for i in range(len(points)-1):
   a=i*3+side;b=a+3;F.extend([[a,a+count,b],[b,a+count,b+count]])
 node_mesh(name,V,F,mat,head)
cap=trimesh.creation.uv_sphere(count=[12,20]);cap.apply_scale([.14,.111,.106]);cap.apply_translation([0,.239,-.002]);mesh('HairCrown',cap,hair,head)
if ID=='thomas':
 locks=[([[-.05,.31,.05],[.02,.333,.04],[.088,.316,.04]],[.05,.05,0]),
 ([[.02,.3,.085],[.085,.285,.106],[.158,.256,.068]],[.055,.043,0]),
 ([[-.075,.29,.085],[-.045,.26,.125],[.018,.219,.12]],[.05,.04,0]),
 ([[-.02,.306,.093],[-.09,.274,.119],[-.156,.267,.082]],[.042,.042,0]),
 ([[-.1,.261,.07],[-.14,.219,.065],[-.157,.195,.02]],[.032,.024,0]),
 ([[.1,.257,.065],[.136,.22,.059],[.155,.187,.016]],[.032,.026,0])]
 for i,(p,w) in enumerate(locks):lock('SweptBlond_'+str(i),p,w,highlight if i in (0,2,3) else hair)
 for side in (-1,1):lock('ShortNape',[[side*.09,.24,-.08],[side*.12,.18,-.08],[side*.135,.139,-.047]],[.04,.032,0])
else:
 # Back hair mantle: two surfaces joined along the edge, with broad folds.
 V=[];F=[];N=24;R=7;bottom=-.40 if ID=='jade' else -.53
 for back in (False,True):
  for r in range(R):
   q=r/(R-1);y=.27+(bottom-.27)*q
   for k in range(N+1):
    a=math.pi/2+math.pi*k/N
    wave=0 if ID=='jade' else .018*math.sin(q*math.pi*3+k*.32)
    radius=(.13+(.035 if ID=='jade' else .07)*math.sin(q*math.pi/2))*(1-.18*q**5)+wave
    x=math.sin(a)*radius;z=.012+math.cos(a)*(radius*.74)-.10*q+(-.018 if back else 0)
    # Hair tips fall in deliberate broad strands, not a straight helmet rim.
    yy=y+(.025*math.cos(k*math.pi/4) if r==R-1 else 0)
    V.append([x,yy,z])
  off=int(back)*R*(N+1)
  for r in range(R-1):
   for k in range(N):
    a=off+r*(N+1)+k;b=a+1;c=a+N+1;d=c+1
    F.extend([[a,c,b],[b,c,d]] if not back else [[a,b,c],[b,d,c]])
 offset=R*(N+1)
 for k in range(N):
  a=(R-1)*(N+1)+k;F.extend([[a,a+1,a+offset],[a+1,a+1+offset,a+offset]])
 for edge in (0,N):
  for r in range(R-1):
   a=r*(N+1)+edge;b=a+N+1;F.extend([[a,b,a+offset],[b,b+offset,a+offset]])
 node_mesh('LongHairMantle',V,F,hair,head)
 # Side part leaves the eyes and face open. Jade straight, Océane broad waves.
 lock('SidePart',[[-.075,.312,.062],[.005,.285,.107],[.105,.223,.118],[.142,.127,.071]],[.04,.036,.027,0],highlight)
 lock('SideFringe',[[-.06,.31,.073],[-.12,.25,.107],[-.145,.162,.09],[-.148,.051,.041]],[.034,.035,.026,0])
 for side in (-1,1):
  if ID=='jade':p=[[side*.126,.21,.03],[side*.148,.02,.027],[side*.142,-.18,.06],[side*.11,-.33,.087]]
  else:p=[[side*.125,.22,.028],[side*.177,.02,.027],[side*.157,-.13,.086],[side*.205,-.31,.04],[side*.172,-.46,.09]]
  lock('LongTemple',p,[.026]*(len(p)-1)+[0],highlight if side==-1 else hair)
# Costume details attached to torso/hips. Rig and Idle/Walk clips are preserved.
def recolor(m,col):
 rgb=[int(col[i:i+2],16)/255 for i in (1,3,5)];m['pbrMetallicRoughness']['baseColorFactor']=[v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4 for v in rgb]+[1]
palette={0:'#eee0c7' if ID!='oceane' else '#35312f',1:'#35312f',2:'#eee0c7' if ID!='oceane' else '#35312f',3:'#dd7657',4:'#e8ad7b',5:'#eee0c7',6:'#737744',10:'#35312f',11:'#cfbfa4'}
for i,col in palette.items():recolor(j['materials'][i],col)
j['materials'][4]['extensions']={'KHR_materials_unlit':{}}
if ID=='thomas':
 for y in (.075,-.015,-.105):ball('ChefButton',[-.047,y,.116],[.012,.012,.007],ink,chest,1)
 box('ChefFrontEdge',[-.085,-.04,.115],[.008,.24,.006],ivory,chest)
 for side in (-1,1):box('Neckerchief',[side*.045,.139,.071],[.035,.13,.025],olive,chest,side*-.56)
 ball('NeckerchiefKnot',[0,.065,.132],[.025,.028,.018],olive,chest)
 box('NeckerchiefTail',[.012,.014,.131],[.035,.09,.014],olive,chest,-.25)
else:
 top=ivory if ID=='jade' else ink
 for side in (-1,1):box('KimonoCollar',[side*.047,.006,.111],[.026,.20,.012],top,chest,side*-.48)
 if ID=='jade':box('CoralBadge',[.104,.044,.122],[.059,.028,.012],coral,chest)
def apron(mat):
 # Curved apron follows the abdomen and flares slightly towards the knees.
 V=[];F=[];segments=12
 for y,width,z in [( .075,.168,.135),(-.10,.18,.137),(-.36,.205,.117)]:
  for k in range(segments+1):
   x=(k/segments*2-1)*width;V.append([x,y,z-.047*(x/width)**2])
 for r in range(2):
  for k in range(segments):
   a=r*(segments+1)+k;b=a+1;c=a+segments+1;d=c+1;F.extend([[a,c,b],[b,c,d]])
 matdef=j['materials'][mat];matdef['doubleSided']=True
 node_mesh('KneeApron',V,F,mat,hips)
 if ID!='jade':
  for side in (-1,1):box('ApronPocket',[side*.112,-.17,.134],[.09,.10,.01],mat,hips)
if ID!='jade':apron(ink if ID=='thomas' else olive)
if ID=='thomas':j['meshes'][j['nodes'][joint('BasTunique')]['mesh']]['primitives'][0]['material']=ink
BELT=ink if ID=='thomas' else ivory if ID=='oceane' else olive
box('Sash',[0,.057,.024],[.36,.065,.25],BELT,hips)
box('SashKnot',[.035,.04,.162],[.06,.043,.027],BELT,hips,.2)
box('SashTail',[.045,-.09,.163],[.043,.21,.014],BELT,hips,-.12)
if ID=='jade':
 box('ServiceCloth',[-.13,-.09,.151],[.085,.23,.014],ivory,hips,.06)
 for y in (-.166,-.188):box('ClothStripe',[-.125,y,.161],[.084,.008,.003],coral,hips,.06)
if ID=='thomas':
 box('SpoonHandle',[-.133,-.025,.175],[.014,.18,.014],wood,hips,-.13)
 ball('SpoonBowl',[-.12,.083,.176],[.028,.04,.01],wood,hips)
if ID=='oceane':
 # Small belt shaker, no permanent prop welded to an animated hand.
 m=trimesh.creation.cylinder(radius=.027,height=.105,sections=12);m.apply_transform(trimesh.transformations.rotation_matrix(math.pi/2,[1,0,0]));m.apply_translation([-.145,-.038,.178]);mesh('ShakerBody',m,silver,hips)
 ball('ShakerCap',[-.145,.023,.178],[.022,.026,.022],silver,hips,1)
 box('IvoryBeltTail',[-.055,-.075,.166],[.034,.18,.013],ivory,hips,.20)
j['nodes'][0]['name']=ID+'_Artwork'
j['asset']['generator']='GC Shift — approved crew volumes and UV faces'
j['asset']['extras']={'reference':'Approved Jade Thomas Oceane / turnarounds','real3D':True,'faceTexture':'staff-face-atlas.png','sourceRig':'cx-nox at c934bc2','character':ID}
# Shared batching and GLB container code.
tail=src[src.index('# Batch static decorations'):]
tail=tail.replace("(OUT/('models/'+ID+'-artwork.glb')).write_bytes(glb)","(OUT/('models/'+ID+'-artwork.glb')).write_bytes(glb)")
exec(tail)
