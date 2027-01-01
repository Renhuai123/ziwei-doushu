"""配乐：全部现算，没有采样。每分钟 100 拍，一小节 2.4 秒，一共 17 小节，数一种盘正好一小节。
用法：pip install numpy scipy soundfile，然后 python3 music.py，得到 music.wav。"""
import numpy as np
import soundfile as sf
from scipy import signal

RATE = 48000
sm=lambda x:(lambda y:y*y*(3-2*y))(np.clip(x,0,1)); mf=lambda m:440.0*2**((m-69)/12); tt=lambda s:np.arange(int(s*RATE))/RATE
def lp(x,f,o=2): b,a=signal.butter(o,f/(RATE/2)); return signal.lfilter(b,a,x)
def bp(x,lo,hi,o=2): b,a=signal.butter(o,[lo/(RATE/2),hi/(RATE/2)],btype='band'); return signal.lfilter(b,a,x)
R=np.random.default_rng(1224)
def piano(m,L=2.6,v=.5):
    f=mf(m);t=tt(L);s=np.zeros_like(t)
    for k in range(1,11):
        fk=f*k*np.sqrt(1+.0003*k*k)
        if fk>9000: break
        a=v**(.5+.16*k)/k**1.6;d=1.2/(1+.55*(k-1))*min(1.3,(440/f)**.35);e=.55*np.exp(-t/(d*.35))+.45*np.exp(-t/(d*2.4));p1,p2=R.uniform(0,6.28,2)
        s+=a*e*(np.sin(2*np.pi*fk*t+p1)+.5*np.sin(2*np.pi*fk*1.0006*t+p2))
    return s*sm(t/.006)*sm((L-t)/.3)*.22
def harp(m,L=2.0,v=.5,dec=1.0):
    f=mf(m);t=tt(L);s=np.zeros_like(t)
    for k in range(1,14):
        fk=f*k*np.sqrt(1+.00012*k*k)
        if fk>8000: break
        a=abs(np.sin(np.pi*k*.31))/k**(1.55-.35*v);d=.75*dec*min(1.5,(330/f)**.45)/(1+.42*(k-1));s+=a*np.exp(-t/d)*np.sin(2*np.pi*fk*t+R.uniform(0,.4))
    c=bp(R.standard_normal(len(t)),900,3200)*np.exp(-t/.006)*.05
    return (s+c)*sm(t/.0025)*sm((L-t)/.2)*v*.34
def pizz(m,L=.9,v=.5): return harp(m,L,v,.40)*1.15
def marimba(m,L=.9,v=.5):
    f=mf(m);t=tt(L);d=.30*min(1.8,(300/f)**.6);s=np.exp(-t/d)*np.sin(2*np.pi*f*t)+.18*np.exp(-t/(d*.22))*np.sin(2*np.pi*f*3.93*t)+.05*np.exp(-t/(d*.08))*np.sin(2*np.pi*f*9.2*t)
    return s*sm(t/.0018)*sm((L-t)/.1)*v*.36
def epiano(m,L=2.2,v=.5):
    f=mf(m);t=tt(L);d=1.1*min(1.5,(300/f)**.4);i=(.9*v+.25)*np.exp(-t/.35);s=np.sin(2*np.pi*f*t+i*np.sin(2*np.pi*f*t))+.12*np.exp(-t/.12)*np.sin(2*np.pi*f*7.0*t)*(f<900)
    return s*np.exp(-t/d)*sm(t/.004)*sm((L-t)/.25)*v*.24

R=np.random.default_rng(1231)
B=2.4;b4=B/4;e8=B/8;s16=B/16;DUR=40.8;N=int(DUR*RATE);MUS=np.zeros((N,2));DR=np.zeros((N,2));SFX=np.zeros((N,2))
def put(bus,s,t0,g=1.0,pan=0.0):
    i=int(t0*RATE)
    if i>=N or t0<0: return
    s=s[:N-i]*g;l,r=np.cos((pan+1)*np.pi/4),np.sin((pan+1)*np.pi/4);bus[i:i+len(s),0]+=s*l*1.41;bus[i:i+len(s),1]+=s*r*1.41
