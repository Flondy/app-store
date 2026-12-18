import sys,re
page,js=sys.argv[1],sys.argv[2]
h=open(page,encoding='utf-8').read(); S=open(js,encoding='utf-8').read()
n=h.count('/*S*/'); assert n==1 and h.count('/*S_END*/')==1, 'Marker fehlt'
i=h.index('/*S*/')+5; j=h.index('/*S_END*/')
h=h[:i]+S+h[j:]
open(page,'w',encoding='utf-8').write(h); print('eingesetzt',len(S),'Bytes')
