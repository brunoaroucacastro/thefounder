/* 1.93 · ícones em pixel art 12×12 no lugar dos emojis. Contorno sempre no tom escuro do material. */
(function(root){
 const PAL={n:'#252D49',N:'#46516F',k:'#151B30',w:'#FFF5DF',c:'#F3E3BD',C:'#D2B98C',y:'#FFD477',a:'#F4AB2D',A:'#C87516',p:'#F29A91',r:'#D6534F',R:'#913735',q:'#A5E6B5',g:'#48B875',G:'#267347',s:'#9AD7FF',b:'#41ADFB',B:'#1676B9',t:'#B58A61',m:'#7E5536',M:'#4B3020',u:'#C9ACDD',v:'#9876B7',V:'#60456F',l:'#D5D9D8',L:'#929C9D',D:'#505C60',o:'#88A51B',O:'#526B0D',f:'#F0C39A',i:'#F5C1C4',h:'#D98596',H:'#934E65',x:'#DD5D2D',X:'#9F3C20'};
 const E='............',rep=(r,n)=>Array(n).fill(r);
 const ART={
 box:[E,'.MMMMMMMMMM.','MttttcctttmM','MttttcctttmM','MMMMMMMMMMMM','MttttcctttmM','MttttcctttmM','MttttttttmmM','MttttttttmmM','MmmmmmmmmmmM','.MMMMMMMMMM.',E],
 horn:['........AA..','......AAaA..','...AAAaaaA.R','AAAaaaaaaARr','AyyaaaaaaARr','AyyaaaaaaARr','AAAaaaaaaARr','...AAAaaaA.R','..AaA.AAaA..','..AaA...AA..','..AAA.......',E],
 die:[E,'.DDDDDDDDDD.','.DwwwwwwwwD.','.DwkkwwkkwD.','.DwkkwwkkwD.','.DwwwwwwwwD.','.DwwwwwwwwD.','.DwkkwwkkwD.','.DwkkwwkkwD.','.DwwwwwwwwD.','.DDDDDDDDDD.',E],
 lock:['...DDDDDD...','..DLLLLLLD..','..DLDDDDLD..','..DLD..DLD..','.AAAAAAAAAA.','.AaaaaaaayA.','.AaaMMaaayA.','.AaaMMaaayA.','.AaaaMaaaaA.','.AaaaaaaaaA.','.AAAAAAAAAA.',E],
 bulb:['...AAAAAA...','..AyyyyyyA..','.AywyyyyyaA.','.AywyyyyyaA.','.AyyyyyyyaA.','..AyyayyaA..','...AyayaA...','...AyayaA...','....DDDD....','....DLLD....','....DDDD....','.....DD.....'],
 book:[E,'..BBBBBBBB..','.BbbbbbbbbB.','.BbwwwwwbbB.','.BbwwwwwbbB.','.BbbbbbbbbB.','.BbbbbbbbbB.','.BbbbbbbbbB.','.BwwwwwwwwB.','.BwwwwwwwwB.','..BBBBBBBB..',E],
 bolt:['......AAAA..','.....AyyA...','....AyyA....','...AyyA.....','..AyyyAAAA..','..AyyyyyyA..','..AAAAyyA...','.....AyA....','....AyA.....','...AyA......','...AA.......',E],
 people:[E,'.MMMM.......','.MffM.mmmm..','.MffM.mffm..','.MffM.mffm..','..ff..mffm..','BBBBBB.ff...','BbbbbBRRRRR.','BbbbbBrrrrrR','BbbbbBrrrrrR','BbbbbBrrrrrR',E],
 chat:[E,'.NNNNNNNNNN.','NwwwwwwwwwwN','NwwwwwwwwwwN','NwNNwNNwNNwN','NwNNwNNwNNwN','NwwwwwwwwwwN','NwwwwwwwwwwN','.NNNwwNNNNN.','...NwN......','...NN.......',E],
 bag:['...mmmmm....','....mtm.....','....MMM.....','...mttttm...','..mttttttm..','.mtttyytttm.','.mttyyyyttm.','.mttyAAyttm.','.mttyyyyttm.','.mtttyytttm.','..mmmmmmmm..',E],
 target:[E,'...RRRRRR...','..RrrrrrrR..','.RrwwwwwwrR.','.RrwrrrrwrR.','.RrwrwwrwrR.','.RrwrwwrwrR.','.RrwrrrrwrR.','.RrwwwwwwrR.','..RrrrrrrR..','...RRRRRR...',E],
 hammer:['..DDDDDDD...','.DLLLLLLLD..','.DLLLLLLLLD.','..DDDmMDDDD.',...rep('....mtM.....',6),'....MMM.....',E],
 bank:['.....AA.....','....AaaA....','..AAaaaaAA..','.AaaaaaaaaA.','AAAAAAAAAAAA',...rep('..cCNcCNcC..',4),'.CCCCCCCCCC.','CCCCCCCCCCCC',E],
 phones:['...VVVVVV...','..VvvvvvvV..','.VvVVVVVVvV.','.VvV....VvV.','.VvV....VvV.','VVVV....VVVV','VuvV....VuvV','VuvV....VuvV','VvvV....VvvV','VvvV....VvvV','.VV......VV.',E],
 case:[E,'....MMMM....','....M..M....','.MMMMMMMMMM.','MttttttttttM','MmmmmaammmmM','MMMMMaaMMMMM','MmmmmmmmmmmM','MmmmmmmmmmmM','MmmmmmmmmmmM','.MMMMMMMMMM.',E],
 star:['.....AA.....','.....AA.....','....AyyA....','....AyyA....','AAAAAyyAAAAA','.AyyyyyyyaA.','..AyyyyyaA..','...AyyyaA...','..AyyyyyaA..','..AyyAAyaA..','.AyAA..AAaA.','.AA......AA.'],
 puzzle:[E,'....GGG.....','....GgG.....','.GGGGgGGGG..','.GgggggggG..','.GgggggggGGG','.GgggggggggG','.GgggggggGGG','.GgggggggG..','.GgggggggG..','.GGGGGGGGG..',E],
 tag:[E,'.....AAAAAA.','....AaaaaaA.','...AaaaaMaA.','..AaaaaaaaA.','.AaaaaaaaaA.','AaaaaaaaaA..','AaaaaaaaA...','.AaaaaaA....','..AaaaA.....','...AAA......',E],
 card:[E,'...NNNNNNN..','..NwwwwwwwN.','..NwrwwwwwN.','..NwwwrwwwN.','..NwwrrrwwN.','..NwrrrrrwN.','..NwwrrrwwN.','..NwwwrwwwN.','..NwwwwwrwN.','...NNNNNNN..',E],
 truck:[E,E,'RRRRRRR.....','RrrrrrRRRR..','RrrrrrRssRR.','RrrrrrRssrR.','RrrrrrRrrrrR','RrrrrrRrrrrR','RRDDRRRRDDRR','.DLLD..DLLD.','..DD....DD..',E],
 spark:['........y...','...a....a...','...a..yaaay.','..aya...a...','aayyyaa.y...','..aya.......','...a.....a..','...a....aya.','.........a..','..a.........','.aya........','..a.........'],
 bill:[E,E,'GGGGGGGGGGGG','GggggggggggG','GgggGGGggggG','GggGwwwGgggG','GggGwwwGgggG','GgggGGGggggG','GggggggggggG','GGGGGGGGGGGG',E,E],
 cart:[E,'DD..........','.DD.........','..DDDDDDDDDD','..DLLLLLLLLD','..DLDLDLDLD.','...DLLLLLLD.','...DDDDDDD..','...D........','...DDDDDDDD.','....DD..DD..','....DD..DD..'],
 up:[E,'NNNNNNNNNNNN','NwwwwwwwwwwN','NwwwwwwGGGwN','NwwwwwwwGGwN','NwwGwwwGwGwN','NwGwGwGwwwwN','NwGwwGwwwwwN','NGwwwwwwwwwN','NwwwwwwwwwwN','NNNNNNNNNNNN',E],
 down:[E,'NNNNNNNNNNNN','NwwwwwwwwwwN','NrwwwwwwwwwN','NwrwwrwwwwwN','NwrwrwrwwwwN','NwwrwwwrwrwN','NwwwwwwwrrwN','NwwwwwwrrrwN','NwwwwwwwwwwN','NNNNNNNNNNNN',E],
 bars:[E,'N........BB.','N.......BbB.','N.......BbB.','N...BBB.BbB.','N...BbB.BbB.','N.A.BbB.BbB.','NAaABbB.BbB.','NAaABbB.BbB.','NAaABbB.BbB.','NNNNNNNNNNNN',E],
 clock:['....DDDD....','.....DD.....','...DDDDDD...','..DwwwwwwD..','.DwwwrwwwwD.','.DwwwrwwwwD.','.DwwwrrrwwD.','.DwwwwwwwwD.','.DwwwwwwwwD.','..DwwwwwwD..','...DDDDDD...',E],
 compass:[E,'...AAAAAA...','..AwwwwwwA..','.AwwwwwrrwA.','.AwwwwrrwwA.','.AwwwrrwwwA.','.AwwwBBwwwA.','.AwwBBwwwwA.','.AwBBwwwwwA.','..AwwwwwwA..','...AAAAAA...',E],
 shake:[E,E,'BB........RR','BbB.MMMM.RrR','BbbMffffMrrR','BbbfffffffrR','BbbfffMfffrR','BbbMfffMfMrR','BB..MffMM.RR','.....MM.....',E,E],
 scope:['....DDD.....','...DLLD.....','...DLLLD....','....DLLD....','....DLLLD...','.....DLLDD..','.....DDDNND.','........DND.','..DDDDD.DND.','.......DNND.','.DDDDDDDDD..','.DNNNNNNND..'],
 phone:['...NNNNNN...','..NnnnnnnN..','..NssssssN..','..NssssssN..','..NsbbssbN..','..NssssssN..','..NsbbbbsN..','..NssssssN..','..NssssssN..','..NnnwwnnN..','...NNNNNN...',E],
 cal:[E,'..N......N..','.RRRRRRRRRR.','.RrrrrrrrrR.','.RRRRRRRRRR.','.NwwwwwwwwN.','.NwNwNwNwwN.','.NwwwwwwwwN.','.NwNwrwNwwN.','.NwwwwwwwwN.','.NNNNNNNNNN.',E],
 party:['....r....b..','.b.....a....','....a....r..','..a..r......','....AA..a.b.','...AyyA.....','..AyayyA.g..','..AyyayA....','.AyayAA...b.','.AyAA.......','AAA.........',E],
 lens:[E,'...NNNN.....','..NssssN....','.NswwsssN...','.NswssssN...','.NssssssN...','.NssssssN...','..NssssNN...','...NNNNmmM..','......MmmmM.','.......MmmM.','........MM..'],
 happy:[E,'...AAAAAA...','..AyyyyyyA..','.AyyyyyyyyA.','.AykyyyykyA.','.AykyyyykyA.','.AyyyyyyyyA.','.AykyyyykyA.','.AyykkkkyyA.','..AyyyyyyA..','...AAAAAA...',E],
 flat:[E,'...AAAAAA...','..AyyyyyyA..','.AyyyyyyyyA.','.AykyyyykyA.','.AykyyyykyA.','.AyyyyyyyyA.','.AyyyyyyyyA.','.AyykkkkyyA.','..AyyyyyyA..','...AAAAAA...',E],
 sad:[E,'...AAAAAA...','..AyyyyyyA..','.AyyyyyyyyA.','.AykyyyykyA.','.AykyyyykyA.','.AyyyyyyyyA.','.AyykkkkyyA.','.AykyyyykyA.','..AyyyyyyA..','...AAAAAA...',E],
 tired:[E,'...AAAAAA...','..AyyyyyyA..','.AyyyyyyyyA.','.AyyyyyyyyA.','.AkkyyyykkA.','.AyyyyyyyyA.','.AyyykkyyyA.','.AyyykkyyyA.','..AyyyyyyA..','...AAAAAA...',E],
 zzz:[E,'.bbbbbb.....','....bb......','...bb.......','..bb........','.bbbbbb.....','........bbbb','..........b.','.........b..','........bbbb',E,E],
 ball8:[E,'...nnnnnn...','..nNNnnnnn..','.nNnwwwwnnn.','.nnwwkkwwnn.','.nnwkwwkwnn.','.nnwwkkwwnn.','.nnwkwwkwnn.','.nnnwkkwnnn.','..nnnnnnnn..','...nnnnnn...',E],
 tree:['....OOOO....','..OOooooOO..','.OoooooooOO.','.OoooooooooO','OoooooooOooO','OooOoooooooO','.OOooooooOO.','..OOOMMOOO..','.....MmM....','.....MmM....','....MMmMM...',E],
 wrench:['.......DD...','......DLD...','......DLD.DD','......DLLDLD','.....DLLLLLD','....DLLLDDD.','...DLLLD....','..DLLLD.....','.DLLLD......','DLLLD.......','DLLD........','.DD.........'],
 cup:[E,'.AAAAAAAAAA.','AyAyyyyaaAyA','AyAyyyyaaAyA','AyAyyyyaaAyA','.AAyyyyaaAA.','...AyyaaA...','....AyaA....','.....AA.....','....AyaA....','..MMMMMMMM..','..MmmmmmmM..'],
 loop:[E,'.......BB...','..BBBBBbbB..','.BbbbbbbbbB.','.BbBBBBbbB..','.BB....BB.BB','BB.BB....BB.','..BbbBBBBbB.','.BbbbbbbbbB.','..BbbBBBBB..','...BB.......',E],
 call:[E,'.RR.........','RrrR........','RrrrR.......','.RrrR.......','.RrrR.......','..RrrR......','...RrrRRRR..','....RrrrrrR.','.....RrrrrR.','......RRRR..',E],
 volley:[E,'...CCCCCC...','..CwwCwwbC..','.CwwCwwCbbC.','.CCCwwCwwbC.','.CbbCwCwwwC.','.CbbbCCCCCC.','.CwbbCwwwwC.','.CwwwCbbbbC.','..CwwCbbbC..','...CCCCCC...',E],
 mail:[E,E,'NNNNNNNNNNNN','NNwwwwwwwwNN','NwNwwwwwwNwN','NwwNwwwwNwwN','NwwwNwwNwwwN','NwwwwNNwwwwN','NwwwwwwwwwwN','NwwwwwwwwwwN','NNNNNNNNNNNN',E],
 ruler:['.B..........','.BB.........','.BbB........','.BbbB.......','.BbbbB......','.BbBbbB.....','.BbBBbbB....','.BbB.BbbB...','.BbBBBBbbB..','.BbbbbbbbbB.','.BBBBBBBBBBB',E],
 tower:['..NNNNNNNN..','..NLLLLLLN..','..NsLssLsN..','..NLLLLLLN..','..NsLssLsN..','..NLLLLLLN..','..NsLssLsN..','..NLLLLLLN..','..NLLmmLLN..','..NLLmmLLN..','NNNNNNNNNNNN',E],
 mouse:[E,'...DDDDDD...','..DllDDllD..','..DllDDllD..','..DllDDllD..','..DDDDDDDD..','..DllllllD..','..DllllllD..','..DlllllLD..','..DllllLLD..','...DDDDDD...',E],
 fire:['.....R......','....RrR.....','....RrrR....','...RrrrR.R..','..RrrrrrRrR.','..RrarrrrrR.','.RrraarrarR.','.RraayararR.','.RraayyaarR.','..RrayyarR..','...RRRRRR...',E],
 keys:[E,E,E,'DDDDDDDDDDDD','DlDlDlDlDllD','DDDDDDDDDDDD','DllDlDlDlDlD','DDDDDDDDDDDD','DlDllllllDlD','DDDDDDDDDDDD',E,E],
 doc:['..NNNNNN....','..NwwwwNN...','..NwwwwNwN..','..NwwwwNNNN.','..NwNNNwwwN.','..NwwwwwwwN.','..NwNNNNNwN.','..NwwwwwwwN.','..NwNNNNNwN.','..NwwwwwwwN.','..NNNNNNNNN.',E],
 no:[E,'.RR......RR.','RrrR....RrrR','.RrrR..RrrR.','..RrrRRrrR..','...RrrrrR...','...RrrrrR...','..RrrRRrrR..','.RrrR..RrrR.','RrrR....RrrR','.RR......RR.',E],
 yes:[E,'..........GG','.........GgG','........GggG','GG.....GggG.','GgG...GggG..','GggG.GggG...','.GggGggG....','..GgggG.....','...GgG......','....G.......',E],
 sand:['.MMMMMMMMMM.','..MssssssM..','..MsyyyysM..','...MyyyyM...','....MyyM....','.....MM.....','....MysM....','...MssysM...','..MsyyyysM..','..MyyyyyyM..','.MMMMMMMMMM.',E],
 screen:[E,'.NNNNNNNNNN.','.NssssssssN.','.NswwsssssN.','.NswssssssN.','.NssssssssN.','.NssssssssN.','.NNNNNNNNNN.','....NLLN....','..NNNNNNNN..',E,E],
 mug:['...l..l.....','..l..l......','...l..l.....','.DDDDDDDD...','.DMMMMMMDDD.','.DwwwwwwD.D.','.DwwwwwwD.D.','.DwwwwwwDDD.','.DwwwwwwD...','..DwwwwD....','DDDDDDDDDD..',E],
 moon:['...AAAA.....','..AyyA......','.AyyA.......','.AyyA.......','AyyyA.......','AyyyA.......','AyyyyA....A.','.AyyyyAAAAA.','.AyyyyyyyyA.','..AyyyyyyA..','...AAAAAA...',E],
 stick:['.....RR.....','....RrrR....','....RrrR....','.....RR.....','.....LL.....','.....LL.....','..NNNLLNNN..','.NaaNNNNNNN.','.NaaNNNNNNN.','.NNNNNNNNNN.','nnnnnnnnnnnn',E],
 point:[E,'......A.....','......AA....','......AaA...','AAAAAAAaaA..','AaaaaaaaaaA.','AaaaaaaaaaA.','AAAAAAAaaA..','......AaA...','......AA....','......A.....',E],
 tube:['...DDDDDD...','....DssD....','....DssD....','....DssD....','...DssssD...','..DssssssD..','..DvvvvvvD..','.DvvuvvvvvD.','.DvvvvvuvvD.','.DvvvvvvvvD.','..DDDDDDDD..',E],
 film:[E,'.NN..NN.....','NLLNNLLN....','NLLNNLLN....','.NNNNNN.....','NNNNNNNN..NN','NnnnnnnNNNLN','NnnrnnnNNLLN','NnnnnnnNNNLN','NNNNNNNN..NN',E,E],
 bin:['....DDDD....','.DDDDDDDDDD.','.DLLLLLLLLD.','.DDDDDDDDDD.',...rep('..DLDLLDLD..',6),'..DDDDDDDD..',E],
 news:[E,'NNNNNNNNNN..','NwwwwwwwwNNN','NwNNNNNNwNwN','NwwwwwwwwNwN','NwNNNwNNwNwN','NwNNNwwwwNwN','NwNNNwNNwNwN','NwwwwwwwwNwN','NwwwwwwwwNwN','.NNNNNNNNNN.',E],
 grad:[E,'.....NN.....','...NNnnNN...','.NNnnnnnnNN.','NnnnnnnnnnnN','.NNnnnnnnNNa','..NNNnnNNN.a','..NnnNNnnN.a','..NnnnnnnNaa','...NNNNNN.aa',E,E],
 cell:[E,'....DDDD....','..DDDDDDDD..','..DggggggD..','..DggggggD..','..DDDDDDDD..','..DggggggD..','..DggggggD..','..DDDDDDDD..','..DggggggD..','..DDDDDDDD..',E],
 medal:['..RR....BB..','..RrR..BbB..','...RrRBbB...','....RrbB....','....AAAA....','...AyyyyA...','..AyyaayyA..','..AyaaaayA..','..AyyaayyA..','...AyyyyA...','....AAAA....',E],
 hand:[E,'...MMMMMM...','..MfMfMfMM..','..MfMfMfMfM.','..MfMfMfMfM.','MMMfffffffM.','MfMfffffffM.','MffffffffM..','.MfffffffM..','..MfffffM...','...MMMMM....',E],
 warn:['.....AA.....','....AyyA....','....AyyA....','...AykkyA...','...AykkyA...','..AyykkyyA..','..AyykkyyA..','.AyyyyyyyyA.','.AyyykkyyyA.','AyyyyyyyyyyA','AAAAAAAAAAAA',E],
 copy:['NNNNNNN.....','NwwwwwN.....','NwwwwwN.....','NwwNNNNNNN..',...rep('NwwNsssssN..',3),'NNNNsssssN..','...NsssssN..','...NsssssN..','...NNNNNNN..',E],
 home:['.....RR.....','....RrrR....','...RrrrrR...','..RrrrrrrR..','.RrrrrrrrrR.','RRRRRRRRRRRR','.CccccccccC.','.CcssccmmcC.','.CcssccmmcC.','.CcccccmmcC.','.CCCCCCCCCC.',E],
 cone:['....iiii....','...iiiiii...','..iiiiihhi..','..iiiihhhi..','..AAAAAAAA..','...AaAaAA...','...AAaAaA...','....AaAA....','....AAaA....','.....AA.....','.....AA.....',E],
 shop:['....RRRR....','...R....R...','...R....R...','..RRRRRRRR..','..RrrrrrrR..','..RrwwwwrR..','..RrwrrwrR..','..RrwwwwrR..','..RrrrrrrR..','..RrrrrrrR..','..RRRRRRRR..',E],
 note:['....VVVVVVV.','....VvvvvvV.','....VVVVVVV.',...rep('....VV...VV.',4),'..VVVV.VVVV.','.VvvVVVvvVV.','.VvvV.VvvV..','..VV...VV...',E],
 sun:['.....AA.....','.A...AA...A.','..A.AAAA.A..','...AyyyyA...','..AyyyyyyA..','AAAyyyyyyAAA','AAAyyyyyyAAA','..AyyyyyyA..','...AyyyyA...','..A.AAAA.A..','.A...AA...A.','.....AA.....'],
 coin:[E,'...AAAAAA...','..AyyyyyaA..','.AyyAAAyyaA.','.AyAyyyyyaA.','.AyyAAyyyaA.','.AyyyyAyyaA.','.AyAAAyyyaA.','.AyyyyyyyaA.','..AyyyyaaA..','...AAAAAA...',E],
 pin:['....RRRR....','...RrrrrR...','...RrwrrR...','...RrrrrR...','....RrrR....','...RrrrrR...','..RRRRRRRR..','.....DD.....','.....DD.....','.....DD.....','......D.....',E],
 pen:['........RRR.','.......AaRrR','......AaaARR','.....AaaaA..','....AaaaA...','...AaaaA....','..AaaaA.....','.MaaaA......','.MffA.......','.kMM........',E,E],
 gear:['.....DD.....','..D.DLLD.D..','.DLDLLLLDLD.','..DLLLLLLD..','.DLLLDDLLLD.','DLLLD..DLLLD','DLLLD..DLLLD','.DLLLDDLLLD.','..DLLLLLLD..','.DLDLLLLDLD.','..D.DLLD.D..','.....DD.....'],
 pig:[E,'.HH......HH.','HhhHHHHHHhhH','HhhhhhhhhhhH','.HhkhhhhkhH.','.HhhhhhhhhH.','.HhhiiiihhH.','.HhiHiiHihH.','.HhhiiiihhH.','..HhhhhhhH..','...HHHHHH...',E],
 rocket:['.....RR.....','....RrrR....','....DwwD....','...DwwwwD...','...DwbbwD...','...DwbbwD...','...DwwwwD...','..RDwwwwDR..','.RrDwwwwDrR.','.RRDDDDDDRR.','....ayya....','.....aa.....'],
 sign:[E,'MMMMMMMMMMMM','MttttttttttM','MtMMMtMMMMtM','MttttttttttM','MtMMMMMtMMtM','MttttttttttM','MMMMMMMMMMMM',...rep('.....MM.....',3),E],
 calc:['..NNNNNNNN..','..NqqqqqqN..','..NqqqqqqN..','..NNNNNNNN..','..NwNwNwaN..','..NNNNNNNN..','..NwNwNwaN..','..NNNNNNNN..','..NwNwNwaN..','..NNNNNNNN..',E,E],
 door:['..MMMMMMMM..','..MttttttM..','..MtmmmmtM..','..MtmmmmtM..','..MtmmmmtM..','..MttttttM..','..MttttatM..','..MtmmmmtM..','..MtmmmmtM..','..MttttttM..','..MMMMMMMM..',E],
 heart:[E,'..RRR..RRR..','.RrrrRRrrrR.','RrprrrrrrrrR','RrprrrrrrrrR','RrrrrrrrrrrR','.RrrrrrrrrR.','..RrrrrrrR..','...RrrrrR...','....RrrR....','.....RR.....',E],
 gift:['..RrR..RrR..','...RRRRRR...','BBBBBrrBBBBB','BbbbbrrbbbbB','BBBBBrrBBBBB',...rep('.BbbbrrbbbB.',5),'.BBBBRRBBBB.',E],
 shirt:[E,'.BBB....BBB.','BbbbBBBBbbbB','BbbbbbbbbbbB','BBBbbbbbbBBB',...rep('..BbbbbbbB..',5),'..BBBBBBBB..',E],
 plant:[E,'....OO..OO..','.OO.OoOOoO..','.OoOOooooO..','..OooOoOO...','...OOoO.....','.....O......','..XXXXXXXX..','..XxxxxxxX..','...XxxxxX...','...XXXXXX...',E],
 cloud:[E,E,'....LLLL....','...LwwwwL...','.LLwwwwwLL..','LwwwwwwwwwL.','LwwwwwwwwwwL','LwwwwwwwwwwL','.LLLLLLLLLL.',E,E,E],
 hole:[E,E,E,E,'...NNNNNN...','.NNkkkkkkNN.','NkkkkkkkkkkN','NkkkkkkkkkkN','.NNkkkkkkNN.','...NNNNNN...',E,E],
 flag:[E,'.MM.........','.MMRRRRRRRR.','.MMRrrrrrrR.','.MMRrrrrrrR.','.MMRrrrrrrR.','.MMRRRRRRRR.','.MM.........','.MM.........','.MM.........','.MM.........',E],
 stop:[E,E,'..NNNNNNNN..',...rep('..NwwwwwwN..',6),'..NNNNNNNN..',E,E],
 pausa:[E,E,...rep('..aaa..aaa..',8),E,E],
 fast:[E,E,'.a.....a....','.aa....aa...','.aaa...aaa..','.aaaa..aaaa.','.aaaa..aaaa.','.aaa...aaa..','.aa....aa...','.a.....a....',E,E],
 sofa:[E,E,'..BBBBBBBB..','.BbbbbbbbbB.','.BbbbbbbbbB.','BBBbbbbbbBBB','BsBbbbbbbBsB','BsBBBBBBBBsB','BssssssssssB','BBBBBBBBBBBB','.MM......MM.',E],
 hat:[E,'...nnnnnn...','...nNnnnn...','...nNnnnn...','...nNnnnn...','...nNnnnn...','...rrrrrr...','...rrrrrr...','nnnnnnnnnnnn','nnnnnnnnnnnn',E,E]
 };
 const MAP={};const add=(k,s)=>{for(const ch of s.split(' '))MAP[ch]=k;};
 add('box','📦');add('horn','📣 📢');add('die','🎲');add('lock','🔒');add('bulb','💡');add('book','📘 📚');add('bolt','⚡');add('people','👥 ♟');add('chat','💬 🗣');add('bag','💰 👛');add('target','🎯');add('hammer','⚒ 🔨');add('bank','🏦');add('phones','🎧');add('case','💼');add('star','⭐');add('puzzle','🧩');add('tag','🏷');add('card','🃏');add('truck','🚚');add('spark','✨ 🆕 💥');add('bill','💸 💵');add('cart','🛒');add('up','📈');add('down','📉');add('bars','📊 📶');add('clock','⏱ ⏰');add('compass','🧭');add('shake','🤝');add('scope','🔬');add('phone','📱');add('cal','📅');add('party','🎉');add('lens','🔎 🔍 🕵');add('happy','😄 😀 🙂 😂 😏');add('flat','😐 🤐');add('sad','😟 😕 😬');add('tired','😴 🥱');add('zzz','💤');add('ball8','🎱');add('tree','🌳');add('wrench','🔧 🛠');add('cup','🏆');add('loop','🔁 ♻');add('call','📞');add('volley','🏐');add('mail','✉ 📨 📬');add('ruler','📐');add('tower','🏢 🏭 🌇');add('mouse','🖱');add('fire','🔥');add('keys','⌨');add('doc','📄 📋 📝 🧾 🗂 📇');add('no','❌');add('yes','✔ ✅');add('sand','⏳ ⌛');add('screen','📺 💻 🖥');add('mug','☕');add('moon','🌙');add('stick','🕹 🎮');add('point','👉');add('tube','🧪');add('film','🎥');add('bin','🗑');add('news','📰 🗞');add('grad','🎓');add('cell','🔋');add('medal','🏅 🎖 🥇 🥈');add('hand','✋ 🙏 🤷 💪');add('warn','⚠');add('copy','🪞');add('home','🏠 🏡 🏪');add('cone','🍦');add('shop','🛍');add('note','🎵');add('sun','☀');add('coin','🪙');add('pin','📌 📍');add('pen','✍ ✏');add('gear','⚙');add('pig','🐷');add('rocket','🚀');add('sign','🪧');add('calc','🧮');add('door','🚪');add('heart','❤ 💗');add('gift','🎁');add('shirt','👕');add('plant','🪴 🌿');add('cloud','☁');add('hole','🕳');add('flag','🏳');add('stop','⏹');add('pausa','⏸');add('fast','⏩ ⏭');add('sofa','🛋');add('hat','🎩');
 const uri={};
 function src(k){if(uri[k])return uri[k];let r='';ART[k].forEach((row,y)=>{for(let x=0;x<12;){const ch=row[x];if(ch==='.'){x++;continue;}let w=1;while(row[x+w]===ch)w++;r+='<path fill="'+PAL[ch]+'" d="M'+x+' '+y+'h'+w+'v1h-'+w+'z"/>';x+=w;}});
  return uri[k]='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" shape-rendering="crispEdges">'+r+'</svg>');}
 const keyOf=s=>MAP[s]||MAP[String(s).replace(/️/g,'')]||null;
 const html=(k,cls)=>'<i class="pxe '+(cls||'')+'" aria-hidden="true" style="background-image:url(&quot;'+src(k)+'&quot;)"></i>';
 // desenha no canvas, com cada pixel do ícone valendo s unidades
 function draw(c,ch,x,y,s){s=s||2;const k=ART[ch]?ch:keyOf(ch);if(!k)return false;const ox=Math.round(x-6*s),oy=Math.round(y-6*s);ART[k].forEach((row,j)=>{for(let i=0;i<12;i++){const p=row[i];if(p!=='.'){c.fillStyle=PAL[p];c.fillRect(ox+i*s,oy+j*s,s,s);}}});return true;}
 const RE=new RegExp('('+Object.keys(MAP).join('|')+')\\uFE0F?','gu'),HAS=new RegExp(RE.source,'u'),SKIP=/^(SCRIPT|STYLE|TEXTAREA|OPTION|TITLE|INPUT)$/;
 function swap(n){const t=n.nodeValue,p=n.parentNode;if(!p||!HAS.test(t)||SKIP.test(p.nodeName)||p.namespaceURI!=='http://www.w3.org/1999/xhtml')return;
  const f=document.createDocumentFragment();let last=0;RE.lastIndex=0;for(let m;(m=RE.exec(t));){if(m.index>last)f.appendChild(document.createTextNode(t.slice(last,m.index)));const i=document.createElement('i');i.className='pxe';i.setAttribute('aria-hidden','true');i.style.backgroundImage='url("'+src(keyOf(m[1]))+'")';f.appendChild(i);last=m.index+m[0].length;}
  if(last<t.length)f.appendChild(document.createTextNode(t.slice(last)));p.replaceChild(f,n);}
 function walk(n){if(n.nodeType===3)return swap(n);if(n.nodeType!==1||!HAS.test(n.textContent))return;const w=document.createTreeWalker(n,4),L=[];while(w.nextNode())L.push(w.currentNode);L.forEach(swap);}
 function start(){if(typeof MutationObserver==='undefined'||!document.createTreeWalker)return;walk(document.body);new MutationObserver(M=>{for(const m of M){if(m.type==='characterData')swap(m.target);else m.addedNodes.forEach(walk);}}).observe(document.body,{childList:true,subtree:true,characterData:true});}
 root.PixelIcons={ART,MAP,src,html,draw,keyOf,walk};
 if(typeof document!=='undefined'&&document.body)try{start();}catch(e){}
})(typeof window!=='undefined'?window:globalThis);