def sub(m,L,v): t=tt(L);f=mf(m);return (np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)+.12*np.sin(6*np.pi*f*t))*sm(t/.006)*sm((L-t)/.06)*np.exp(-t/.55)*v*.42
def kick(v): x=tt(.26);return np.sin(2*np.pi*(50*x+11*(1-np.exp(-x/.02))*.55))*np.exp(-x/.085)*sm(x/.003)*v*.5
def hat(v,d=.012): x=tt(.07);return bp(R.standard_normal(len(x)),6200,11000)*np.exp(-x/d)*v*.10
def snap(v): x=tt(.14);return (bp(R.standard_normal(len(x)),1500,5200)*np.exp(-x/.030)*.22+np.sin(2*np.pi*190*x)*np.exp(-x/.03)*.10)*v
def tom(m,v): x=tt(.4);f=mf(m);return np.sin(2*np.pi*(f*x+f*.05*(1-np.exp(-x/.04))))*np.exp(-x/.13)*sm(x/.004)*v*.42
# 和声（A 小调）：Am9 F△ C G / 数盘那四小节往上走
CH={'Am':(45,[57,60,64,71]),'F':(41,[57,60,65,72]),'C':(48,[55,60,64,71]),'G':(43,[55,59,62,69]),'Dm':(50,[57,62,65,72]),'Em':(40,[55,59,64,71]),'E':(40,[56,59,64,71])}
SEQ=['Am','Am','F','C','G','Am','F','C','G','Am','F','C','E','Am','Am','F','C']
def pulse(b,ch,lv,dens=16,ins=pizz,oc=0):
    n=CH[ch][1];pat=[0,2,1,3,2,1,3,2,0,2,1,3,2,3,1,2]
    for i in range(dens):
        st=16//dens;acc=1.0 if i*st%4==0 else .72 if i*st%2==0 else .52
        put(MUS,ins(n[pat[i*st]]+oc,.8,.5*acc),b*B+i*st*s16+R.uniform(-.002,.002),lv,.34*(-1)**i)
def bass(b,ch,v,pat=(0,3,6,8,11,14)):
    for p in pat: put(MUS,sub(CH[ch][0]-(12 if CH[ch][0]>44 else 0)+0,s16*2.6,v*(1 if p in(0,8) else .74)),b*B+p*s16)
def beat(b,v,full=True):
    for p in((0,6,8,14) if full else(0,8)): put(DR,kick(v*(1 if p in(0,8) else .6)),b*B+p*s16)
    if full:
        for p in(4,12): put(DR,snap(v*.8),b*B+p*s16,1,.06)
    for i in range(16): put(DR,hat(v*(.9 if i%4==2 else .42 if i%2==0 else .26)),b*B+i*s16,1,.28)
