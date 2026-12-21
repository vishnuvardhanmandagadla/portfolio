import sys,glob,cv2,numpy as np
d,cols,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); f=sorted(glob.glob(d+"/*.png")); I=[]
for x in f:
    i=cv2.imread(x); i=cv2.resize(i,(w,w*i.shape[0]//i.shape[1]),interpolation=cv2.INTER_AREA); cv2.putText(i,x[-8:-4],(8,i.shape[0]-10),0,.6,(255,255,255),1); I.append(i)
while len(I)%cols: I.append(I[0]*0)
cv2.imwrite(d+"/../sheet.png",np.vstack([np.hstack(I[k:k+cols]) for k in range(0,len(I),cols)]))