# 0：六十块飞进来——钢琴低八度 + 越来越密的拨弦
put(MUS,piano(33,3.4,.75),0,1.25);put(MUS,piano(45,3.2,.6),0,1.0,-.1)
for i in range(16): put(MUS,pizz([57,64,60,71][i%4],.7,.22+.022*i),i*s16,1.0,.5*(-1)**i)
for i in range(8): put(DR,hat(.2+.07*i),B/2+i*s16,1,.28)
for b in(1,2): pulse(b,SEQ[b],.95);bass(b,SEQ[b],.62);beat(b,.62,b==2)
for b in(3,4): pulse(b,SEQ[b],.9,16,harp if b==3 else pizz);bass(b,SEQ[b],.58,(0,6,8,14));beat(b,.5,False)
for ch,b in(('Am',1),('F',2),('C',3),('G',4)): put(MUS,piano(CH[ch][1][3]+(12 if b<3 else 0),2.4,.42),b*B,1,.12);put(MUS,piano(CH[ch][1][2]+12,1.8,.34),b*B+e8*3,1,.12);put(MUS,piano(CH[ch][1][1]+12,1.8,.32),b*B+e8*6,1,.12)
# 五个因数各一声
for i in range(5): put(DR,tom(45+[0,3,5,7,10][i],.62),4.2+i*.6,1,-.3+.15*i);put(MUS,marimba([57,60,62,64,69][i],1.0,.62),4.2+i*.6,1,-.3+.15*i)
# 5–6：往里钻，层数一层层撤掉
pulse(5,'Am',.8,8,epiano);bass(5,'Am',.5,(0,8));[put(DR,kick(.42),5*B+p*s16) for p in(0,8)]
pulse(6,'F',.62,8,epiano);put(MUS,sub(29,1.2,.5),6*B)
for i,(t0,m) in enumerate(((11.2,69),(12.6,72),(13.8,76),(15.0,81))): put(MUS,marimba(m-12,1.0,.6),t0,.95,-.2+.13*i)   # 年、月、日、时各一声
# 7–8：盘立起来，只有钢琴
for i,m in enumerate((45,52,60,64,71)): put(MUS,piano(m,3.6,.60-.04*i),17.15+i*.035,1.05,-.3+.15*i)
for t0,m,v in((18.0,76,.40),(18.6,72,.36),(19.2,74,.40),(19.8,67,.34),(20.1,71,.34)): put(MUS,piano(m,2.6,v),t0,1,.12)
put(MUS,piano(43,2.4,.5),19.2,1,-.1)
for i in range(6): put(DR,tom(43+i//2*2,.34+.07*i),21.6-(6-i)*s16,1,-.25+.1*i)
# 9–12：四次数盘
for k,b in enumerate((9,10,11,12)):
    ch=SEQ[b];pulse(b,ch,1.05);pulse(b,ch,.40,16,marimba,12);bass(b,ch,.78);beat(b,.80)
    for i,m in enumerate(CH[ch][1]): put(MUS,piano(m,2.6,.60),b*B+i*.008,.85,-.25+.16*i)
    put(MUS,piano(CH[ch][0]-12 if CH[ch][0]>40 else CH[ch][0],2.6,.66),b*B,1.0)
    mel=[(0,76),(3,74),(6,72),(8,76)] if k==0 else [(0,77),(3,76),(6,72),(10,69)] if k==1 else [(0,79),(3,76),(6,74),(8,79)] if k==2 else [(0,80),(3,76),(6,83),(10,80)]
    for p,m in mel: put(MUS,piano(m,1.9,.50),b*B+p*s16*1.0,1,.14)
# 13–14：一下子空掉，只剩一个音
put(MUS,piano(81,4.2,.62),31.2+.15,1.25,0);put(MUS,piano(45,4.0,.5),31.2+.15,.9)
for i,t0 in enumerate((32.4,33.6,34.8)): put(MUS,piano(81,2.6,.36-.04*i),t0,1.0,0)
for t0,m in((33.0,72),(34.2,71),(35.4,72)): put(MUS,piano(m,2.4,.30),t0,1,-.15)
# 15–16：落定
for i,m in enumerate((41,53,57,60,65)): put(MUS,piano(m,3.0,.56-.03*i),36.0+i*.03,1,-.3+.15*i)
for i in range(8): put(MUS,harp(CH['F'][1][[0,2,1,3,2,1,3,2][i]],1.4,.36),36.0+i*e8,1,.3*(-1)**i)
for i,m in enumerate((36,48,55,60,64,72)): put(MUS,piano(m,2.8,.58-.03*i),38.4+i*.045,1.05,-.3+.12*i)
# 音效：六十块落位的轻响、整片起伏的风声、塔升起
for i in range(26): x=tt(.05);t0=.12+1.75*(i/26)**.8;put(SFX,(bp(R.standard_normal(len(x)),500,2100)*np.exp(-x/.008)*.22+np.sin(2*np.pi*R.uniform(150,210)*x)*np.exp(-x/.014)*.10),t0,.9,R.uniform(-.6,.6))
def air(t0,L,lo,hi,g,pk=.4): x=tt(L);n=bp(R.standard_normal(len(x)),lo,hi)*sm(x/(L*pk))*sm((L-x)/(L*(1-pk)));put(SFX,n*g,t0,1,-.1)
air(2.2,1.6,180,900,.20);air(10.3,1.8,160,800,.16);air(15.4,1.7,200,1000,.16,.7);air(20.7,1.2,160,900,.18,.6)
for b in(9,10,11,12): air(b*B-.05,.8,240,1300,.16,.25)
air(31.2,1.2,140,600,.20,.3)
def room(x,wet):
    o=np.zeros_like(x)
    for d,g in((.031,.5),(.047,.42),(.071,.34),(.113,.26),(.167,.20),(.239,.14),(.331,.09)):
        k=int(d*RATE);o[k:,0]+=x[:-k,1]*g;o[k:,1]+=x[:-k,0]*g
    return x+wet*np.stack([lp(o[:,0],4200),lp(o[:,1],4200)],1)
f=int((DUR-1.0)*RATE);MUS[f:]*=np.linspace(1,0,N-f)[:,None]**1.4
X=room(MUS,.26)+room(DR,.08)+room(SFX,.10)*1.1;pk=np.abs(X).max();X*=.8/pk
rms=lambda x:round(20*np.log10(np.sqrt((x**2).mean())+1e-9),1)
sf.write('music.wav',X,RATE,subtype='PCM_24');print('配乐',DUR,'秒 峰值',round(float(pk),2),'音乐',rms(MUS),'鼓',rms(DR),'音效',rms(SFX));print('每小节响度',[rms(X[int(b*B*RATE):int((b+1)*B*RATE)]) for b in range(17)])
