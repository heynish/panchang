var Mg=Object.create;var Co=Object.defineProperty;var Sg=Object.getOwnPropertyDescriptor;var bg=Object.getOwnPropertyNames;var Ag=Object.getPrototypeOf,wg=Object.prototype.hasOwnProperty;var Tg=(n,t)=>()=>(n&&(t=n(n=0)),t);var Eg=(n,t)=>()=>(t||n((t={exports:{}}).exports,t),t.exports),jd=(n,t)=>{for(var e in t)Co(n,e,{get:t[e],enumerable:!0})},Qd=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of bg(t))!wg.call(n,s)&&s!==e&&Co(n,s,{get:()=>t[s],enumerable:!(i=Sg(t,s))||i.enumerable});return n};var Rg=(n,t,e)=>(e=n!=null?Mg(Ag(n)):{},Qd(t||!n||!n.__esModule?Co(e,"default",{value:n,enumerable:!0}):e,n)),Cg=n=>Qd(Co({},"__esModule",{value:!0}),n);var r1={};jd(r1,{AU_PER_LY:()=>fm,AngleBetween:()=>mh,AngleFromSun:()=>Wr,Apsis:()=>Bs,ApsisKind:()=>ji,AstroTime:()=>ui,Atmosphere:()=>Nm,AtmosphereInfo:()=>Ql,AxisInfo:()=>co,BackdatePosition:()=>Im,BaryState:()=>Kv,Body:()=>F,CALLISTO_RADIUS_KM:()=>lv,C_AUDAY:()=>fh,CalcMoonCount:()=>Am,CombineRotation:()=>es,Constellation:()=>EM,ConstellationInfo:()=>ih,CorrectLightTravel:()=>Pm,DEG2RAD:()=>ot,DefineStar:()=>wv,DeltaT_EspenakMeeus:()=>W0,DeltaT_JplHorizons:()=>Ev,EUROPA_RADIUS_KM:()=>ov,EclipseEvent:()=>ch,EclipseKind:()=>Ln,Ecliptic:()=>io,EclipticCoordinates:()=>Xl,EclipticGeoMoon:()=>Is,EclipticLongitude:()=>Os,Elongation:()=>Fm,ElongationEvent:()=>nh,Equator:()=>ho,EquatorFromVector:()=>Q0,EquatorialCoordinates:()=>Vr,GANYMEDE_RADIUS_KM:()=>cv,GeoEmbState:()=>Y0,GeoMoon:()=>pn,GeoMoonState:()=>uo,GeoVector:()=>Sn,GlobalSolarEclipseInfo:()=>oh,GravitySimulator:()=>G0,HOUR2RAD:()=>A0,HelioDistance:()=>Ls,HelioState:()=>Kl,HelioVector:()=>li,Horizon:()=>vh,HorizonFromVector:()=>gM,HorizontalCoordinates:()=>$l,HourAngle:()=>oM,HourAngleEvent:()=>th,IO_RADIUS_KM:()=>av,IdentityMatrix:()=>pM,Illumination:()=>zl,IlluminationInfo:()=>Zl,InverseRefraction:()=>zm,InverseRotation:()=>Yr,JUPITER_EQUATORIAL_RADIUS_KM:()=>iv,JUPITER_MEAN_RADIUS_KM:()=>rv,JUPITER_POLAR_RADIUS_KM:()=>sv,JupiterMoons:()=>Jv,JupiterMoonsInfo:()=>Jl,KM_PER_AU:()=>Se,LagrangePoint:()=>HM,LagrangePointFast:()=>s1,Libration:()=>Dv,LibrationInfo:()=>Wl,LocalSolarEclipseInfo:()=>lh,LunarEclipseInfo:()=>sh,MakeRotation:()=>Ov,MakeTime:()=>Bt,MassProduct:()=>R0,MoonPhase:()=>Z0,MoonQuarter:()=>jl,NextGlobalSolarEclipse:()=>UM,NextLocalSolarEclipse:()=>BM,NextLunarApsis:()=>uM,NextLunarEclipse:()=>NM,NextMoonNode:()=>GM,NextMoonQuarter:()=>eM,NextPlanetApsis:()=>fM,NextTransit:()=>zM,NodeEventInfo:()=>uh,NodeEventKind:()=>Pi,Observer:()=>Us,ObserverGravity:()=>Gv,ObserverState:()=>kv,ObserverVector:()=>Bv,PairLongitude:()=>K0,Pivot:()=>mM,PlanetOrbitalPeriod:()=>Tv,RAD2DEG:()=>De,RAD2HOUR:()=>V0,Refraction:()=>oo,RotateState:()=>bh,RotateVector:()=>Ns,RotationAxis:()=>sd,RotationMatrix:()=>Oe,Rotation_ECL_EQD:()=>Wm,Rotation_ECL_EQJ:()=>xM,Rotation_ECL_HOR:()=>$m,Rotation_ECT_EQD:()=>Xm,Rotation_ECT_EQJ:()=>vM,Rotation_EQD_ECL:()=>Hm,Rotation_EQD_ECT:()=>qm,Rotation_EQD_EQJ:()=>Th,Rotation_EQD_HOR:()=>ed,Rotation_EQJ_ECL:()=>Ah,Rotation_EQJ_ECT:()=>yM,Rotation_EQJ_EQD:()=>wh,Rotation_EQJ_GAL:()=>bM,Rotation_EQJ_HOR:()=>MM,Rotation_GAL_EQJ:()=>AM,Rotation_HOR_ECL:()=>SM,Rotation_HOR_EQD:()=>Gm,Rotation_HOR_EQJ:()=>Vm,Search:()=>$e,SearchAltitude:()=>sM,SearchGlobalSolarEclipse:()=>jm,SearchHourAngle:()=>aM,SearchLocalSolarEclipse:()=>t1,SearchLunarApsis:()=>Om,SearchLunarEclipse:()=>Km,SearchMaxElongation:()=>lM,SearchMoonNode:()=>i1,SearchMoonPhase:()=>ts,SearchMoonQuarter:()=>Lm,SearchPeakMagnitude:()=>hM,SearchPlanetApsis:()=>Bm,SearchRelativeLongitude:()=>$r,SearchRiseSet:()=>j0,SearchSunLongitude:()=>Dm,SearchTransit:()=>e1,SeasonInfo:()=>eh,Seasons:()=>cM,SetDeltaTFunction:()=>Rv,SiderealTime:()=>Tm,SphereFromVector:()=>td,Spherical:()=>Zi,StateVector:()=>Ne,SunPosition:()=>Mh,TransitInfo:()=>hh,Vector:()=>pe,VectorFromHorizon:()=>_M,VectorFromSphere:()=>Sh,VectorObserver:()=>zv,e_tilt:()=>Qi});function R0(n){switch(n){case F.Sun:return lo;case F.Mercury:return w0;case F.Venus:return T0;case F.Earth:return no;case F.Moon:return Vl;case F.EMB:return no+Vl;case F.Mars:return E0;case F.Jupiter:return Fr;case F.Saturn:return Or;case F.Uranus:return Br;case F.Neptune:return kr;case F.Pluto:return Sv;default:throw`Do not know mass product for body: ${n}`}}function Hl(n){if(n!==!0&&n!==!1)throw console.trace(),`Value is not boolean: ${n}`;return n}function de(n){if(!Number.isFinite(n))throw console.trace(),`Value is not a finite number: ${n}`;return n}function Rr(n){return n-Math.floor(n)}function mh(n,t){let e=n.x*n.x+n.y*n.y+n.z*n.z;if(Math.abs(e)<1e-8)throw"AngleBetween: first vector is too short.";let i=t.x*t.x+t.y*t.y+t.z*t.z;if(Math.abs(i)<1e-8)throw"AngleBetween: second vector is too short.";let s=(n.x*t.x+n.y*t.y+n.z*t.z)/Math.sqrt(e*i);return s<=-1?180:s>=1?0:De*Math.acos(s)}function vm(n){let t=bv.indexOf(n);return t>=0?Av[t]:null}function gh(n){let t=vm(n);return t&&t.dist>0?t:null}function wv(n,t,e,i){let s=vm(n);if(!s)throw`Invalid star body: ${n}`;if(de(t),de(e),de(i),t<0||t>=24)throw`Invalid right ascension for star: ${t}`;if(e<-90||e>90)throw`Invalid declination for star: ${e}`;if(i<1)throw`Invalid star distance: ${i}`;s.ra=t,s.dec=e,s.dist=i*fm}function Tv(n){if(n in hi)return hi[n].OrbitalPeriod;throw`Unknown orbital period for: ${n}`}function W0(n){var t,e,i,s,r,a,o;let c=2e3+(n-14)/pm;return c<-500?(t=(c-1820)/100,-20+32*t*t):c<500?(t=c/100,e=t*t,i=t*e,s=e*e,r=e*i,a=i*i,10583.6-1014.41*t+33.78311*e-5.952053*i-.1798452*s+.022174192*r+.0090316521*a):c<1600?(t=(c-1e3)/100,e=t*t,i=t*e,s=e*e,r=e*i,a=i*i,1574.2-556.01*t+71.23472*e+.319781*i-.8503463*s-.005050998*r+.0083572073*a):c<1700?(t=c-1600,e=t*t,i=t*e,120-.9808*t-.01532*e+i/7129):c<1800?(t=c-1700,e=t*t,i=t*e,s=e*e,8.83+.1603*t-.0059285*e+13336e-8*i-s/1174e3):c<1860?(t=c-1800,e=t*t,i=t*e,s=e*e,r=e*i,a=i*i,o=i*s,13.72-.332447*t+.0068612*e+.0041116*i-37436e-8*s+121272e-10*r-1699e-10*a+875e-12*o):c<1900?(t=c-1860,e=t*t,i=t*e,s=e*e,r=e*i,7.62+.5737*t-.251754*e+.01680668*i-.0004473624*s+r/233174):c<1920?(t=c-1900,e=t*t,i=t*e,s=e*e,-2.79+1.494119*t-.0598939*e+.0061966*i-197e-6*s):c<1941?(t=c-1920,e=t*t,i=t*e,21.2+.84493*t-.0761*e+.0020936*i):c<1961?(t=c-1950,e=t*t,i=t*e,29.07+.407*t-e/233+i/2547):c<1986?(t=c-1975,e=t*t,i=t*e,45.45+1.067*t-e/260-i/718):c<2005?(t=c-2e3,e=t*t,i=t*e,s=e*e,r=e*i,63.86+.3345*t-.060374*e+.0017275*i+651814e-9*s+2373599e-11*r):c<2050?(t=c-2e3,62.92+.32217*t+.005589*t*t):c<2150?(t=(c-1820)/100,-20+32*t*t-.5628*(2150-c)):(t=(c-1820)/100,-20+32*t*t)}function Ev(n){return W0(Math.min(n,17*pm))}function Rv(n){Mm=n}function nm(n){return n+Mm(n)/86400}function Cv(n,t,e){return new ui(n.ut+e*(t.ut-n.ut))}function Bt(n){return n instanceof ui?n:new ui(n)}function Pv(n){function t(d){return d%hv*Pr}let e=n.tt/36525,i=t(128710479305e-5+e*1295965810481e-4),s=t(335779.526232+e*17395272628478e-4),r=t(107226070369e-5+e*1602961601209e-3),a=t(450160.398036-e*69628905431e-4),o=Math.sin(a),c=Math.cos(a),l=(-172064161-174666*e)*o+33386*c,h=(92052331+9086*e)*c+15377*o,u=2*(s-r+a);return o=Math.sin(u),c=Math.cos(u),l+=(-13170906-1675*e)*o-13696*c,h+=(5730336-3015*e)*c-4587*o,u=2*(s+a),o=Math.sin(u),c=Math.cos(u),l+=(-2276413-234*e)*o+2796*c,h+=(978459-485*e)*c+1374*o,u=2*a,o=Math.sin(u),c=Math.cos(u),l+=(2074554+207*e)*o-698*c,h+=(-897492+470*e)*c-291*o,o=Math.sin(i),c=Math.cos(i),l+=(1475877-3633*e)*o+11817*c,h+=(73871-184*e)*c-1924*o,{dpsi:-135e-6+l*1e-7,deps:388e-6+h*1e-7}}function Sm(n){var t=n.tt/36525,e=((((-434e-10*t-576e-9)*t+.0020034)*t-1831e-7)*t-46.836769)*t+84381.406;return e/3600}function Qi(n){if(!Nl||Math.abs(Nl.tt-n.tt)>1e-6){let t=Pv(n),e=Sm(n),i=e+t.deps/3600;Nl={tt:n.tt,dpsi:t.dpsi,deps:t.deps,ee:t.dpsi*Math.cos(e*ot)/15,mobl:e,tobl:i}}return Nl}function bm(n,t){let e=n*ot,i=Math.cos(e),s=Math.sin(e);return[t[0],t[1]*i-t[2]*s,t[1]*s+t[2]*i]}function Iv(n,t){return bm(Sm(n),t)}function Ki(n){++Am;let t=n.tt/36525;function e(Et,kt){let Dt=[],Yt;for(Yt=0;Yt<=kt-Et;++Yt)Dt.push(0);return{min:Et,array:Dt}}function i(Et,kt,Dt,Yt){let Qt=[];for(let Pe=0;Pe<=kt-Et;++Pe)Qt.push(e(Dt,Yt));return{min:Et,array:Qt}}function s(Et,kt,Dt){let Yt=Et.array[kt-Et.min];return Yt.array[Dt-Yt.min]}function r(Et,kt,Dt,Yt){let Qt=Et.array[kt-Et.min];Qt.array[Dt-Qt.min]=Yt}let a,o,c,l,h,u,d,f,p,x,m,g,S,T,w,E,A,_,v,I,R,N,O,L=i(-6,6,1,4),B=i(-6,6,1,4);function W(Et,kt){return s(L,Et,kt)}function Z(Et,kt){return s(B,Et,kt)}function z(Et,kt,Dt){return r(L,Et,kt,Dt)}function tt(Et,kt,Dt){return r(B,Et,kt,Dt)}function X(Et,kt,Dt,Yt,Qt){Qt(Et*Dt-kt*Yt,kt*Dt+Et*Yt)}function q(Et){return Math.sin(Wn*Et)}d=t*t,p=0,O=0,m=0,g=3422.7;var lt=q(.19833+.05611*t),St=q(.27869+.04508*t),te=q(.16827-.36903*t),Y=q(.34734-5.37261*t),gt=q(.10498-5.37899*t),At=q(.42681-.41855*t),Ft=q(.14943-5.37511*t);for(_=.84*lt+.31*St+14.27*te+7.26*Y+.28*gt+.24*At,v=2.94*lt+.31*St+14.27*te+9.34*Y+1.12*gt+.83*At,I=-6.4*lt-1.89*At,R=.21*lt+.31*St+14.27*te-88.7*Y-15.3*gt+.24*At-1.86*Ft,N=_-I,f=-3332e-9*q(.59734-5.37261*t)-539e-9*q(.35498-5.37899*t)-64e-9*q(.39943-5.37511*t),S=Wn*Rr(.60643382+1336.85522467*t-313e-8*d)+_/Ji,T=Wn*Rr(.37489701+1325.55240982*t+2565e-8*d)+v/Ji,w=Wn*Rr(.99312619+99.99735956*t-44e-8*d)+I/Ji,E=Wn*Rr(.25909118+1342.2278298*t-892e-8*d)+R/Ji,A=Wn*Rr(.82736186+1236.85308708*t-397e-8*d)+N/Ji,h=1;h<=4;++h){switch(h){case 1:c=T,o=4,l=1.000002208;break;case 2:c=w,o=3,l=.997504612-.002495388*t;break;case 3:c=E,o=4,l=1.000002708+139.978*f;break;case 4:c=A,o=6,l=1;break;default:throw`Internal error: I = ${h}`}for(z(0,h,1),z(1,h,Math.cos(c)*l),tt(0,h,0),tt(1,h,Math.sin(c)*l),u=2;u<=o;++u)X(W(u-1,h),Z(u-1,h),W(1,h),Z(1,h),(Et,kt)=>(z(u,h,Et),tt(u,h,kt)));for(u=1;u<=o;++u)z(-u,h,W(u,h)),tt(-u,h,-Z(u,h))}function _t(Et,kt,Dt,Yt){for(var Qt={x:1,y:0},Pe=[0,Et,kt,Dt,Yt],he=1;he<=4;++he)Pe[he]!==0&&X(Qt.x,Qt.y,W(Pe[he],he),Z(Pe[he],he),(at,K)=>(Qt.x=at,Qt.y=K));return Qt}function H(Et,kt,Dt,Yt,Qt,Pe,he,at){var K=_t(Qt,Pe,he,at);p+=Et*K.y,O+=kt*K.y,m+=Dt*K.x,g+=Yt*K.x}H(13.902,14.06,-.001,.2607,0,0,0,4),H(.403,-4.01,.394,.0023,0,0,0,3),H(2369.912,2373.36,.601,28.2333,0,0,0,2),H(-125.154,-112.79,-.725,-.9781,0,0,0,1),H(1.979,6.98,-.445,.0433,1,0,0,4),H(191.953,192.72,.029,3.0861,1,0,0,2),H(-8.466,-13.51,.455,-.1093,1,0,0,1),H(22639.5,22609.07,.079,186.5398,1,0,0,0),H(18.609,3.59,-.094,.0118,1,0,0,-1),H(-4586.465,-4578.13,-.077,34.3117,1,0,0,-2),H(3.215,5.44,.192,-.0386,1,0,0,-3),H(-38.428,-38.64,.001,.6008,1,0,0,-4),H(-.393,-1.43,-.092,.0086,1,0,0,-6),H(-.289,-1.59,.123,-.0053,0,1,0,4),H(-24.42,-25.1,.04,-.3,0,1,0,2),H(18.023,17.93,.007,.1494,0,1,0,1),H(-668.146,-126.98,-1.302,-.3997,0,1,0,0),H(.56,.32,-.001,-.0037,0,1,0,-1),H(-165.145,-165.06,.054,1.9178,0,1,0,-2),H(-1.877,-6.46,-.416,.0339,0,1,0,-4),H(.213,1.02,-.074,.0054,2,0,0,4),H(14.387,14.78,-.017,.2833,2,0,0,2),H(-.586,-1.2,.054,-.01,2,0,0,1),H(769.016,767.96,.107,10.1657,2,0,0,0),H(1.75,2.01,-.018,.0155,2,0,0,-1),H(-211.656,-152.53,5.679,-.3039,2,0,0,-2),H(1.225,.91,-.03,-.0088,2,0,0,-3),H(-30.773,-34.07,-.308,.3722,2,0,0,-4),H(-.57,-1.4,-.074,.0109,2,0,0,-6),H(-2.921,-11.75,.787,-.0484,1,1,0,2),H(1.267,1.52,-.022,.0164,1,1,0,1),H(-109.673,-115.18,.461,-.949,1,1,0,0),H(-205.962,-182.36,2.056,1.4437,1,1,0,-2),H(.233,.36,.012,-.0025,1,1,0,-3),H(-4.391,-9.66,-.471,.0673,1,1,0,-4),H(.283,1.53,-.111,.006,1,-1,0,4),H(14.577,31.7,-1.54,.2302,1,-1,0,2),H(147.687,138.76,.679,1.1528,1,-1,0,0),H(-1.089,.55,.021,0,1,-1,0,-1),H(28.475,23.59,-.443,-.2257,1,-1,0,-2),H(-.276,-.38,-.006,-.0036,1,-1,0,-3),H(.636,2.27,.146,-.0102,1,-1,0,-4),H(-.189,-1.68,.131,-.0028,0,2,0,2),H(-7.486,-.66,-.037,-.0086,0,2,0,0),H(-8.096,-16.35,-.74,.0918,0,2,0,-2),H(-5.741,-.04,0,-9e-4,0,0,2,2),H(.255,0,0,0,0,0,2,1),H(-411.608,-.2,0,-.0124,0,0,2,0),H(.584,.84,0,.0071,0,0,2,-1),H(-55.173,-52.14,0,-.1052,0,0,2,-2),H(.254,.25,0,-.0017,0,0,2,-3),H(.025,-1.67,0,.0031,0,0,2,-4),H(1.06,2.96,-.166,.0243,3,0,0,2),H(36.124,50.64,-1.3,.6215,3,0,0,0),H(-13.193,-16.4,.258,-.1187,3,0,0,-2),H(-1.187,-.74,.042,.0074,3,0,0,-4),H(-.293,-.31,-.002,.0046,3,0,0,-6),H(-.29,-1.45,.116,-.0051,2,1,0,2),H(-7.649,-10.56,.259,-.1038,2,1,0,0),H(-8.627,-7.59,.078,-.0192,2,1,0,-2),H(-2.74,-2.54,.022,.0324,2,1,0,-4),H(1.181,3.32,-.212,.0213,2,-1,0,2),H(9.703,11.67,-.151,.1268,2,-1,0,0),H(-.352,-.37,.001,-.0028,2,-1,0,-1),H(-2.494,-1.17,-.003,-.0017,2,-1,0,-2),H(.36,.2,-.012,-.0043,2,-1,0,-4),H(-1.167,-1.25,.008,-.0106,1,2,0,0),H(-7.412,-6.12,.117,.0484,1,2,0,-2),H(-.311,-.65,-.032,.0044,1,2,0,-4),H(.757,1.82,-.105,.0112,1,-2,0,2),H(2.58,2.32,.027,.0196,1,-2,0,0),H(2.533,2.4,-.014,-.0212,1,-2,0,-2),H(-.344,-.57,-.025,.0036,0,3,0,-2),H(-.992,-.02,0,0,1,0,2,2),H(-45.099,-.02,0,-.001,1,0,2,0),H(-.179,-9.52,0,-.0833,1,0,2,-2),H(-.301,-.33,0,.0014,1,0,2,-4),H(-6.382,-3.37,0,-.0481,1,0,-2,2),H(39.528,85.13,0,-.7136,1,0,-2,0),H(9.366,.71,0,-.0112,1,0,-2,-2),H(.202,.02,0,0,1,0,-2,-4),H(.415,.1,0,.0013,0,1,2,0),H(-2.152,-2.26,0,-.0066,0,1,2,-2),H(-1.44,-1.3,0,.0014,0,1,-2,2),H(.384,-.04,0,0,0,1,-2,-2),H(1.938,3.6,-.145,.0401,4,0,0,0),H(-.952,-1.58,.052,-.013,4,0,0,-2),H(-.551,-.94,.032,-.0097,3,1,0,0),H(-.482,-.57,.005,-.0045,3,1,0,-2),H(.681,.96,-.026,.0115,3,-1,0,0),H(-.297,-.27,.002,-9e-4,2,2,0,-2),H(.254,.21,-.003,0,2,-2,0,-2),H(-.25,-.22,.004,.0014,1,3,0,-2),H(-3.996,0,0,4e-4,2,0,2,0),H(.557,-.75,0,-.009,2,0,2,-2),H(-.459,-.38,0,-.0053,2,0,-2,2),H(-1.298,.74,0,4e-4,2,0,-2,0),H(.538,1.14,0,-.0141,2,0,-2,-2),H(.263,.02,0,0,1,1,2,0),H(.426,.07,0,-6e-4,1,1,-2,-2),H(-.304,.03,0,3e-4,1,-1,2,0),H(-.372,-.19,0,-.0027,1,-1,-2,2),H(.418,0,0,0,0,0,4,0),H(-.33,-.04,0,0,3,0,2,0);function fe(Et,kt,Dt,Yt,Qt){return Et*_t(kt,Dt,Yt,Qt).y}x=0,x+=fe(-526.069,0,0,1,-2),x+=fe(-3.352,0,0,1,-4),x+=fe(44.297,1,0,1,-2),x+=fe(-6,1,0,1,-4),x+=fe(20.599,-1,0,1,0),x+=fe(-30.598,-1,0,1,-2),x+=fe(-24.649,-2,0,1,0),x+=fe(-2,-2,0,1,-2),x+=fe(-22.571,0,1,1,-2),x+=fe(10.985,0,-1,1,-2),p+=.82*q(.7736-62.5512*t)+.31*q(.0466-125.1025*t)+.35*q(.5785-25.1042*t)+.66*q(.4591+1335.8075*t)+.64*q(.313-91.568*t)+1.14*q(.148+1331.2898*t)+.21*q(.5918+1056.5859*t)+.44*q(.5784+1322.8595*t)+.24*q(.2275-5.7374*t)+.28*q(.2965+2.6929*t)+.33*q(.3132+6.3368*t),a=E+O/Ji;let Gt=(1.000002708+139.978*f)*(18518.511+1.189+m)*Math.sin(a)-6.24*Math.sin(3*a)+x;return{geo_eclip_lon:Wn*Rr((S+p/Ji)/Wn),geo_eclip_lat:Math.PI/(180*3600)*Gt,distance_au:Ji*pv/(.999953253*g)}}function Dv(n){let t=Bt(n),e=t.tt/36525,i=e*e,s=i*e,r=i*i,a=Ki(t),o=a.geo_eclip_lon,c=a.geo_eclip_lat,l=a.distance_au*Se,h=ot*1.543,u=ot*Cr(93.272095+483202.0175233*e-.0036539*i-s/3526e3+r/86331e4),d=ot*Cr(125.0445479-1934.1362891*e+.0020754*i+s/467441-r/60616e3),f=ot*Cr(357.5291092+35999.0502909*e-1536e-7*i+s/2449e4),p=ot*Cr(134.9633964+477198.8675055*e+.0087414*i+s/69699-r/14712e3),x=ot*Cr(297.8501921+445267.1114034*e-.0018819*i+s/545868-r/113065e3),m=1-.002516*e-74e-7*i,g=o-d,S=Math.atan2(Math.sin(g)*Math.cos(c)*Math.cos(h)-Math.sin(c)*Math.sin(h),Math.cos(g)*Math.cos(c)),T=qr(De*(S-u)),w=Math.asin(-Math.sin(g)*Math.cos(c)*Math.sin(h)-Math.sin(c)*Math.cos(h)),E=ot*(119.75+131.849*e),A=ot*(72.56+20.186*e),_=-.02752*Math.cos(p)+-.02245*Math.sin(u)+.00684*Math.cos(p-2*u)+-.00293*Math.cos(2*u)+-85e-5*Math.cos(2*u-2*x)+-54e-5*Math.cos(p-2*x)+-2e-4*Math.sin(p+u)+-2e-4*Math.cos(p+2*u)+-2e-4*Math.cos(p-u)+14e-5*Math.cos(p+2*u-2*x),v=-.02816*Math.sin(p)+.02244*Math.cos(u)+-.00682*Math.sin(p-2*u)+-.00279*Math.sin(2*u)+-83e-5*Math.sin(2*u-2*x)+69e-5*Math.sin(p-2*x)+4e-4*Math.cos(p+u)+-25e-5*Math.sin(2*p)+-23e-5*Math.sin(p+2*u)+2e-4*Math.cos(p-u)+19e-5*Math.sin(p-u)+13e-5*Math.sin(p+2*u-2*x)+-1e-4*Math.cos(p-3*u),R=-(.0252*m*Math.sin(f)+.00473*Math.sin(2*p-2*u)+-.00467*Math.sin(p)+.00396*Math.sin(E)+.00276*Math.sin(2*p-2*x)+.00196*Math.sin(d)+-.00183*Math.cos(p-u)+.00115*Math.sin(p-2*x)+-96e-5*Math.sin(p-x)+46e-5*Math.sin(2*u-2*x)+-39e-5*Math.sin(p-u)+-32e-5*Math.sin(p-f-x)+27e-5*Math.sin(2*p-f-2*x)+23e-5*Math.sin(A)+-14e-5*Math.sin(2*x)+14e-5*Math.cos(2*p-2*u)+-12e-5*Math.sin(p-2*u)+-12e-5*Math.sin(2*p)+11e-5*Math.sin(2*p-2*f-2*x))+(_*Math.cos(S)+v*Math.sin(S))*Math.tan(w),N=v*Math.cos(S)-_*Math.sin(S),O=2*De*Math.atan(Dn/Math.sqrt(l*l-Dn*Dn));return new Wl(De*w+N,T+R,De*c,De*o,l,O)}function wm(n,t){return[n.rot[0][0]*t[0]+n.rot[1][0]*t[1]+n.rot[2][0]*t[2],n.rot[0][1]*t[0]+n.rot[1][1]*t[1]+n.rot[2][1]*t[2],n.rot[0][2]*t[0]+n.rot[1][2]*t[1]+n.rot[2][2]*t[2]]}function zr(n,t,e){let i=_h(t,e);return wm(i,n)}function im(n,t,e){let i=_h(t,e);return bh(i,n)}function _h(n,t){let e=n.tt/36525,i=84381.406,s=((((-951e-10*e+132851e-9)*e-.00114045)*e-1.0790069)*e+5038.481507)*e,r=((((3337e-10*e-467e-9)*e-.00772503)*e+.0512623)*e-.025754)*e+i,a=((((-56e-9*e+170663e-9)*e-.00121197)*e-2.3814292)*e+10.556403)*e;i*=Pr,s*=Pr,r*=Pr,a*=Pr;let o=Math.sin(i),c=Math.cos(i),l=Math.sin(-s),h=Math.cos(-s),u=Math.sin(-r),d=Math.cos(-r),f=Math.sin(a),p=Math.cos(a),x=p*h-l*f*d,m=p*l*c+f*d*h*c-o*f*u,g=p*l*o+f*d*h*o+c*f*u,S=-f*h-l*p*d,T=-f*l*c+p*d*h*c-o*p*u,w=-f*l*o+p*d*h*o+c*p*u,E=l*u,A=-u*h*c-o*d,_=-u*h*o+d*c;if(t===Te.Into2000)return new Oe([[x,m,g],[S,T,w],[E,A,_]]);if(t===Te.From2000)return new Oe([[x,S,E],[m,T,A],[g,w,_]]);throw"Invalid precess direction"}function Lv(n){let t=.779057273264+.00273781191135448*n.ut,e=n.ut%1,i=360*((t+e)%1);return i<0&&(i+=360),i}function Li(n){if(!Ul||Ul.tt!==n.tt){let t=n.tt/36525,e=15*Qi(n).ee,i=Lv(n),r=((e+.014506+((((-368e-10*t-29956e-9)*t-44e-8)*t+1.3915817)*t+4612.156534)*t)/3600+i)%360/15;r<0&&(r+=24),Ul={tt:n.tt,st:r}}return Ul.st}function Tm(n){let t=Bt(n);return Li(t)}function Nv(n,t){let e=n[0]*Se,i=n[1]*Se,s=n[2]*Se,r=Math.hypot(e,i),a,o,c;if(r<1e-6)a=0,o=s>0?90:-90,c=Math.abs(s)-mv;else{let l=Math.atan2(i,e);for(a=De*l-15*t;a<=-180;)a+=360;for(;a>180;)a-=360;let h=Math.atan2(s,r),u,d,f,p=0;for(;;){if(++p>10)throw"inverse_terra failed to converge.";u=Math.cos(h),d=Math.sin(h);let m=(Ir-1)*Di,g=u*u,S=d*d,T=g+Ir*S;f=Math.sqrt(T);let w=m*d*u/f-s*u+r*d;if(Math.abs(w)<1e-8)break;let E=m*((g-S)/f-S*g*(Ir-1)/(m*T))+s*d+r*u;h-=w/E}o=De*h;let x=Di/f;Math.abs(d)>Math.abs(u)?c=s/d-Ir*x:c=r/u-x}return new Us(o,a,1e3*c)}function $0(n,t){let e=n.latitude*ot,i=Math.sin(e),s=Math.cos(e),r=1/Math.hypot(s,ci*i),a=Ir*r,o=n.height/1e3,c=Di*r+o,l=Di*a+o,h=(15*t+n.longitude)*ot,u=Math.sin(h),d=Math.cos(h);return{pos:[c*s*d/Se,c*s*u/Se,l*i/Se],vel:[-em*c*s*u*86400/Se,em*c*s*d*86400/Se,0]}}function Gr(n,t,e){let i=xh(t,e);return wm(i,n)}function sm(n,t,e){let i=xh(t,e);return bh(i,n)}function xh(n,t){let e=Qi(n),i=e.mobl*ot,s=e.tobl*ot,r=e.dpsi*Pr,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r),d=h,f=-u*a,p=-u*o,x=u*c,m=h*a*c+o*l,g=h*o*c-a*l,S=u*l,T=h*a*l-o*c,w=h*o*l+a*c;if(t===Te.From2000)return new Oe([[d,x,S],[f,m,T],[p,g,w]]);if(t===Te.Into2000)return new Oe([[d,f,p],[x,m,g],[S,T,w]]);throw"Invalid precess direction"}function yh(n,t,e){return e===Te.Into2000?zr(Gr(n,t,e),t,e):Gr(zr(n,t,e),t,e)}function Uv(n,t,e){return e===Te.Into2000?im(sm(n,t,e),t,e):sm(im(n,t,e),t,e)}function Em(n,t){let e=Li(n),i=$0(t,e).pos;return yh(i,n,Te.Into2000)}function Fv(n){if(!(n instanceof Array)||n.length!==3)return!1;for(let t=0;t<3;++t){if(!(n[t]instanceof Array)||n[t].length!==3)return!1;for(let e=0;e<3;++e)if(!Number.isFinite(n[t][e]))return!1}return!0}function Ov(n){if(!Fv(n))throw"Argument must be a [3][3] array of numbers";return new Oe(n)}function X0(n,t){return new pe(n[0],n[1],n[2],t)}function rm(n,t){let e=X0(n,t),i=e.x*e.x+e.y*e.y,s=Math.sqrt(i+e.z*e.z);if(i===0){if(e.z===0)throw"Indeterminate sky coordinates";return new Vr(0,e.z<0?-90:90,s,e)}let r=V0*Math.atan2(e.y,e.x);r<0&&(r+=24);let a=De*Math.atan2(n[2],Math.sqrt(i));return new Vr(r,a,s,e)}function Nr(n,t){let e=n*ot,i=Math.cos(e),s=Math.sin(e);return[i*t[0]+s*t[1],i*t[1]-s*t[0],t[2]]}function vh(n,t,e,i,s){let r=Bt(n);Xr(t),de(e),de(i);let a=Math.sin(t.latitude*ot),o=Math.cos(t.latitude*ot),c=Math.sin(t.longitude*ot),l=Math.cos(t.longitude*ot),h=Math.sin(i*ot),u=Math.cos(i*ot),d=Math.sin(e*A0),f=Math.cos(e*A0),p=[o*l,o*c,a],x=[-a*l,-a*c,o],m=[c,-l,0],g=-15*Li(r),S=Nr(g,p),T=Nr(g,x),w=Nr(g,m),E=[u*f,u*d,h],A=E[0]*S[0]+E[1]*S[1]+E[2]*S[2],_=E[0]*T[0]+E[1]*T[1]+E[2]*T[2],v=E[0]*w[0]+E[1]*w[1]+E[2]*w[2],I=Math.hypot(_,v),R;I>0?(R=-De*Math.atan2(v,_),R<0&&(R+=360)):R=0;let N=De*Math.atan2(I,A),O=e,L=i;if(s){let B=N,W=oo(s,90-N);if(N-=W,W>0&&N>3e-4){let Z=Math.sin(N*ot),z=Math.cos(N*ot),tt=Math.sin(B*ot),X=Math.cos(B*ot),q=[];for(let lt=0;lt<3;++lt)q.push((E[lt]-X*S[lt])/tt*Z+S[lt]*z);I=Math.hypot(q[0],q[1]),I>0?(O=V0*Math.atan2(q[1],q[0]),O<0&&(O+=24)):O=0,L=De*Math.atan2(q[2],I)}}return new $l(R,90-N,O,L)}function Xr(n){if(!(n instanceof Us))throw`Not an instance of the Observer class: ${n}`;if(de(n.latitude),de(n.longitude),de(n.height),n.latitude<-90||n.latitude>90)throw`Latitude ${n.latitude} is out of range. Must be -90..+90.`;return n}function Mh(n){let t=Bt(n).AddDays(-1/fh),e=Ur(un.Earth,t),i=[-e.x,-e.y,-e.z],[s,r,a]=yh(i,t,Te.From2000),o=ot*Qi(t).tobl,c=Math.cos(o),l=Math.sin(o),h=new pe(s,r,a,t);return q0(h,c,l)}function ho(n,t,e,i,s){Xr(e),Hl(i),Hl(s);let r=Bt(t),a=Em(r,e),o=Sn(n,r,s),c=[o.x-a[0],o.y-a[1],o.z-a[2]];if(!i)return rm(c,r);let l=yh(c,r,Te.From2000);return rm(l,r)}function Bv(n,t,e){let i=Bt(n),s=Li(i),r=$0(t,s).pos;return e||(r=yh(r,i,Te.Into2000)),X0(r,i)}function kv(n,t,e){let i=Bt(n),s=Li(i),r=$0(t,s),a=new Ne(r.pos[0],r.pos[1],r.pos[2],r.vel[0],r.vel[1],r.vel[2],i);return e?a:Uv(a,i,Te.Into2000)}function zv(n,t){let e=Li(n.t),i=[n.x,n.y,n.z];return t||(i=zr(i,n.t,Te.From2000),i=Gr(i,n.t,Te.From2000)),Nv(i,e)}function Gv(n,t){let e=Math.sin(n*ot),i=e*e;return 9.7803253359*(1+.00193185265241*i)/Math.sqrt(1-.00669437999013*i)*(1-(315704e-12-210269e-14*i)*t+737452e-19*t*t)}function q0(n,t,e){let i=n.x,s=n.y*t+n.z*e,r=-n.y*e+n.z*t,a=Math.hypot(i,s),o=0;a>0&&(o=De*Math.atan2(s,i),o<0&&(o+=360));let c=De*Math.atan2(r,a),l=new pe(i,s,r,n.t);return new Xl(l,c,o)}function io(n){let t=Qi(n.t),e=[n.x,n.y,n.z],i=zr(e,n.t,Te.From2000),[s,r,a]=Gr(i,n.t,Te.From2000),o=new pe(s,r,a,n.t),c=t.tobl*ot;return q0(o,Math.cos(c),Math.sin(c))}function pn(n){let t=Bt(n),e=Ki(t),i=e.distance_au*Math.cos(e.geo_eclip_lat),s=[i*Math.cos(e.geo_eclip_lon),i*Math.sin(e.geo_eclip_lon),e.distance_au*Math.sin(e.geo_eclip_lat)],r=Iv(t,s),a=zr(r,t,Te.Into2000);return new pe(a[0],a[1],a[2],t)}function Is(n){let t=Bt(n),e=Ki(t),i=e.distance_au*Math.cos(e.geo_eclip_lat),s=[i*Math.cos(e.geo_eclip_lon),i*Math.sin(e.geo_eclip_lon),e.distance_au*Math.sin(e.geo_eclip_lat)],r=Qi(t),a=bm(r.mobl,s),o=Gr(a,t,Te.From2000),c=X0(o,t),l=r.tobl*ot,h=Math.cos(l),u=Math.sin(l),d=q0(c,h,u);return new Zi(d.elat,d.elon,e.distance_au)}function uo(n){let t=Bt(n),e=1e-5,i=t.AddDays(-e),s=t.AddDays(+e),r=pn(i),a=pn(s);return new Ne((r.x+a.x)/2,(r.y+a.y)/2,(r.z+a.z)/2,(a.x-r.x)/(2*e),(a.y-r.y)/(2*e),(a.z-r.z)/(2*e),t)}function Y0(n){let t=Bt(n),e=uo(t),i=1+H0;return new Ne(e.x/i,e.y/i,e.z/i,e.vx/i,e.vy/i,e.vz/i,t)}function Ds(n,t,e){let i=1,s=0;for(let r of n){let a=0;for(let[c,l,h]of r)a+=c*Math.cos(l+t*h);let o=i*a;e&&(o%=Wn),s+=o,i*=t}return s}function M0(n,t){let e=1,i=0,s=0,r=0;for(let a of n){let o=0,c=0;for(let[l,h,u]of a){let d=h+t*u;o+=l*u*Math.sin(d),r>0&&(c+=l*Math.cos(d))}s+=r*i*c-e*o,i=e,e*=t,++r}return s}function I0(n){return new qe(n[0]+44036e-11*n[1]-190919e-12*n[2],-479966e-12*n[0]+.917482137087*n[1]-.397776982902*n[2],.397776982902*n[1]+.917482137087*n[2])}function Rm(n,t,e){let i=e*Math.cos(t),s=Math.cos(n),r=Math.sin(n);return[i*s,i*r,e*Math.sin(t)]}function Ur(n,t){let e=t.tt/Dr,i=Ds(n[C0],e,!0),s=Ds(n[P0],e,!1),r=Ds(n[ql],e,!1),a=Rm(i,s,r);return I0(a).ToAstroVector(t)}function so(n,t){let e=t/Dr,i=Ds(n[C0],e,!0),s=Ds(n[P0],e,!1),r=Ds(n[ql],e,!1),a=M0(n[C0],e),o=M0(n[P0],e),c=M0(n[ql],e),l=Math.cos(i),h=Math.sin(i),u=Math.cos(s),d=Math.sin(s),f=+(c*u*l)-r*d*l*o-r*u*h*a,p=+(c*u*h)-r*d*h*o+r*u*l*a,x=+(c*d)+r*u*o,m=Rm(i,s,r),g=[f/Dr,p/Dr,x/Dr],S=I0(m),T=I0(g);return new Ii(t,S,T)}function Fl(n,t,e,i){let s=i/(i+lo),r=Ur(un[e],t);n.x+=s*r.x,n.y+=s*r.y,n.z+=s*r.z}function Vv(n){let t=new pe(0,0,0,n);return Fl(t,n,F.Jupiter,Fr),Fl(t,n,F.Saturn,Or),Fl(t,n,F.Uranus,Br),Fl(t,n,F.Neptune,kr),t}function Wv(n){let[t,[e,i,s],[r,a,o]]=n;return new Ii(t,new qe(e,i,s),new qe(r,a,o))}function In(n,t,e,i){let s=i/(i+lo),r=so(un[e],t);return n.r.incr(r.r.mul(s)),n.v.incr(r.v.mul(s)),r}function to(n,t,e){let i=e.sub(n),s=i.quadrature();return i.mul(t/(s*Math.sqrt(s)))}function Hr(n,t,e,i){return new qe(t.x+n*(e.x+n*i.x/2),t.y+n*(e.y+n*i.y/2),t.z+n*(e.z+n*i.z/2))}function L0(n,t,e){return new qe(t.x+n*e.x,t.y+n*e.y,t.z+n*e.z)}function N0(n,t){let e=n-t.tt,i=new Fs(n),s=Hr(e,t.r,t.v,t.a),r=i.Acceleration(s).mean(t.a),a=Hr(e,t.r,t.v,r),o=t.v.add(r.mul(e)),c=i.Acceleration(a),l=new ro(n,a,o,c);return new Yl(i,l)}function Cm(n,t){let e=Math.floor(n);return e<0?0:e>=t?t-1:e}function U0(n){let t=Wv(n),e=new Fs(t.tt),i=t.r.add(e.Sun.r),s=t.v.add(e.Sun.v),r=e.Acceleration(i),a=new ro(t.tt,i,s,r);return new Yl(e,a)}function Xv(n,t){let e=Ps[0][0];if(t<e||t>Ps[D0-1][0])return null;let i=Cm((t-e)/Hv,D0-1);if(!n[i]){let r=n[i]=[];r[0]=U0(Ps[i]).grav,r[Ci-1]=U0(Ps[i+1]).grav;let a,o=r[0].tt;for(a=1;a<Ci-1;++a)r[a]=N0(o+=Lr,r[a-1]).grav;o=r[Ci-1].tt;var s=[];for(s[Ci-1]=r[Ci-1],a=Ci-2;a>0;--a)s[a]=N0(o-=Lr,s[a+1]).grav;for(a=Ci-2;a>0;--a){let c=a/(Ci-1);r[a].r=r[a].r.mul(1-c).add(s[a].r.mul(c)),r[a].v=r[a].v.mul(1-c).add(s[a].v.mul(c)),r[a].a=r[a].a.mul(1-c).add(s[a].a.mul(c))}}return n[i]}function am(n,t,e){let i=U0(n),s=Math.ceil((t-i.grav.tt)/e);for(let r=0;r<s;++r)i=N0(r+1===s?t:i.grav.tt+e,i.grav);return i}function J0(n,t){let e,i,s,r=Xv($v,n.tt);if(r){let a=Cm((n.tt-r[0].tt)/Lr,Ci-1),o=r[a],c=r[a+1],l=o.a.mean(c.a),h=Hr(n.tt-o.tt,o.r,o.v,l),u=L0(n.tt-o.tt,o.v,l),d=Hr(n.tt-c.tt,c.r,c.v,l),f=L0(n.tt-c.tt,c.v,l),p=(n.tt-o.tt)/Lr;e=h.mul(1-p).add(d.mul(p)),i=u.mul(1-p).add(f.mul(p))}else{let a;n.tt<Ps[0][0]?a=am(Ps[0],n.tt,-Lr):a=am(Ps[D0-1],n.tt,+Lr),e=a.grav.r,i=a.grav.v,s=a.bary}return t&&(s||(s=new Fs(n.tt)),e=e.sub(s.Sun.r),i=i.sub(s.Sun.v)),new Ne(e.x,e.y,e.z,i.x,i.y,i.z,n)}function Yv(n,t,e){let i=e[0],s=e[1],r=e[2],a=e[3],o=e[4],c=e[5],l=Math.sqrt(t/(i*i*i)),h,u,d,f=s+r*Math.sin(s)-a*Math.cos(s);do h=Math.cos(f),u=Math.sin(f),d=(s-f+r*u-a*h)/(1-r*h-a*u),f+=d;while(Math.abs(d)>=1e-12);h=Math.cos(f),u=Math.sin(f);let p=a*h-r*u,x=-r*h-a*u,m=1/(1+x),S=1/(1+Math.sqrt(1-r*r-a*a)),T=i*(h-r-S*a*p),w=i*(u-a+S*r*p),E=l*m*i*(-u-S*a*x),A=l*m*i*(+h+S*r*x),_=2*Math.sqrt(1-o*o-c*c),v=1-2*c*c,I=1-2*o*o,R=2*c*o;return new Ne(T*v+w*R,T*R+w*I,(o*w-T*c)*_,E*v+A*R,E*R+A*I,(o*A-E*c)*_,n)}function Bl(n,t){let e=n.tt+18262.5,i=[0,t.al[0]+e*t.al[1],0,0,0,0];for(let[r,a,o]of t.a)i[0]+=r*Math.cos(a+e*o);for(let[r,a,o]of t.l)i[1]+=r*Math.sin(a+e*o);i[1]%=Wn,i[1]<0&&(i[1]+=Wn);for(let[r,a,o]of t.z){let c=a+e*o;i[2]+=r*Math.cos(c),i[3]+=r*Math.sin(c)}for(let[r,a,o]of t.zeta){let c=a+e*o;i[4]+=r*Math.cos(c),i[5]+=r*Math.sin(c)}let s=Yv(n,t.mu,i);return bh(qv,s)}function Jv(n){let t=new ui(n);return new Jl(Bl(t,Ol[0]),Bl(t,Ol[1]),Bl(t,Ol[2]),Bl(t,Ol[3]))}function li(n,t){var e=Bt(t);if(n in un)return Ur(un[n],e);if(n===F.Pluto){let a=J0(e,!0);return new pe(a.x,a.y,a.z,e)}if(n===F.Sun)return new pe(0,0,0,e);if(n===F.Moon){var i=Ur(un.Earth,e),s=pn(e);return new pe(i.x+s.x,i.y+s.y,i.z+s.z,e)}if(n===F.EMB){let a=Ur(un.Earth,e),o=pn(e),c=1+H0;return new pe(a.x+o.x/c,a.y+o.y/c,a.z+o.z/c,e)}if(n===F.SSB)return Vv(e);let r=gh(n);if(r){let a=new Zi(r.dec,15*r.ra,r.dist);return Sh(a,e)}throw`HelioVector: Unknown body "${n}"`}function Ls(n,t){let e=gh(n);if(e)return e.dist;let i=Bt(t);return n in un?Ds(un[n][ql],i.tt/Dr,!1):li(n,i).Length()}function Pm(n,t){let e=t,i=0;for(let s=0;s<10;++s){let r=n(e),a=r.Length()/fh;if(a>1)throw"Object is too distant for light-travel solver.";let o=t.AddDays(-a);if(i=Math.abs(o.tt-e.tt),i<1e-9)return r;e=o}throw`Light-travel time solver did not converge: dt = ${i}`}function Im(n,t,e,i){Hl(i);let s=Bt(n);if(gh(e)){let o=li(e,s);if(i){let l=Kl(t,s),h=new pe(o.x-l.x,o.y-l.y,o.z-l.z,s),u=fh/h.Length();return new pe(h.x+l.vx/u,h.y+l.vy/u,h.z+l.vz/u,s)}let c=li(t,s);return new pe(o.x-c.x,o.y-c.y,o.z-c.z,s)}let r;i?r=new pe(0,0,0,s):r=li(t,s);let a=new F0(t,e,i,r);return Pm(o=>a.Position(o),s)}function Sn(n,t,e){Hl(e);let i=Bt(t);switch(n){case F.Earth:return new pe(0,0,0,i);case F.Moon:return pn(i);default:let s=Im(i,F.Earth,n,e);return s.t=i,s}}function Cs(n,t){return new Ne(n.r.x,n.r.y,n.r.z,n.v.x,n.v.y,n.v.z,t)}function Kv(n,t){let e=Bt(t);if(n===F.SSB)return new Ne(0,0,0,0,0,0,e);if(n===F.Pluto)return J0(e,!1);let i=new Fs(e.tt);switch(n){case F.Sun:return Cs(i.Sun,e);case F.Jupiter:return Cs(i.Jupiter,e);case F.Saturn:return Cs(i.Saturn,e);case F.Uranus:return Cs(i.Uranus,e);case F.Neptune:return Cs(i.Neptune,e);case F.Moon:case F.EMB:let s=so(un[F.Earth],e.tt),r=n===F.Moon?uo(e):Y0(e);return new Ne(r.x+i.Sun.r.x+s.r.x,r.y+i.Sun.r.y+s.r.y,r.z+i.Sun.r.z+s.r.z,r.vx+i.Sun.v.x+s.v.x,r.vy+i.Sun.v.y+s.v.y,r.vz+i.Sun.v.z+s.v.z,e)}if(n in un){let s=so(un[n],e.tt);return new Ne(i.Sun.r.x+s.r.x,i.Sun.r.y+s.r.y,i.Sun.r.z+s.r.z,i.Sun.v.x+s.v.x,i.Sun.v.y+s.v.y,i.Sun.v.z+s.v.z,e)}throw`BaryState: Unsupported body "${n}"`}function Kl(n,t){let e=Bt(t);switch(n){case F.Sun:return new Ne(0,0,0,0,0,0,e);case F.SSB:let i=new Fs(e.tt);return new Ne(-i.Sun.r.x,-i.Sun.r.y,-i.Sun.r.z,-i.Sun.v.x,-i.Sun.v.y,-i.Sun.v.z,e);case F.Mercury:case F.Venus:case F.Earth:case F.Mars:case F.Jupiter:case F.Saturn:case F.Uranus:case F.Neptune:let s=so(un[n],e.tt);return Cs(s,e);case F.Pluto:return J0(e,!0);case F.Moon:case F.EMB:let r=so(un.Earth,e.tt),a=n==F.Moon?uo(e):Y0(e);return new Ne(a.x+r.r.x,a.y+r.r.y,a.z+r.r.z,a.vx+r.v.x,a.vy+r.v.y,a.vz+r.v.z,e);default:if(gh(n)){let o=li(n,e);return new Ne(o.x,o.y,o.z,0,0,0,e)}throw`HelioState: Unsupported body "${n}"`}}function Zv(n,t,e,i,s){let r=(s+e)/2-i,a=(s-e)/2,o=i,c;if(r==0){if(a==0||(c=-o/a,c<-1||c>1))return null}else{let u=a*a-4*r*o;if(u<=0)return null;let d=Math.sqrt(u),f=(-a+d)/(2*r),p=(-a-d)/(2*r);if(-1<=f&&f<=1){if(-1<=p&&p<=1)return null;c=f}else if(-1<=p&&p<=1)c=p;else return null}let l=n+c*t,h=(2*r*c+a)/t;return{t:l,df_dt:h}}function $e(n,t,e,i){let s=de(i&&i.dt_tolerance_seconds||1),r=Math.abs(s/ph),a=i&&i.init_f1||n(t),o=i&&i.init_f2||n(e),c=NaN,l=0,h=i&&i.iter_limit||20,u=!0;for(;;){if(++l>h)throw"Excessive iteration in Search()";let d=Cv(t,e,.5),f=d.ut-t.ut;if(Math.abs(f)<r)return d;u?c=n(d):u=!0;let p=Zv(d.ut,e.ut-d.ut,a,c,o);if(p){let x=Bt(p.t),m=n(x);if(p.df_dt!==0){if(Math.abs(m/p.df_dt)<r)return x;let g=1.2*Math.abs(m/p.df_dt);if(g<f/10){let S=x.AddDays(-g),T=x.AddDays(+g);if((S.ut-t.ut)*(S.ut-e.ut)<0&&(T.ut-t.ut)*(T.ut-e.ut)<0){let w=n(S),E=n(T);if(w<0&&E>=0){a=w,o=E,t=S,e=T,c=m,u=!1;continue}}}}}if(a<0&&c>=0){e=d,o=c;continue}if(c<0&&o>=0){t=d,a=c;continue}return null}}function qr(n){let t=n;for(;t<=-180;)t+=360;for(;t>180;)t-=360;return t}function Cr(n){for(;n<0;)n+=360;for(;n>=360;)n-=360;return n}function Dm(n,t,e){function i(a){let o=Mh(a);return qr(o.elon-n)}de(n),de(e);let s=Bt(t),r=s.AddDays(e);return $e(i,s,r,{dt_tolerance_seconds:.01})}function K0(n,t,e){if(n===F.Earth||t===F.Earth)throw"The Earth does not have a longitude as seen from itself.";let i=Bt(e),s=Sn(n,i,!1),r=io(s),a=Sn(t,i,!1),o=io(a);return Cr(r.elon-o.elon)}function Wr(n,t){if(n==F.Earth)throw"The Earth does not have an angle as seen from itself.";let e=Bt(t),i=Sn(F.Sun,e,!0),s=Sn(n,e,!0);return mh(i,s)}function Os(n,t){if(n===F.Sun)throw"Cannot calculate heliocentric longitude of the Sun.";let e=li(n,t);return io(e).elon}function jv(n,t,e,i){let s,r=0,a=0,o=0;switch(n){case F.Mercury:s=-.6,r=4.98,a=-4.88,o=3.02;break;case F.Venus:t<163.6?(s=-4.47,r=1.03,a=.57,o=.13):(s=.98,r=-1.02);break;case F.Mars:s=-1.52,r=1.6;break;case F.Jupiter:s=-9.4,r=.5;break;case F.Uranus:s=-7.19,r=.25;break;case F.Neptune:s=-6.87;break;case F.Pluto:s=-1,r=4;break;default:throw`VisualMagnitude: unsupported body ${n}`}let c=t/100,l=s+c*(r+c*(a+c*o));return l+=5*Math.log10(e*i),l}function Qv(n,t,e,i,s){let r=io(i),a=ot*28.06,o=ot*(169.51+382e-7*s.tt),c=ot*r.elat,l=ot*r.elon,h=Math.asin(Math.sin(c)*Math.cos(a)-Math.cos(c)*Math.sin(a)*Math.sin(l-o)),u=Math.sin(Math.abs(h)),d=-9+.044*n;return d+=u*(-2.6+1.2*u),d+=5*Math.log10(t*e),{mag:d,ring_tilt:De*h}}function tM(n,t,e){let i=n*ot,s=i*i,r=s*s,a=-12.717+1.49*Math.abs(i)+.0431*r,o=385000.6/Se,c=e/o;return a+=5*Math.log10(t*c),a}function zl(n,t){if(n===F.Earth)throw"The illumination of the Earth is not defined.";let e=Bt(t),i=Ur(un.Earth,e),s,r,a,o;n===F.Sun?(a=new pe(-i.x,-i.y,-i.z,e),r=new pe(0,0,0,e),s=0):(n===F.Moon?(a=pn(e),r=new pe(i.x+a.x,i.y+a.y,i.z+a.z,e)):(r=li(n,t),a=new pe(r.x-i.x,r.y-i.y,r.z-i.z,e)),s=mh(a,r));let c=a.Length(),l=r.Length(),h;if(n===F.Sun)o=dv+5*Math.log10(c);else if(n===F.Moon)o=tM(s,l,c);else if(n===F.Saturn){let u=Qv(s,l,c,a,e);o=u.mag,h=u.ring_tilt}else o=jv(n,s,l,c);return new Zl(e,o,s,l,c,a,r,h)}function ao(n){if(n===F.Earth)throw"The Earth does not have a synodic period as seen from itself.";if(n===F.Moon)return Gl;let t=hi[n];if(!t)throw`Not a valid planet name: ${n}`;let e=hi.Earth.OrbitalPeriod,i=t.OrbitalPeriod;return Math.abs(e/(e/i-1))}function $r(n,t,e){de(t);let i=hi[n];if(!i)throw`Cannot search relative longitude because body is not a planet: ${n}`;if(n===F.Earth)throw"Cannot search relative longitude for the Earth (it is always 0)";let s=i.OrbitalPeriod>hi.Earth.OrbitalPeriod?1:-1;function r(l){let h=Os(n,l),u=Os(F.Earth,l),d=s*(u-h);return qr(d-t)}let a=ao(n),o=Bt(e),c=r(o);c>0&&(c-=360);for(let l=0;l<100;++l){let h=-c/360*a;if(o=o.AddDays(h),Math.abs(h)*ph<1)return o;let u=c;if(c=r(o),Math.abs(u)<30&&u!==c){let d=u/(u-c);d>.5&&d<2&&(a*=d)}}throw`Relative longitude search failed to converge for ${n} near ${o.toString()} (error_angle = ${c}).`}function Z0(n){return K0(F.Moon,F.Sun,n)}function ts(n,t,e){function i(d){let f=Z0(d);return qr(f-n)}de(n),de(e);let s=1.5,r=Bt(t),a=i(r),o,c,l;if(e<0){if(a<0&&(a+=360),o=-(Gl*a)/360,l=o+s,l<e)return null;c=Math.max(e,o-s)}else{if(a>0&&(a-=360),o=-(Gl*a)/360,c=o-s,c>e)return null;l=Math.min(e,o+s)}let h=r.AddDays(c),u=r.AddDays(l);return $e(i,h,u,{dt_tolerance_seconds:.1})}function Lm(n){let t=Z0(n),i=(Math.floor(t/90)+1)%4,s=ts(90*i,n,10);if(!s)throw"Cannot find moon quarter";return new jl(i,s)}function eM(n){let t=new Date(n.time.date.getTime()+6*fv);return Lm(t)}function Nm(n){if(!Number.isFinite(n)||n<-500||n>1e5)throw`Invalid elevation: ${n}`;let s,r;n<=11e3?(s=288.15-.0065*n,r=101325*Math.pow(288.15/s,-5.25577)):n<=2e4?(s=216.65,r=22632*Math.exp(-.00015768832*(n-11e3))):(s=216.65+.001*(n-2e4),r=5474.87*Math.pow(216.65/s,34.16319));let a=r/s/(101325/288.15);return new Ql(r,s,a)}function nM(n,t){let e=n.latitude*ot,i=Math.sin(e),s=Math.cos(e),r=1/Math.hypot(s,i*ci),a=r*(ci*ci),o=(n.height-t)/1e3,c=Di*r+o,l=Di*a+o,h=1e3*Math.hypot(c*s,l*i),u=.175*Math.pow(1-.0065/283.15*(n.height-2/3*t),3.256);return De*-(Math.sqrt(2*(1-u)*t/h)/(1-u))}function iM(n){switch(n){case F.Sun:return _m;case F.Moon:return yv;default:return 0}}function j0(n,t,e,i,s,r=0){if(!Number.isFinite(r)||r<0)throw`Invalid value for metersAboveGround: ${r}`;let a=iM(n),o=Nm(t.height-r),l=nM(t,r)-Mv*o.density;return Um(n,t,e,i,s,a,l)}function sM(n,t,e,i,s,r){if(!Number.isFinite(r)||r<-90||r>90)throw`Invalid altitude angle: ${r}`;return Um(n,t,e,i,s,0,r)}function B0(n,t,e,i,s,r,a){if(r<0&&a>=0)return new O0(i,s,r,a);if(r>=0&&a<0)return null;if(n>17)throw"Excessive recursion in rise/set ascent search.";let o=s.ut-i.ut;if(o*ph<1||Math.min(Math.abs(r),Math.abs(a))>e*(o/2))return null;let l=new ui((i.ut+s.ut)/2),h=t(l);return B0(1+n,t,e,i,l,r,h)||B0(1+n,t,e,l,s,h,a)}function rM(n,t){if(t<-90||t>90)throw`Invalid geographic latitude: ${t}`;let e,i;switch(n){case F.Moon:e=4.5,i=8.2;break;case F.Sun:e=.8,i=.5;break;case F.Mercury:e=-1.6,i=1;break;case F.Venus:e=-.8,i=.6;break;case F.Mars:e=-.5,i=.4;break;case F.Jupiter:case F.Saturn:case F.Uranus:case F.Neptune:case F.Pluto:e=-.2,i=.2;break;case F.Star1:case F.Star2:case F.Star3:case F.Star4:case F.Star5:case F.Star6:case F.Star7:case F.Star8:e=-.008,i=.008;break;default:throw`Body not allowed for altitude search: ${n}`}let s=ot*t;return Math.abs((360/gm-e)*Math.cos(s))+Math.abs(i*Math.sin(s))}function Um(n,t,e,i,s,r,a){if(Xr(t),de(s),de(r),de(a),a<-90||a>90)throw`Invalid target altitude angle: ${a}`;let o=.42,c=rM(n,t.latitude);function l(x){let m=ho(n,x,t,!0,!0),S=vh(x,t,m.ra,m.dec).altitude+De*Math.asin(r/m.dist);return e*(S-a)}let h=Bt(i),u=h,d=h,f=l(u),p=f;for(;;){s<0?(u=d.AddDays(-o),f=l(u)):(d=u.AddDays(+o),p=l(d));let x=B0(0,l,c,u,d,f,p);if(x){let m=$e(l,x.tx,x.ty,{dt_tolerance_seconds:.1,init_f1:x.ax,init_f2:x.ay});if(m){if(s<0){if(m.ut<h.ut+s)return null}else if(m.ut>h.ut+s)return null;return m}throw`Rise/set search failed after finding ascent: t1=${u}, t2=${d}, a1=${f}, a2=${p}`}if(s<0){if(u.ut<h.ut+s)return null;d=u,p=f}else{if(d.ut>h.ut+s)return null;u=d,f=p}}}function aM(n,t,e,i,s=1){Xr(t);let r=Bt(i),a=0;if(n===F.Earth)throw"Cannot search for hour angle of the Earth.";if(de(e),e<0||e>=24)throw`Invalid hour angle ${e}`;if(de(s),s===0)throw"Direction must be positive or negative.";for(;;){++a;let o=Li(r),c=ho(n,r,t,!0,!0),l=(e+c.ra-t.longitude/15-o)%24;if(a===1?s>0?l<0&&(l+=24):l>0&&(l-=24):l<-12?l+=24:l>12&&(l-=24),Math.abs(l)*3600<.1){let u=vh(r,t,c.ra,c.dec,"normal");return new th(r,u)}let h=l/24*gm;r=r.AddDays(h)}}function oM(n,t,e){let i=Bt(t),s=Tm(i),r=ho(n,i,e,!0,!0),a=(e.longitude/15+s-r.ra)%24;return a<0&&(a+=24),a}function cM(n){function t(a,o,c){let l=new Date(Date.UTC(n,o-1,c)),h=Dm(a,l,20);if(!h)throw`Cannot find season change near ${l.toISOString()}`;return h}if(n instanceof Date&&Number.isFinite(n.getTime())&&(n=n.getUTCFullYear()),!Number.isSafeInteger(n))throw`Cannot calculate seasons because year argument ${n} is neither a Date nor a safe integer.`;let e=t(0,3,10),i=t(90,6,10),s=t(180,9,10),r=t(270,12,10);return new eh(e,i,s,r)}function Fm(n,t){let e=Bt(t),i=K0(n,F.Sun,e),s;i>180?(s="morning",i=360-i):s="evening";let r=Wr(n,e);return new nh(e,s,r,i)}function lM(n,t){function i(c){let l=c.AddDays(-.005),h=c.AddDays(.01/2),u=Wr(n,l),d=Wr(n,h);return(u-d)/.01}let s=Bt(t),a={Mercury:{s1:50,s2:85},Venus:{s1:40,s2:50}}[n];if(!a)throw"SearchMaxElongation works for Mercury and Venus only.";let o=0;for(;++o<=2;){let c=Os(n,s),l=Os(F.Earth,s),h=qr(c-l),u,d,f;h>=-a.s1&&h<+a.s1?(f=0,u=+a.s1,d=+a.s2):h>=+a.s2||h<-a.s2?(f=0,u=-a.s2,d=-a.s1):h>=0?(f=-ao(n)/4,u=+a.s1,d=+a.s2):(f=-ao(n)/4,u=-a.s2,d=-a.s1);let p=s.AddDays(f),x=$r(n,u,p),m=$r(n,d,x),g=i(x);if(g>=0)throw`SearchMaxElongation: internal error: m1 = ${g}`;let S=i(m);if(S<=0)throw`SearchMaxElongation: internal error: m2 = ${S}`;let T=$e(i,x,m,{init_f1:g,init_f2:S,dt_tolerance_seconds:10});if(!T)throw`SearchMaxElongation: failed search iter ${o} (t1=${x.toString()}, t2=${m.toString()})`;if(T.tt>=s.tt)return Fm(n,T);s=m.AddDays(1)}throw"SearchMaxElongation: failed to find event after 2 tries."}function hM(n,t){if(n!==F.Venus)throw"SearchPeakMagnitude currently works for Venus only.";let e=.01;function i(c){let l=c.AddDays(-e/2),h=c.AddDays(+e/2),u=zl(n,l).mag;return(zl(n,h).mag-u)/e}let s=Bt(t),r=10,a=30,o=0;for(;++o<=2;){let c=Os(n,s),l=Os(F.Earth,s),h=qr(c-l),u,d,f;h>=-r&&h<+r?(f=0,u=+r,d=+a):h>=+a||h<-a?(f=0,u=-a,d=-r):h>=0?(f=-ao(n)/4,u=+r,d=+a):(f=-ao(n)/4,u=-a,d=-r);let p=s.AddDays(f),x=$r(n,u,p),m=$r(n,d,x),g=i(x);if(g>=0)throw`SearchPeakMagnitude: internal error: m1 = ${g}`;let S=i(m);if(S<=0)throw`SearchPeakMagnitude: internal error: m2 = ${S}`;let T=$e(i,x,m,{init_f1:g,init_f2:S,dt_tolerance_seconds:10});if(!T)throw`SearchPeakMagnitude: failed search iter ${o} (t1=${x.toString()}, t2=${m.toString()})`;if(T.tt>=s.tt)return zl(n,T);s=m.AddDays(1)}throw"SearchPeakMagnitude: failed to find event after 2 tries."}function Om(n){function e(c){let l=c.AddDays(-5e-4),h=c.AddDays(.001/2),u=Ki(l).distance_au;return(Ki(h).distance_au-u)/.001}function i(c){return-e(c)}let s=Bt(n),r=e(s),a=5;for(var o=0;o*a<2*Gl;++o){let c=s.AddDays(a),l=e(c);if(r*l<=0){if(r<0||l>0){let h=$e(e,s,c,{init_f1:r,init_f2:l});if(!h)throw"SearchLunarApsis INTERNAL ERROR: perigee search failed!";let u=Ki(h).distance_au;return new Bs(h,0,u)}if(r>0||l<0){let h=$e(i,s,c,{init_f1:-r,init_f2:-l});if(!h)throw"SearchLunarApsis INTERNAL ERROR: apogee search failed!";let u=Ki(h).distance_au;return new Bs(h,1,u)}throw"SearchLunarApsis INTERNAL ERROR: cannot classify apsis event!"}s=c,r=l}throw"SearchLunarApsis INTERNAL ERROR: could not find apsis within 2 synodic months of start date."}function uM(n){let e=Om(n.time.AddDays(11));if(e.kind+n.kind!==1)throw`NextLunarApsis INTERNAL ERROR: did not find alternating apogee/perigee: prev=${n.kind} @ ${n.time.toString()}, next=${e.kind} @ ${e.time.toString()}`;return e}function om(n,t,e,i){let s=t===ji.Apocenter?1:-1,r=10;for(;;){let a=i/(r-1);if(a<1/1440){let l=e.AddDays(a/2),h=Ls(n,l);return new Bs(l,t,h)}let o=-1,c=0;for(let l=0;l<r;++l){let h=e.AddDays(l*a),u=s*Ls(n,h);(l==0||u>c)&&(o=l,c=u)}e=e.AddDays((o-1)*a),i=2*a}}function dM(n,t){let i=t.AddDays(hi[n].OrbitalPeriod*-.08333333333333333),s=t.AddDays(hi[n].OrbitalPeriod*(270/360)),r=i,a=i,o=-1,c=-1,l=(s.ut-i.ut)/99;for(let d=0;d<100;++d){let f=i.AddDays(d*l),p=Ls(n,f);d===0?c=o=p:(p>c&&(c=p,a=f),p<o&&(o=p,r=f))}let h=om(n,0,r.AddDays(-2*l),4*l),u=om(n,1,a.AddDays(-2*l),4*l);if(h.time.tt>=t.tt)return u.time.tt>=t.tt&&u.time.tt<h.time.tt?u:h;if(u.time.tt>=t.tt)return u;throw"Internal error: failed to find Neptune apsis."}function Bm(n,t){if(t=Bt(t),n===F.Neptune||n===F.Pluto)return dM(n,t);function e(c){let h=c.AddDays(-5e-4),u=c.AddDays(.001/2),d=Ls(n,h);return(Ls(n,u)-d)/.001}function i(c){return-e(c)}let s=hi[n].OrbitalPeriod,r=s/6,a=t,o=e(a);for(let c=0;c*r<2*s;++c){let l=a.AddDays(r),h=e(l);if(o*h<=0){let u,d;if(o<0||h>0)u=e,d=ji.Pericenter;else if(o>0||h<0)u=i,d=ji.Apocenter;else throw"Internal error with slopes in SearchPlanetApsis";let f=$e(u,a,l);if(!f)throw"Failed to find slope transition in planetary apsis search.";let p=Ls(n,f);return new Bs(f,d,p)}a=l,o=h}throw"Internal error: should have found planetary apsis within 2 orbital periods."}function fM(n,t){if(t.kind!==ji.Pericenter&&t.kind!==ji.Apocenter)throw`Invalid apsis kind: ${t.kind}`;let e=.25*hi[n].OrbitalPeriod,i=t.time.AddDays(e),s=Bm(n,i);if(s.kind+t.kind!==1)throw`Internal error: previous apsis was ${t.kind}, but found ${s.kind} for next apsis.`;return s}function Yr(n){return new Oe([[n.rot[0][0],n.rot[1][0],n.rot[2][0]],[n.rot[0][1],n.rot[1][1],n.rot[2][1]],[n.rot[0][2],n.rot[1][2],n.rot[2][2]]])}function es(n,t){return new Oe([[t.rot[0][0]*n.rot[0][0]+t.rot[1][0]*n.rot[0][1]+t.rot[2][0]*n.rot[0][2],t.rot[0][1]*n.rot[0][0]+t.rot[1][1]*n.rot[0][1]+t.rot[2][1]*n.rot[0][2],t.rot[0][2]*n.rot[0][0]+t.rot[1][2]*n.rot[0][1]+t.rot[2][2]*n.rot[0][2]],[t.rot[0][0]*n.rot[1][0]+t.rot[1][0]*n.rot[1][1]+t.rot[2][0]*n.rot[1][2],t.rot[0][1]*n.rot[1][0]+t.rot[1][1]*n.rot[1][1]+t.rot[2][1]*n.rot[1][2],t.rot[0][2]*n.rot[1][0]+t.rot[1][2]*n.rot[1][1]+t.rot[2][2]*n.rot[1][2]],[t.rot[0][0]*n.rot[2][0]+t.rot[1][0]*n.rot[2][1]+t.rot[2][0]*n.rot[2][2],t.rot[0][1]*n.rot[2][0]+t.rot[1][1]*n.rot[2][1]+t.rot[2][1]*n.rot[2][2],t.rot[0][2]*n.rot[2][0]+t.rot[1][2]*n.rot[2][1]+t.rot[2][2]*n.rot[2][2]]])}function pM(){return new Oe([[1,0,0],[0,1,0],[0,0,1]])}function mM(n,t,e){if(t!==0&&t!==1&&t!==2)throw`Invalid axis ${t}. Must be [0, 1, 2].`;let i=de(e)*ot,s=Math.cos(i),r=Math.sin(i),a=(t+1)%3,o=(t+2)%3,c=t,l=[[0,0,0],[0,0,0],[0,0,0]];return l[a][a]=s*n.rot[a][a]-r*n.rot[a][o],l[a][o]=r*n.rot[a][a]+s*n.rot[a][o],l[a][c]=n.rot[a][c],l[o][a]=s*n.rot[o][a]-r*n.rot[o][o],l[o][o]=r*n.rot[o][a]+s*n.rot[o][o],l[o][c]=n.rot[o][c],l[c][a]=s*n.rot[c][a]-r*n.rot[c][o],l[c][o]=r*n.rot[c][a]+s*n.rot[c][o],l[c][c]=n.rot[c][c],new Oe(l)}function Sh(n,t){t=Bt(t);let e=n.lat*ot,i=n.lon*ot,s=n.dist*Math.cos(e);return new pe(s*Math.cos(i),s*Math.sin(i),n.dist*Math.sin(e),t)}function Q0(n){let t=td(n);return new Vr(t.lon/15,t.lat,t.dist,n)}function td(n){let t=n.x*n.x+n.y*n.y,e=Math.sqrt(t+n.z*n.z),i,s;if(t===0){if(n.z===0)throw"Zero-length vector not allowed.";s=0,i=n.z<0?-90:90}else s=De*Math.atan2(n.y,n.x),s<0&&(s+=360),i=De*Math.atan2(n.z,Math.sqrt(t));return new Zi(i,s,e)}function km(n){return n=360-n,n>=360?n-=360:n<0&&(n+=360),n}function gM(n,t){let e=td(n);return e.lon=km(e.lon),e.lat+=oo(t,e.lat),e}function _M(n,t,e){t=Bt(t);let i=km(n.lon),s=n.lat+zm(e,n.lat),r=new Zi(s,i,n.dist);return Sh(r,t)}function oo(n,t){let e;if(de(t),t<-90||t>90)return 0;if(n==="normal"||n==="jplhor"){let i=t;i<-1&&(i=-1),e=1.02/Math.tan((i+10.3/(i+5.11))*ot)/60,n==="normal"&&t<-1&&(e*=(t+90)/89)}else if(!n)e=0;else throw`Invalid refraction option: ${n}`;return e}function zm(n,t){if(t<-90||t>90)return 0;let e=t-oo(n,t);for(;;){let i=e+oo(n,e)-t;if(Math.abs(i)<1e-14)return e-t;e-=i}}function Ns(n,t){return new pe(n.rot[0][0]*t.x+n.rot[1][0]*t.y+n.rot[2][0]*t.z,n.rot[0][1]*t.x+n.rot[1][1]*t.y+n.rot[2][1]*t.z,n.rot[0][2]*t.x+n.rot[1][2]*t.y+n.rot[2][2]*t.z,t.t)}function bh(n,t){return new Ne(n.rot[0][0]*t.x+n.rot[1][0]*t.y+n.rot[2][0]*t.z,n.rot[0][1]*t.x+n.rot[1][1]*t.y+n.rot[2][1]*t.z,n.rot[0][2]*t.x+n.rot[1][2]*t.y+n.rot[2][2]*t.z,n.rot[0][0]*t.vx+n.rot[1][0]*t.vy+n.rot[2][0]*t.vz,n.rot[0][1]*t.vx+n.rot[1][1]*t.vy+n.rot[2][1]*t.vz,n.rot[0][2]*t.vx+n.rot[1][2]*t.vy+n.rot[2][2]*t.vz,t.t)}function Ah(){let n=.9174821430670688,t=.3977769691083922;return new Oe([[1,0,0],[0,+n,-t],[0,+t,+n]])}function xM(){let n=.9174821430670688,t=.3977769691083922;return new Oe([[1,0,0],[0,+n,+t],[0,-t,+n]])}function wh(n){n=Bt(n);let t=_h(n,Te.From2000),e=xh(n,Te.From2000);return es(t,e)}function yM(n){let t=Bt(n),e=wh(t),i=qm(t);return es(e,i)}function vM(n){let t=Bt(n),e=Xm(t),i=Th(t);return es(e,i)}function Th(n){n=Bt(n);let t=xh(n,Te.Into2000),e=_h(n,Te.Into2000);return es(t,e)}function ed(n,t){n=Bt(n);let e=Math.sin(t.latitude*ot),i=Math.cos(t.latitude*ot),s=Math.sin(t.longitude*ot),r=Math.cos(t.longitude*ot),a=[i*r,i*s,e],o=[-e*r,-e*s,i],c=[s,-r,0],l=-15*Li(n),h=Nr(l,a),u=Nr(l,o),d=Nr(l,c);return new Oe([[u[0],d[0],h[0]],[u[1],d[1],h[1]],[u[2],d[2],h[2]]])}function Gm(n,t){let e=ed(n,t);return Yr(e)}function Vm(n,t){n=Bt(n);let e=Gm(n,t),i=Th(n);return es(e,i)}function MM(n,t){let e=Vm(n,t);return Yr(e)}function Hm(n){let t=Th(n),e=Ah();return es(t,e)}function Wm(n){let t=Hm(n);return Yr(t)}function $m(n,t){n=Bt(n);let e=Wm(n),i=ed(n,t);return es(e,i)}function SM(n,t){let e=$m(n,t);return Yr(e)}function bM(){return new Oe([[-.0548624779711344,.4941095946388765,-.8676668813529025],[-.8734572784246782,-.4447938112296831,-.1980677870294097],[-.483800052994852,.7470034631630423,.4559861124470794]])}function AM(){return new Oe([[-.0548624779711344,-.8734572784246782,-.483800052994852],[.4941095946388765,-.4447938112296831,.7470034631630423],[-.8676668813529025,-.1980677870294097,.4559861124470794]])}function Xm(n){let e=Qi(Bt(n)).tobl*ot,i=Math.cos(e),s=Math.sin(e);return new Oe([[1,0,0],[0,+i,+s],[0,-s,+i]])}function qm(n){let e=Qi(Bt(n)).tobl*ot,i=Math.cos(e),s=Math.sin(e);return new Oe([[1,0,0],[0,+i,-s],[0,+s,+i]])}function EM(n,t){if(de(n),de(t),t<-90||t>90)throw"Invalid declination angle. Must be -90..+90.";n%=24,n<0&&(n+=24),S0||(S0=wh(new ui(-45655.74141261017)),cm=new ui(0));let e=new Zi(t,15*n,1),i=Sh(e,cm),s=Ns(S0,i),r=Q0(s),a=10/240,o=a/15;for(let c of TM){let l=c[3]*a,h=c[1]*o,u=c[2]*o;if(l<=r.dec&&h<=r.ra&&r.ra<u){let d=wM[c[0]];return new ih(d[0],d[1],r.ra,r.dec)}}throw"Unable to find constellation for given coordinates."}function fo(n,t,e,i){let s=(i.x*e.x+i.y*e.y+i.z*e.z)/(i.x*i.x+i.y*i.y+i.z*i.z),r=s*i.x-e.x,a=s*i.y-e.y,o=s*i.z-e.z,c=Se*Math.hypot(r,a,o),l=+eo-(1+s)*(eo-n),h=-eo+(1+s)*(eo+n);return new k0(t,s,c,l,h,e,i)}function rh(n){let t=Sn(F.Sun,n,!0),e=new pe(-t.x,-t.y,-t.z,t.t),i=pn(n);return fo(_v,n,i,e)}function lm(n){let t=Sn(F.Sun,n,!0),e=pn(n),i=new pe(-e.x,-e.y,-e.z,e.t);return e.x-=t.x,e.y-=t.y,e.z-=t.z,fo(Dn,n,i,e)}function z0(n,t){let e=Em(n,t),i=Sn(F.Sun,n,!0),s=pn(n),r=new pe(e[0]-s.x,e[1]-s.y,e[2]-s.z,n);return s.x-=i.x,s.y-=i.y,s.z-=i.z,fo(Dn,n,r,s)}function ah(n,t,e){let i=Sn(n,e,!0),s=Sn(F.Sun,e,!0),r=new pe(i.x-s.x,i.y-s.y,i.z-s.z,e);return s.x=-i.x,s.y=-i.y,s.z=-i.z,fo(t,e,s,r)}function nd(n,t){let e=11574074074074073e-21,i=t.AddDays(-e),s=t.AddDays(+e),r=n(i);return(n(s).r-r.r)/e}function RM(n,t,e){let i=11574074074074073e-21,s=ah(n,t,e.AddDays(-i));return(ah(n,t,e.AddDays(+i)).r-s.r)/i}function CM(n){let e=n.AddDays(-.03),i=n.AddDays(.03),s=$e(r=>nd(rh,r),e,i);if(!s)throw"Failed to find peak Earth shadow time.";return rh(s)}function PM(n){let e=n.AddDays(-.03),i=n.AddDays(.03),s=$e(r=>nd(lm,r),e,i);if(!s)throw"Failed to find peak Moon shadow time.";return lm(s)}function IM(n,t,e){let s=e.AddDays(-1),r=e.AddDays(1),a=$e(o=>RM(n,t,o),s,r);if(!a)throw"Failed to find peak planet shadow time.";return ah(n,t,a)}function DM(n,t){let i=n.AddDays(-.2),s=n.AddDays(.2);function r(o){return z0(o,t)}let a=$e(o=>nd(r,o),i,s);if(!a)throw`PeakLocalMoonShadow: search failure for search_center_time = ${n}`;return z0(a,t)}function b0(n,t,e){let i=e/1440,s=n.AddDays(-i),r=n.AddDays(+i),a=$e(c=>-(rh(c).r-t),s,n),o=$e(c=>+(rh(c).r-t),n,r);if(!a||!o)throw"Failed to find shadow semiduration";return(o.ut-a.ut)*(1440/2)}function id(n){let t=Ki(n);return De*t.geo_eclip_lat}function Ym(n,t,e){if(n<=0)throw"Radius of first disc must be positive.";if(t<=0)throw"Radius of second disc must be positive.";if(e<0)throw"Distance between discs is not allowed to be negative.";if(e>=n+t)return 0;if(e==0)return n<=t?1:t*t/(n*n);let i=(n*n-t*t+e*e)/(2*e),s=n*n-i*i;if(s<=0)return n<=t?1:t*t/(n*n);let r=Math.sqrt(s),a=n*n*Math.acos(i/n)-i*r,o=t*t*Math.acos((e-i)/t)-(e-i)*r;return(a+o)/(Math.PI*n*n)}function Jm(n,t){let e=new pe(n.x+t.x,n.y+t.y,n.z+t.z,n.t),i=Math.asin(_m/e.Length()),s=Math.asin(vv/t.Length()),r=mh(t,e),a=Ym(i,s,r*ot);return Math.min(.9999,a)}function Km(n){let e=Bt(n);for(let i=0;i<12;++i){let s=ts(180,e,40);if(!s)throw"Cannot find full moon.";let r=id(s);if(Math.abs(r)<1.8){let a=CM(s);if(a.r<a.p+Dn){let o=Ln.Penumbral,c=0,l=0,h=0,u=b0(a.time,a.p+Dn,200);return a.r<a.k+Dn&&(o=Ln.Partial,h=b0(a.time,a.k+Dn,u),a.r+Dn<a.k?(o=Ln.Total,c=1,l=b0(a.time,a.k-Dn,h)):c=Ym(Dn,a.k,a.r)),new sh(o,c,a.time,u,h,l)}}e=s.AddDays(10)}throw"Failed to find lunar eclipse within 12 full moons."}function Zm(n){return n>.014?Ln.Total:Ln.Annular}function LM(n){let t=Ln.Partial,e=n.time,i=n.r,s,r,a=wh(n.time),o=Ns(a,n.dir),c=Ns(a,n.target);o.x*=Se,o.y*=Se,o.z*=Se/ci,c.x*=Se,c.y*=Se,c.z*=Se/ci;let l=Di,h=o.x*o.x+o.y*o.y+o.z*o.z,u=-2*(o.x*c.x+o.y*c.y+o.z*c.z),d=c.x*c.x+c.y*c.y+c.z*c.z-l*l,f=u*u-4*h*d,p;if(f>0){let x=(-u-Math.sqrt(f))/(2*h),m=x*o.x-c.x,g=x*o.y-c.y,S=(x*o.z-c.z)*ci,T=Math.hypot(m,g)*Ir;T==0?s=S>0?90:-90:s=De*Math.atan(S/T);let w=Li(e);r=(De*Math.atan2(g,m)-15*w)%360,r<=-180?r+=360:r>180&&(r-=360);let E=Yr(a),A=new pe(m/Se,g/Se,S/Se,n.time);A=Ns(E,A),A.x+=n.target.x,A.y+=n.target.y,A.z+=n.target.z;let _=fo(ym,n.time,A,n.dir);if(_.r>1e-9||_.r<0)throw`Unexpected shadow distance from geoid intersection = ${_.r}`;t=Zm(_.k),p=t===Ln.Total?1:Jm(n.dir,A)}else p=void 0;return new oh(t,p,e,i,s,r)}function NM(n){n=Bt(n);let t=n.AddDays(10);return Km(t)}function jm(n){n=Bt(n);let t=1.8,e=n,i;for(i=0;i<12;++i){let s=ts(0,e,40);if(!s)throw"Cannot find new moon";let r=id(s);if(Math.abs(r)<t){let a=PM(s);if(a.r<a.p+xm)return LM(a)}e=s.AddDays(10)}throw"Failed to find solar eclipse within 12 full moons."}function UM(n){n=Bt(n);let t=n.AddDays(10);return jm(t)}function hm(n){return n.p-n.r}function um(n){return Math.abs(n.k)-n.r}function FM(n,t){let s=Qm(t,n.time),r=n.time.AddDays(-.2),a=n.time.AddDays(.2),o=kl(t,1,hm,r,n.time),c=kl(t,-1,hm,n.time,a),l,h,u;n.r<Math.abs(n.k)?(r=n.time.AddDays(-.01),a=n.time.AddDays(.01),l=kl(t,1,um,r,n.time),h=kl(t,-1,um,n.time,a),u=Zm(n.k)):u=Ln.Partial;let d=u===Ln.Total?1:Jm(n.dir,n.target);return new lh(u,d,o,l,s,h,c)}function kl(n,t,e,i,s){function r(o){let c=z0(o,n);return t*e(c)}let a=$e(r,i,s);if(!a)throw"Local eclipse transition search failed.";return Qm(n,a)}function Qm(n,t){let e=OM(t,n);return new ch(t,e)}function OM(n,t){let e=ho(F.Sun,n,t,!0,!0);return vh(n,t,e.ra,e.dec,"normal").altitude}function t1(n,t){n=Bt(n),Xr(t);let e=1.8,i=n;for(;;){let s=ts(0,i,40);if(!s)throw"Cannot find next new moon";let r=id(s);if(Math.abs(r)<e){let a=DM(s,t);if(a.r<a.p){let o=FM(a,t);if(o.partial_begin.altitude>0||o.partial_end.altitude>0)return o}}i=s.AddDays(10)}}function BM(n,t){n=Bt(n);let e=n.AddDays(10);return t1(e,t)}function kM(n,t,e,i){let s=ah(t,e,n);return i*(s.r-s.p)}function dm(n,t,e,i,s){let r=$e(a=>kM(a,n,t,s),e,i);if(!r)throw"Planet transit boundary search failed";return r}function e1(n,t){t=Bt(t);let e=.4,i=1,s;switch(n){case F.Mercury:s=2439.7;break;case F.Venus:s=6051.8;break;default:throw`Invalid body: ${n}`}let r=t;for(;;){let a=$r(n,0,r);if(Wr(n,a)<e){let c=IM(n,s,a);if(c.r<c.p){let l=c.time.AddDays(-i),h=dm(n,s,l,c.time,-1),u=c.time.AddDays(+i),d=dm(n,s,c.time,u,1),f=60*Wr(n,c.time);return new hh(h,c.time,d,f)}}r=a.AddDays(10)}}function zM(n,t){t=Bt(t);let e=t.AddDays(100);return e1(n,e)}function i1(n){let t=Bt(n),e=Is(t);for(;;){let i=t.AddDays(n1),s=Is(i);if(e.lat*s.lat<=0){let r=s.lat>e.lat?Pi.Ascending:Pi.Descending,a=$e(o=>r*Is(o).lat,t,i);if(!a)throw"Could not find moon node.";return new uh(r,a)}t=i,e=s}}function GM(n){let t=n.time.AddDays(n1),e=i1(t);switch(n.kind){case Pi.Ascending:if(e.kind!==Pi.Descending)throw`Internal error: previous node was ascending, but this node was: ${e.kind}`;break;case Pi.Descending:if(e.kind!==Pi.Ascending)throw`Internal error: previous node was descending, but this node was: ${e.kind}`;break;default:throw`Previous node has an invalid node kind: ${n.kind}`}return e}function VM(n){let t=Gr([0,0,1],n,Te.Into2000),e=zr(t,n,Te.Into2000),i=new pe(e[0],e[1],e[2],n),s=Q0(i),r=190.41375788700253+360.9856122880876*n.ut;return new co(s.ra,s.dec,r,i)}function sd(n,t){let e=Bt(t),i=e.tt,s=i/36525,r,a,o;switch(n){case F.Sun:r=286.13,a=63.87,o=84.176+14.1844*i;break;case F.Mercury:r=281.0103-.0328*s,a=61.4155-.0049*s,o=329.5988+6.1385108*i+.01067257*Math.sin(ot*(174.7910857+4.092335*i))-.00112309*Math.sin(ot*(349.5821714+8.18467*i))-1104e-7*Math.sin(ot*(164.3732571+12.277005*i))-2539e-8*Math.sin(ot*(339.1643429+16.36934*i))-571e-8*Math.sin(ot*(153.9554286+20.461675*i));break;case F.Venus:r=272.76,a=67.16,o=160.2-1.4813688*i;break;case F.Earth:return VM(e);case F.Moon:let d=ot*(125.045-.0529921*i),f=ot*(250.089-.1059842*i),p=ot*(260.008+13.0120009*i),x=ot*(176.625+13.3407154*i),m=ot*(357.529+.9856003*i),g=ot*(311.589+26.4057084*i),S=ot*(134.963+13.064993*i),T=ot*(276.617+.3287146*i),w=ot*(34.226+1.7484877*i),E=ot*(15.134-.1589763*i),A=ot*(119.743+.0036096*i),_=ot*(239.961+.1643573*i),v=ot*(25.053+12.9590088*i);r=269.9949+.0031*s-3.8787*Math.sin(d)-.1204*Math.sin(f)+.07*Math.sin(p)-.0172*Math.sin(x)+.0072*Math.sin(g)-.0052*Math.sin(E)+.0043*Math.sin(v),a=66.5392+.013*s+1.5419*Math.cos(d)+.0239*Math.cos(f)-.0278*Math.cos(p)+.0068*Math.cos(x)-.0029*Math.cos(g)+9e-4*Math.cos(S)+8e-4*Math.cos(E)-9e-4*Math.cos(v),o=38.3213+(13.17635815-14e-13*i)*i+3.561*Math.sin(d)+.1208*Math.sin(f)-.0642*Math.sin(p)+.0158*Math.sin(x)+.0252*Math.sin(m)-.0066*Math.sin(g)-.0047*Math.sin(S)-.0046*Math.sin(T)+.0028*Math.sin(w)+.0052*Math.sin(E)+.004*Math.sin(A)+.0019*Math.sin(_)-.0044*Math.sin(v);break;case F.Mars:r=317.269202-.10927547*s+68e-6*Math.sin(ot*(198.991226+19139.4819985*s))+238e-6*Math.sin(ot*(226.292679+38280.8511281*s))+52e-6*Math.sin(ot*(249.663391+57420.7251593*s))+9e-6*Math.sin(ot*(266.18351+76560.636795*s))+.419057*Math.sin(ot*(79.398797+.5042615*s)),a=54.432516-.05827105*s+51e-6*Math.cos(ot*(122.433576+19139.9407476*s))+141e-6*Math.cos(ot*(43.058401+38280.8753272*s))+31e-6*Math.cos(ot*(57.663379+57420.7517205*s))+5e-6*Math.cos(ot*(79.476401+76560.6495004*s))+1.591274*Math.cos(ot*(166.325722+.5042615*s)),o=176.049863+350.891982443297*i+145e-6*Math.sin(ot*(129.071773+19140.0328244*s))+157e-6*Math.sin(ot*(36.352167+38281.0473591*s))+4e-5*Math.sin(ot*(56.668646+57420.929536*s))+1e-6*Math.sin(ot*(67.364003+76560.2552215*s))+1e-6*Math.sin(ot*(104.79268+95700.4387578*s))+.584542*Math.sin(ot*(95.391654+.5042615*s));break;case F.Jupiter:let I=ot*(99.360714+4850.4046*s),R=ot*(175.895369+1191.9605*s),N=ot*(300.323162+262.5475*s),O=ot*(114.012305+6070.2476*s),L=ot*(49.511251+64.3*s);r=268.056595-.006499*s+117e-6*Math.sin(I)+938e-6*Math.sin(R)+.001432*Math.sin(N)+3e-5*Math.sin(O)+.00215*Math.sin(L),a=64.495303+.002413*s+5e-5*Math.cos(I)+404e-6*Math.cos(R)+617e-6*Math.cos(N)-13e-6*Math.cos(O)+926e-6*Math.cos(L),o=284.95+870.536*i;break;case F.Saturn:r=40.589-.036*s,a=83.537-.004*s,o=38.9+810.7939024*i;break;case F.Uranus:r=257.311,a=-15.175,o=203.81-501.1600928*i;break;case F.Neptune:let B=ot*(357.85+52.316*s);r=299.36+.7*Math.sin(B),a=43.46-.51*Math.cos(B),o=249.978+541.1397757*i-.48*Math.sin(B);break;case F.Pluto:r=132.993,a=-6.163,o=302.695+56.3625225*i;break;default:throw`Invalid body: ${n}`}let c=a*ot,l=r*ot,h=Math.cos(c),u=new pe(h*Math.cos(l),h*Math.sin(l),Math.sin(c),e);return new co(r/15,a,o,u)}function HM(n,t,e,i){let s=Bt(t),r=R0(e),a=R0(i),o,c;return e===F.Earth&&i===F.Moon?(o=new Ne(0,0,0,0,0,0,s),c=uo(s)):(o=Kl(e,s),c=Kl(i,s)),s1(n,o,r,c,a)}function s1(n,t,e,i,s){let a=.8660254037844386;if(n<1||n>5)throw`Invalid lagrange point ${n}`;if(!Number.isFinite(e)||e<=0)throw"Major mass must be a positive number.";if(!Number.isFinite(s)||s<=0)throw"Minor mass must be a negative number.";let o=i.x-t.x,c=i.y-t.y,l=i.z-t.z,h=o*o+c*c+l*l,u=Math.sqrt(h),d=i.vx-t.vx,f=i.vy-t.vy,p=i.vz-t.vz,x;if(n===4||n===5){let m=c*p-l*f,g=l*d-o*p,S=o*f-c*d,T=g*l-S*c,w=S*o-m*l,E=m*c-g*o,A=Math.sqrt(T*T+w*w+E*E);T/=A,w/=A,E/=A,o/=u,c/=u,l/=u;let _=n==4?+a:-a,v=.5*o+_*T,I=.5*c+_*w,R=.5*l+_*E,N=.5*T-_*o,O=.5*w-_*c,L=.5*E-_*l,B=u*v,W=u*I,Z=u*R,z=d*o+f*c+p*l,tt=d*T+f*w+p*E,X=z*v+tt*N,q=z*I+tt*O,lt=z*R+tt*L;x=new Ne(B,W,Z,X,q,lt,t.t)}else{let m=-u*(s/(e+s)),g=+u*(e/(e+s)),S=(e+s)/(h*u),T,w,E;if(n===1||n===2)T=e/(e+s)*Math.cbrt(s/(3*e)),w=-e,n==1?(T=1-T,E=+s):(T=1+T,E=-s);else if(n===3)T=(7/12*s-e)/(s+e),w=+e,E=+s;else throw`Invalid Langrage point ${n}. Must be an integer 1..5.`;let A=u*T-m,_;do{let v=A-m,I=A-g,R=S*A+w/(v*v)+E/(I*I),N=S-2*w/(v*v*v)-2*E/(I*I*I);_=R/N,A-=_}while(Math.abs(_/u)>1e-14);T=(A-m)/u,x=new Ne(T*o,T*c,T*l,T*d,T*f,T*p,t.t)}return x}var fh,Se,fm,ot,A0,De,V0,iv,sv,rv,av,ov,cv,lv,pm,tm,Wn,Ji,Pr,mm,hv,em,uv,dv,Gl,ph,fv,gm,eo,_m,ci,Ir,Di,pv,mv,xm,gv,_v,xv,yv,Dn,ym,vv,Mv,H0,lo,w0,T0,no,E0,Fr,Or,Br,kr,Sv,Vl,F,bv,Av,Te,hi,un,Mm,ui,Nl,Am,Wl,Ul,pe,Ne,Zi,Vr,Oe,$l,Xl,Us,Dr,C0,P0,ql,D0,Hv,Lr,Ci,Ps,qe,Ii,Fs,ro,Yl,$v,qv,Ol,Jl,F0,Zl,jl,Ql,O0,th,eh,nh,ji,Bs,wM,TM,S0,cm,ih,Ln,sh,k0,oh,ch,lh,hh,Pi,uh,n1,co,G0,dh,po=Tg(()=>{"use strict";fh=173.1446326846693,Se=14959787069098932e-8,fm=63241.07708807546,ot=.017453292519943295,A0=.26179938779914946,De=57.29577951308232,V0=3.819718634205488,iv=71492,sv=66854,rv=69911,av=1821.6,ov=1560.8,cv=2631.2,lv=2410.3,pm=365.24217,tm=new Date("2000-01-01T12:00:00Z"),Wn=2*Math.PI,Ji=3600*(180/Math.PI),Pr=484813681109536e-20,mm=10800*60,hv=2*mm,em=7292115e-11,uv=mm/Math.PI,dv=-.17-5*Math.log10(uv),Gl=29.530588,ph=24*3600,fv=ph*1e3,gm=.9972695717592592,eo=695700,_m=eo/Se,ci=.996647180302104,Ir=ci*ci,Di=6378.1366,pv=Di/Se,mv=Di*ci,xm=6371,gv=88,_v=xm+gv,xv=1738.1,yv=xv/Se,Dn=1737.4,ym=1736,vv=ym/Se,Mv=34/60,H0=81.30056,lo=.0002959122082855911,w0=4912547451450812e-26,T0=7243452486162703e-25,no=8887692390113509e-25,E0=9549535105779258e-26,Fr=2825345909524226e-22,Or=8459715185680659e-23,Br=1292024916781969e-23,kr=1524358900784276e-23,Sv=218869976542597e-26,Vl=no/H0;(function(n){n.Sun="Sun",n.Moon="Moon",n.Mercury="Mercury",n.Venus="Venus",n.Earth="Earth",n.Mars="Mars",n.Jupiter="Jupiter",n.Saturn="Saturn",n.Uranus="Uranus",n.Neptune="Neptune",n.Pluto="Pluto",n.SSB="SSB",n.EMB="EMB",n.Star1="Star1",n.Star2="Star2",n.Star3="Star3",n.Star4="Star4",n.Star5="Star5",n.Star6="Star6",n.Star7="Star7",n.Star8="Star8"})(F||(F={}));bv=[F.Star1,F.Star2,F.Star3,F.Star4,F.Star5,F.Star6,F.Star7,F.Star8],Av=[{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0}];(function(n){n[n.From2000=0]="From2000",n[n.Into2000=1]="Into2000"})(Te||(Te={}));hi={Mercury:{OrbitalPeriod:87.969},Venus:{OrbitalPeriod:224.701},Earth:{OrbitalPeriod:365.256},Mars:{OrbitalPeriod:686.98},Jupiter:{OrbitalPeriod:4332.589},Saturn:{OrbitalPeriod:10759.22},Uranus:{OrbitalPeriod:30685.4},Neptune:{OrbitalPeriod:60189},Pluto:{OrbitalPeriod:90560}};un={Mercury:[[[[4.40250710144,0,0],[.40989414977,1.48302034195,26087.9031415742],[.050462942,4.47785489551,52175.8062831484],[.00855346844,1.16520322459,78263.70942472259],[.00165590362,4.11969163423,104351.61256629678],[.00034561897,.77930768443,130439.51570787099],[7583476e-11,3.71348404924,156527.41884944518]],[[26087.90313685529,0,0],[.01131199811,6.21874197797,26087.9031415742],[.00292242298,3.04449355541,52175.8062831484],[.00075775081,6.08568821653,78263.70942472259],[.00019676525,2.80965111777,104351.61256629678]]],[[[.11737528961,1.98357498767,26087.9031415742],[.02388076996,5.03738959686,52175.8062831484],[.01222839532,3.14159265359,0],[.0054325181,1.79644363964,78263.70942472259],[.0012977877,4.83232503958,104351.61256629678],[.00031866927,1.58088495658,130439.51570787099],[7963301e-11,4.60972126127,156527.41884944518]],[[.00274646065,3.95008450011,26087.9031415742],[.00099737713,3.14159265359,0]]],[[[.39528271651,0,0],[.07834131818,6.19233722598,26087.9031415742],[.00795525558,2.95989690104,52175.8062831484],[.00121281764,6.01064153797,78263.70942472259],[.00021921969,2.77820093972,104351.61256629678],[4354065e-11,5.82894543774,130439.51570787099]],[[.0021734774,4.65617158665,26087.9031415742],[.00044141826,1.42385544001,52175.8062831484]]]],Venus:[[[[3.17614666774,0,0],[.01353968419,5.59313319619,10213.285546211],[.00089891645,5.30650047764,20426.571092422],[5477194e-11,4.41630661466,7860.4193924392],[3455741e-11,2.6996444782,11790.6290886588],[2372061e-11,2.99377542079,3930.2096962196],[1317168e-11,5.18668228402,26.2983197998],[1664146e-11,4.25018630147,1577.3435424478],[1438387e-11,4.15745084182,9683.5945811164],[1200521e-11,6.15357116043,30639.856638633]],[[10213.28554621638,0,0],[.00095617813,2.4640651111,10213.285546211],[7787201e-11,.6247848222,20426.571092422]]],[[[.05923638472,.26702775812,10213.285546211],[.00040107978,1.14737178112,20426.571092422],[.00032814918,3.14159265359,0]],[[.00287821243,1.88964962838,10213.285546211]]],[[[.72334820891,0,0],[.00489824182,4.02151831717,10213.285546211],[1658058e-11,4.90206728031,20426.571092422],[1378043e-11,1.12846591367,11790.6290886588],[1632096e-11,2.84548795207,7860.4193924392],[498395e-11,2.58682193892,9683.5945811164],[221985e-11,2.01346696541,19367.1891622328],[237454e-11,2.55136053886,15720.8387848784]],[[.00034551041,.89198706276,10213.285546211]]]],Earth:[[[[1.75347045673,0,0],[.03341656453,4.66925680415,6283.0758499914],[.00034894275,4.62610242189,12566.1516999828],[3417572e-11,2.82886579754,3.523118349],[3497056e-11,2.74411783405,5753.3848848968],[3135899e-11,3.62767041756,77713.7714681205],[2676218e-11,4.41808345438,7860.4193924392],[2342691e-11,6.13516214446,3930.2096962196],[1273165e-11,2.03709657878,529.6909650946],[1324294e-11,.74246341673,11506.7697697936],[901854e-11,2.04505446477,26.2983197998],[1199167e-11,1.10962946234,1577.3435424478],[857223e-11,3.50849152283,398.1490034082],[779786e-11,1.17882681962,5223.6939198022],[99025e-10,5.23268072088,5884.9268465832],[753141e-11,2.53339052847,5507.5532386674],[505267e-11,4.58292599973,18849.2275499742],[492392e-11,4.20505711826,775.522611324],[356672e-11,2.91954114478,.0673103028],[284125e-11,1.89869240932,796.2980068164],[242879e-11,.34481445893,5486.777843175],[317087e-11,5.84901948512,11790.6290886588],[271112e-11,.31486255375,10977.078804699],[206217e-11,4.80646631478,2544.3144198834],[205478e-11,1.86953770281,5573.1428014331],[202318e-11,2.45767790232,6069.7767545534],[126225e-11,1.08295459501,20.7753954924],[155516e-11,.83306084617,213.299095438]],[[6283.0758499914,0,0],[.00206058863,2.67823455808,6283.0758499914],[4303419e-11,2.63512233481,12566.1516999828]],[[8721859e-11,1.07253635559,6283.0758499914]]],[[],[[.00227777722,3.4137662053,6283.0758499914],[3805678e-11,3.37063423795,12566.1516999828]]],[[[1.00013988784,0,0],[.01670699632,3.09846350258,6283.0758499914],[.00013956024,3.05524609456,12566.1516999828],[308372e-10,5.19846674381,77713.7714681205],[1628463e-11,1.17387558054,5753.3848848968],[1575572e-11,2.84685214877,7860.4193924392],[924799e-11,5.45292236722,11506.7697697936],[542439e-11,4.56409151453,3930.2096962196],[47211e-10,3.66100022149,5884.9268465832],[85831e-11,1.27079125277,161000.6857376741],[57056e-11,2.01374292245,83996.84731811189],[55736e-11,5.2415979917,71430.69561812909],[174844e-11,3.01193636733,18849.2275499742],[243181e-11,4.2734953079,11790.6290886588]],[[.00103018607,1.10748968172,6283.0758499914],[1721238e-11,1.06442300386,12566.1516999828]],[[4359385e-11,5.78455133808,6283.0758499914]]]],Mars:[[[[6.20347711581,0,0],[.18656368093,5.0503710027,3340.6124266998],[.01108216816,5.40099836344,6681.2248533996],[.00091798406,5.75478744667,10021.8372800994],[.00027744987,5.97049513147,3.523118349],[.00010610235,2.93958560338,2281.2304965106],[.00012315897,.84956094002,2810.9214616052],[8926784e-11,4.15697846427,.0172536522],[8715691e-11,6.11005153139,13362.4497067992],[6797556e-11,.36462229657,398.1490034082],[7774872e-11,3.33968761376,5621.8429232104],[3575078e-11,1.6618650571,2544.3144198834],[4161108e-11,.22814971327,2942.4634232916],[3075252e-11,.85696614132,191.4482661116],[2628117e-11,.64806124465,3337.0893083508],[2937546e-11,6.07893711402,.0673103028],[2389414e-11,5.03896442664,796.2980068164],[2579844e-11,.02996736156,3344.1355450488],[1528141e-11,1.14979301996,6151.533888305],[1798806e-11,.65634057445,529.6909650946],[1264357e-11,3.62275122593,5092.1519581158],[1286228e-11,3.06796065034,2146.1654164752],[1546404e-11,2.91579701718,1751.539531416],[1024902e-11,3.69334099279,8962.4553499102],[891566e-11,.18293837498,16703.062133499],[858759e-11,2.4009381194,2914.0142358238],[832715e-11,2.46418619474,3340.5951730476],[83272e-10,4.49495782139,3340.629680352],[712902e-11,3.66335473479,1059.3819301892],[748723e-11,3.82248614017,155.4203994342],[723861e-11,.67497311481,3738.761430108],[635548e-11,2.92182225127,8432.7643848156],[655162e-11,.48864064125,3127.3133312618],[550474e-11,3.81001042328,.9803210682],[55275e-10,4.47479317037,1748.016413067],[425966e-11,.55364317304,6283.0758499914],[415131e-11,.49662285038,213.299095438],[472167e-11,3.62547124025,1194.4470102246],[306551e-11,.38052848348,6684.7479717486],[312141e-11,.99853944405,6677.7017350506],[293198e-11,4.22131299634,20.7753954924],[302375e-11,4.48618007156,3532.0606928114],[274027e-11,.54222167059,3340.545116397],[281079e-11,5.88163521788,1349.8674096588],[231183e-11,1.28242156993,3870.3033917944],[283602e-11,5.7688543494,3149.1641605882],[236117e-11,5.75503217933,3333.498879699],[274033e-11,.13372524985,3340.6797370026],[299395e-11,2.78323740866,6254.6266625236]],[[3340.61242700512,0,0],[.01457554523,3.60433733236,3340.6124266998],[.00168414711,3.92318567804,6681.2248533996],[.00020622975,4.26108844583,10021.8372800994],[3452392e-11,4.7321039319,3.523118349],[2586332e-11,4.60670058555,13362.4497067992],[841535e-11,4.45864030426,2281.2304965106]],[[.00058152577,2.04961712429,3340.6124266998],[.00013459579,2.45738706163,6681.2248533996]]],[[[.03197134986,3.76832042431,3340.6124266998],[.00298033234,4.10616996305,6681.2248533996],[.00289104742,0,0],[.00031365539,4.4465105309,10021.8372800994],[34841e-9,4.7881254926,13362.4497067992]],[[.00217310991,6.04472194776,3340.6124266998],[.00020976948,3.14159265359,0],[.00012834709,1.60810667915,6681.2248533996]]],[[[1.53033488271,0,0],[.1418495316,3.47971283528,3340.6124266998],[.00660776362,3.81783443019,6681.2248533996],[.00046179117,4.15595316782,10021.8372800994],[8109733e-11,5.55958416318,2810.9214616052],[7485318e-11,1.77239078402,5621.8429232104],[5523191e-11,1.3643630377,2281.2304965106],[382516e-10,4.49407183687,13362.4497067992],[2306537e-11,.09081579001,2544.3144198834],[1999396e-11,5.36059617709,3337.0893083508],[2484394e-11,4.9254563992,2942.4634232916],[1960195e-11,4.74249437639,3344.1355450488],[1167119e-11,2.11260868341,5092.1519581158],[1102816e-11,5.00908403998,398.1490034082],[899066e-11,4.40791133207,529.6909650946],[992252e-11,5.83861961952,6151.533888305],[807354e-11,2.10217065501,1059.3819301892],[797915e-11,3.44839203899,796.2980068164],[740975e-11,1.49906336885,2146.1654164752]],[[.01107433345,2.03250524857,3340.6124266998],[.00103175887,2.37071847807,6681.2248533996],[128772e-9,0,0],[.0001081588,2.70888095665,10021.8372800994]],[[.00044242249,.47930604954,3340.6124266998],[8138042e-11,.86998389204,6681.2248533996]]]],Jupiter:[[[[.59954691494,0,0],[.09695898719,5.06191793158,529.6909650946],[.00573610142,1.44406205629,7.1135470008],[.00306389205,5.41734730184,1059.3819301892],[.00097178296,4.14264726552,632.7837393132],[.00072903078,3.64042916389,522.5774180938],[.00064263975,3.41145165351,103.0927742186],[.00039806064,2.29376740788,419.4846438752],[.00038857767,1.27231755835,316.3918696566],[.00027964629,1.7845459182,536.8045120954],[.0001358973,5.7748104079,1589.0728952838],[8246349e-11,3.5822792584,206.1855484372],[8768704e-11,3.63000308199,949.1756089698],[7368042e-11,5.0810119427,735.8765135318],[626315e-10,.02497628807,213.299095438],[6114062e-11,4.51319998626,1162.4747044078],[4905396e-11,1.32084470588,110.2063212194],[5305285e-11,1.30671216791,14.2270940016],[5305441e-11,4.18625634012,1052.2683831884],[4647248e-11,4.69958103684,3.9321532631],[3045023e-11,4.31676431084,426.598190876],[2609999e-11,1.56667394063,846.0828347512],[2028191e-11,1.06376530715,3.1813937377],[1764763e-11,2.14148655117,1066.49547719],[1722972e-11,3.88036268267,1265.5674786264],[1920945e-11,.97168196472,639.897286314],[1633223e-11,3.58201833555,515.463871093],[1431999e-11,4.29685556046,625.6701923124],[973272e-11,4.09764549134,95.9792272178]],[[529.69096508814,0,0],[.00489503243,4.2208293947,529.6909650946],[.00228917222,6.02646855621,7.1135470008],[.00030099479,4.54540782858,1059.3819301892],[.0002072092,5.45943156902,522.5774180938],[.00012103653,.16994816098,536.8045120954],[6067987e-11,4.42422292017,103.0927742186],[5433968e-11,3.98480737746,419.4846438752],[4237744e-11,5.89008707199,14.2270940016]],[[.00047233601,4.32148536482,7.1135470008],[.00030649436,2.929777887,529.6909650946],[.00014837605,3.14159265359,0]]],[[[.02268615702,3.55852606721,529.6909650946],[.00109971634,3.90809347197,1059.3819301892],[.00110090358,0,0],[8101428e-11,3.60509572885,522.5774180938],[6043996e-11,4.25883108339,1589.0728952838],[6437782e-11,.30627119215,536.8045120954]],[[.00078203446,1.52377859742,529.6909650946]]],[[[5.20887429326,0,0],[.25209327119,3.49108639871,529.6909650946],[.00610599976,3.84115365948,1059.3819301892],[.00282029458,2.57419881293,632.7837393132],[.00187647346,2.07590383214,522.5774180938],[.00086792905,.71001145545,419.4846438752],[.00072062974,.21465724607,536.8045120954],[.00065517248,5.9799588479,316.3918696566],[.00029134542,1.67759379655,103.0927742186],[.00030135335,2.16132003734,949.1756089698],[.00023453271,3.54023522184,735.8765135318],[.00022283743,4.19362594399,1589.0728952838],[.00023947298,.2745803748,7.1135470008],[.00013032614,2.96042965363,1162.4747044078],[970336e-10,1.90669633585,206.1855484372],[.00012749023,2.71550286592,1052.2683831884],[7057931e-11,2.18184839926,1265.5674786264],[6137703e-11,6.26418240033,846.0828347512],[2616976e-11,2.00994012876,1581.959348283]],[[.0127180152,2.64937512894,529.6909650946],[.00061661816,3.00076460387,1059.3819301892],[.00053443713,3.89717383175,522.5774180938],[.00031185171,4.88276958012,536.8045120954],[.00041390269,0,0]]]],Saturn:[[[[.87401354025,0,0],[.11107659762,3.96205090159,213.299095438],[.01414150957,4.58581516874,7.1135470008],[.00398379389,.52112032699,206.1855484372],[.00350769243,3.30329907896,426.598190876],[.00206816305,.24658372002,103.0927742186],[792713e-9,3.84007056878,220.4126424388],[.00023990355,4.66976924553,110.2063212194],[.00016573588,.43719228296,419.4846438752],[.00014906995,5.76903183869,316.3918696566],[.0001582029,.93809155235,632.7837393132],[.00014609559,1.56518472,3.9321532631],[.00013160301,4.44891291899,14.2270940016],[.00015053543,2.71669915667,639.897286314],[.00013005299,5.98119023644,11.0457002639],[.00010725067,3.12939523827,202.2533951741],[5863206e-11,.23656938524,529.6909650946],[5227757e-11,4.20783365759,3.1813937377],[6126317e-11,1.76328667907,277.0349937414],[5019687e-11,3.17787728405,433.7117378768],[459255e-10,.61977744975,199.0720014364],[4005867e-11,2.24479718502,63.7358983034],[2953796e-11,.98280366998,95.9792272178],[387367e-10,3.22283226966,138.5174968707],[2461186e-11,2.03163875071,735.8765135318],[3269484e-11,.77492638211,949.1756089698],[1758145e-11,3.2658010994,522.5774180938],[1640172e-11,5.5050445305,846.0828347512],[1391327e-11,4.02333150505,323.5054166574],[1580648e-11,4.37265307169,309.2783226558],[1123498e-11,2.83726798446,415.5524906121],[1017275e-11,3.71700135395,227.5261894396],[848642e-11,3.1915017083,209.3669421749]],[[213.2990952169,0,0],[.01297370862,1.82834923978,213.299095438],[.00564345393,2.88499717272,7.1135470008],[.00093734369,1.06311793502,426.598190876],[.00107674962,2.27769131009,206.1855484372],[.00040244455,2.04108104671,220.4126424388],[.00019941774,1.2795439047,103.0927742186],[.00010511678,2.7488034213,14.2270940016],[6416106e-11,.38238295041,639.897286314],[4848994e-11,2.43037610229,419.4846438752],[4056892e-11,2.92133209468,110.2063212194],[3768635e-11,3.6496533078,3.9321532631]],[[.0011644133,1.17988132879,7.1135470008],[.00091841837,.0732519584,213.299095438],[.00036661728,0,0],[.00015274496,4.06493179167,206.1855484372]]],[[[.04330678039,3.60284428399,213.299095438],[.00240348302,2.85238489373,426.598190876],[.00084745939,0,0],[.00030863357,3.48441504555,220.4126424388],[.00034116062,.57297307557,206.1855484372],[.0001473407,2.11846596715,639.897286314],[9916667e-11,5.79003188904,419.4846438752],[6993564e-11,4.7360468972,7.1135470008],[4807588e-11,5.43305312061,316.3918696566]],[[.00198927992,4.93901017903,213.299095438],[.00036947916,3.14159265359,0],[.00017966989,.5197943111,426.598190876]]],[[[9.55758135486,0,0],[.52921382865,2.39226219573,213.299095438],[.01873679867,5.2354960466,206.1855484372],[.01464663929,1.64763042902,426.598190876],[.00821891141,5.93520042303,316.3918696566],[.00547506923,5.0153261898,103.0927742186],[.0037168465,2.27114821115,220.4126424388],[.00361778765,3.13904301847,7.1135470008],[.00140617506,5.70406606781,632.7837393132],[.00108974848,3.29313390175,110.2063212194],[.00069006962,5.94099540992,419.4846438752],[.00061053367,.94037691801,639.897286314],[.00048913294,1.55733638681,202.2533951741],[.00034143772,.19519102597,277.0349937414],[.00032401773,5.47084567016,949.1756089698],[.00020936596,.46349251129,735.8765135318],[9796004e-11,5.20477537945,1265.5674786264],[.00011993338,5.98050967385,846.0828347512],[208393e-9,1.52102476129,433.7117378768],[.00015298404,3.0594381494,529.6909650946],[6465823e-11,.17732249942,1052.2683831884],[.00011380257,1.7310542704,522.5774180938],[3419618e-11,4.94550542171,1581.959348283]],[[.0618298134,.2584351148,213.299095438],[.00506577242,.71114625261,206.1855484372],[.00341394029,5.79635741658,426.598190876],[.00188491195,.47215589652,220.4126424388],[.00186261486,3.14159265359,0],[.00143891146,1.40744822888,7.1135470008]],[[.00436902572,4.78671677509,213.299095438]]]],Uranus:[[[[5.48129294297,0,0],[.09260408234,.89106421507,74.7815985673],[.01504247898,3.6271926092,1.4844727083],[.00365981674,1.89962179044,73.297125859],[.00272328168,3.35823706307,149.5631971346],[.00070328461,5.39254450063,63.7358983034],[.00068892678,6.09292483287,76.2660712756],[.00061998615,2.26952066061,2.9689454166],[.00061950719,2.85098872691,11.0457002639],[.0002646877,3.14152083966,71.8126531507],[.00025710476,6.11379840493,454.9093665273],[.0002107885,4.36059339067,148.0787244263],[.00017818647,1.74436930289,36.6485629295],[.00014613507,4.73732166022,3.9321532631],[.00011162509,5.8268179635,224.3447957019],[.0001099791,.48865004018,138.5174968707],[9527478e-11,2.95516862826,35.1640902212],[7545601e-11,5.236265824,109.9456887885],[4220241e-11,3.23328220918,70.8494453042],[40519e-9,2.277550173,151.0476698429],[3354596e-11,1.0654900738,4.4534181249],[2926718e-11,4.62903718891,9.5612275556],[349034e-10,5.48306144511,146.594251718],[3144069e-11,4.75199570434,77.7505439839],[2922333e-11,5.35235361027,85.8272988312],[2272788e-11,4.36600400036,70.3281804424],[2051219e-11,1.51773566586,.1118745846],[2148602e-11,.60745949945,38.1330356378],[1991643e-11,4.92437588682,277.0349937414],[1376226e-11,2.04283539351,65.2203710117],[1666902e-11,3.62744066769,380.12776796],[1284107e-11,3.11347961505,202.2533951741],[1150429e-11,.93343589092,3.1813937377],[1533221e-11,2.58594681212,52.6901980395],[1281604e-11,.54271272721,222.8603229936],[1372139e-11,4.19641530878,111.4301614968],[1221029e-11,.1990065003,108.4612160802],[946181e-11,1.19253165736,127.4717966068],[1150989e-11,4.17898916639,33.6796175129]],[[74.7815986091,0,0],[.00154332863,5.24158770553,74.7815985673],[.00024456474,1.71260334156,1.4844727083],[9258442e-11,.4282973235,11.0457002639],[8265977e-11,1.50218091379,63.7358983034],[915016e-10,1.41213765216,149.5631971346]]],[[[.01346277648,2.61877810547,74.7815985673],[623414e-9,5.08111189648,149.5631971346],[.00061601196,3.14159265359,0],[9963722e-11,1.61603805646,76.2660712756],[992616e-10,.57630380333,73.297125859]],[[.00034101978,.01321929936,74.7815985673]]],[[[19.21264847206,0,0],[.88784984413,5.60377527014,74.7815985673],[.03440836062,.32836099706,73.297125859],[.0205565386,1.7829515933,149.5631971346],[.0064932241,4.52247285911,76.2660712756],[.00602247865,3.86003823674,63.7358983034],[.00496404167,1.40139935333,454.9093665273],[.00338525369,1.58002770318,138.5174968707],[.00243509114,1.57086606044,71.8126531507],[.00190522303,1.99809394714,1.4844727083],[.00161858838,2.79137786799,148.0787244263],[.00143706183,1.38368544947,11.0457002639],[.00093192405,.17437220467,36.6485629295],[.00071424548,4.24509236074,224.3447957019],[.00089806014,3.66105364565,109.9456887885],[.00039009723,1.66971401684,70.8494453042],[.00046677296,1.39976401694,35.1640902212],[.00039025624,3.36234773834,277.0349937414],[.00036755274,3.88649278513,146.594251718],[.00030348723,.70100838798,151.0476698429],[.00029156413,3.180563367,77.7505439839],[.00022637073,.72518687029,529.6909650946],[.00011959076,1.7504339214,984.6003316219],[.00025620756,5.25656086672,380.12776796]],[[.01479896629,3.67205697578,74.7815985673]]]],Neptune:[[[[5.31188633046,0,0],[.0179847553,2.9010127389,38.1330356378],[.01019727652,.48580922867,1.4844727083],[.00124531845,4.83008090676,36.6485629295],[.00042064466,5.41054993053,2.9689454166],[.00037714584,6.09221808686,35.1640902212],[.00033784738,1.24488874087,76.2660712756],[.00016482741,7727998e-11,491.5579294568],[9198584e-11,4.93747051954,39.6175083461],[899425e-10,.27462171806,175.1660598002]],[[38.13303563957,0,0],[.00016604172,4.86323329249,1.4844727083],[.00015744045,2.27887427527,38.1330356378]]],[[[.03088622933,1.44104372644,38.1330356378],[.00027780087,5.91271884599,76.2660712756],[.00027623609,0,0],[.00015355489,2.52123799551,36.6485629295],[.00015448133,3.50877079215,39.6175083461]]],[[[30.07013205828,0,0],[.27062259632,1.32999459377,38.1330356378],[.01691764014,3.25186135653,36.6485629295],[.00807830553,5.18592878704,1.4844727083],[.0053776051,4.52113935896,35.1640902212],[.00495725141,1.5710564165,491.5579294568],[.00274571975,1.84552258866,175.1660598002],[.0001201232,1.92059384991,1021.2488945514],[.00121801746,5.79754470298,76.2660712756],[.00100896068,.3770272493,73.297125859],[.00135134092,3.37220609835,39.6175083461],[7571796e-11,1.07149207335,388.4651552382]]]]};Mm=W0;ui=class n{constructor(t){if(t instanceof n){this.date=t.date,this.ut=t.ut,this.tt=t.tt;return}let e=1e3*3600*24;if(t instanceof Date&&Number.isFinite(t.getTime())){this.date=t,this.ut=(t.getTime()-tm.getTime())/e,this.tt=nm(this.ut);return}if(Number.isFinite(t)){this.date=new Date(tm.getTime()+t*e),this.ut=t,this.tt=nm(this.ut);return}throw"Argument must be a Date object, an AstroTime object, or a numeric UTC Julian date."}static FromTerrestrialTime(t){let e=new n(t);for(;;){let i=t-e.tt;if(Math.abs(i)<1e-12)return e;e=e.AddDays(i)}}toString(){return this.date.toISOString()}AddDays(t){return new n(this.ut+t)}};Am=0;Wl=class{constructor(t,e,i,s,r,a){this.elat=t,this.elon=e,this.mlat=i,this.mlon=s,this.dist_km=r,this.diam_deg=a}};pe=class{constructor(t,e,i,s){this.x=t,this.y=e,this.z=i,this.t=s}Length(){return Math.hypot(this.x,this.y,this.z)}},Ne=class{constructor(t,e,i,s,r,a,o){this.x=t,this.y=e,this.z=i,this.vx=s,this.vy=r,this.vz=a,this.t=o}},Zi=class{constructor(t,e,i){this.lat=de(t),this.lon=de(e),this.dist=de(i)}},Vr=class{constructor(t,e,i,s){this.ra=de(t),this.dec=de(e),this.dist=de(i),this.vec=s}};Oe=class{constructor(t){this.rot=t}};$l=class{constructor(t,e,i,s){this.azimuth=de(t),this.altitude=de(e),this.ra=de(i),this.dec=de(s)}},Xl=class{constructor(t,e,i){this.vec=t,this.elat=de(e),this.elon=de(i)}};Us=class{constructor(t,e,i){this.latitude=t,this.longitude=e,this.height=i,Xr(this)}};Dr=365250,C0=0,P0=1,ql=2;D0=51,Hv=29200,Lr=146,Ci=201,Ps=[[-73e4,[-26.118207232108,-14.376168177825,3.384402515299],[.0016339372163656,-.0027861699588508,-.0013585880229445]],[-700800,[41.974905202127,-.448502952929,-12.770351505989],[.00073458569351457,.0022785014891658,.00048619778602049]],[-671600,[14.706930780744,44.269110540027,9.353698474772],[-.00210001479998,.00022295915939915,.00070143443551414]],[-642400,[-29.441003929957,-6.43016153057,6.858481011305],[.00084495803960544,-.0030783914758711,-.0012106305981192]],[-613200,[39.444396946234,-6.557989760571,-13.913760296463],[.0011480029005873,.0022400006880665,.00035168075922288]],[-584e3,[20.2303809507,43.266966657189,7.382966091923],[-.0019754081700585,.00053457141292226,.00075929169129793]],[-554800,[-30.65832536462,2.093818874552,9.880531138071],[61010603013347e-18,-.0031326500935382,-.00099346125151067]],[-525600,[35.737703251673,-12.587706024764,-14.677847247563],[.0015802939375649,.0021347678412429,.00019074436384343]],[-496400,[25.466295188546,41.367478338417,5.216476873382],[-.0018054401046468,.0008328308359951,.00080260156912107]],[-467200,[-29.847174904071,10.636426313081,12.297904180106],[-.00063257063052907,-.0029969577578221,-.00074476074151596]],[-438e3,[30.774692107687,-18.236637015304,-14.945535879896],[.0020113162005465,.0019353827024189,-20937793168297e-19]],[-408800,[30.243153324028,38.656267888503,2.938501750218],[-.0016052508674468,.0011183495337525,.00083333973416824]],[-379600,[-27.288984772533,18.643162147874,14.023633623329],[-.0011856388898191,-.0027170609282181,-.00049015526126399]],[-350400,[24.519605196774,-23.245756064727,-14.626862367368],[.0024322321483154,.0016062008146048,-.00023369181613312]],[-321200,[34.505274805875,35.125338586954,.557361475637],[-.0013824391637782,.0013833397561817,.00084823598806262]],[-292e3,[-23.275363915119,25.818514298769,15.055381588598],[-.0016062295460975,-.0023395961498533,-.00024377362639479]],[-262800,[17.050384798092,-27.180376290126,-13.608963321694],[.0028175521080578,.0011358749093955,-.00049548725258825]],[-233600,[38.093671910285,30.880588383337,-1.843688067413],[-.0011317697153459,.0016128814698472,.00084177586176055]],[-204400,[-18.197852930878,31.932869934309,15.438294826279],[-.0019117272501813,-.0019146495909842,-19657304369835e-18]],[-175200,[8.528924039997,-29.618422200048,-11.805400994258],[.0031034370787005,.0005139363329243,-.00077293066202546]],[-146e3,[40.94685725864,25.904973592021,-4.256336240499],[-.00083652705194051,.0018129497136404,.0008156422827306]],[-116800,[-12.326958895325,36.881883446292,15.217158258711],[-.0021166103705038,-.001481442003599,.00017401209844705]],[-87600,[-.633258375909,-30.018759794709,-9.17193287495],[.0032016994581737,-.00025279858672148,-.0010411088271861]],[-58400,[42.936048423883,20.344685584452,-6.588027007912],[-.00050525450073192,.0019910074335507,.00077440196540269]],[-29200,[-5.975910552974,40.61180995846,14.470131723673],[-.0022184202156107,-.0010562361130164,.00033652250216211]],[0,[-9.875369580774,-27.978926224737,-5.753711824704],[.0030287533248818,-.0011276087003636,-.0012651326732361]],[29200,[43.958831986165,14.214147973292,-8.808306227163],[-.00014717608981871,.0021404187242141,.00071486567806614]],[58400,[.67813676352,43.094461639362,13.243238780721],[-.0022358226110718,-.00063233636090933,.00047664798895648]],[87600,[-18.282602096834,-23.30503958666,-1.766620508028],[.0025567245263557,-.0019902940754171,-.0013943491701082]],[116800,[43.873338744526,7.700705617215,-10.814273666425],[.00023174803055677,.0022402163127924,.00062988756452032]],[146e3,[7.392949027906,44.382678951534,11.629500214854],[-.002193281545383,-.00021751799585364,.00059556516201114]],[175200,[-24.981690229261,-16.204012851426,2.466457544298],[.001819398914958,-.0026765419531201,-.0013848283502247]],[204400,[42.530187039511,.845935508021,-12.554907527683],[.00065059779150669,.0022725657282262,.00051133743202822]],[233600,[13.999526486822,44.462363044894,9.669418486465],[-.0021079296569252,.00017533423831993,.00069128485798076]],[262800,[-29.184024803031,-7.371243995762,6.493275957928],[.00093581363109681,-.0030610357109184,-.0012364201089345]],[292e3,[39.831980671753,-6.078405766765,-13.909815358656],[.0011117769689167,.0022362097830152,.00036230548231153]],[321200,[20.294955108476,43.417190420251,7.450091985932],[-.0019742157451535,.00053102050468554,.00075938408813008]],[350400,[-30.66999230216,2.318743558955,9.973480913858],[45605107450676e-18,-.0031308219926928,-.00099066533301924]],[379600,[35.626122155983,-12.897647509224,-14.777586508444],[.0016015684949743,.0021171931182284,.00018002516202204]],[408800,[26.133186148561,41.232139187599,5.00640132622],[-.0017857704419579,.00086046232702817,.00080614690298954]],[438e3,[-29.57674022923,11.863535943587,12.631323039872],[-.00072292830060955,-.0029587820140709,-.000708242964503]],[467200,[29.910805787391,-19.159019294,-15.013363865194],[.0020871080437997,.0018848372554514,-38528655083926e-18]],[496400,[31.375957451819,38.050372720763,2.433138343754],[-.0015546055556611,.0011699815465629,.00083565439266001]],[525600,[-26.360071336928,20.662505904952,14.414696258958],[-.0013142373118349,-.0026236647854842,-.00042542017598193]],[554800,[22.599441488648,-24.508879898306,-14.484045731468],[.0025454108304806,.0014917058755191,-.00030243665086079]],[584e3,[35.877864013014,33.894226366071,-.224524636277],[-.0012941245730845,.0014560427668319,.00084762160640137]],[613200,[-21.538149762417,28.204068269761,15.321973799534],[-.001731211740901,-.0021939631314577,-.0001631691327518]],[642400,[13.971521374415,-28.339941764789,-13.083792871886],[.0029334630526035,.00091860931752944,-.00059939422488627]],[671600,[39.526942044143,28.93989736011,-2.872799527539],[-.0010068481658095,.001702113288809,.00083578230511981]],[700800,[-15.576200701394,34.399412961275,15.466033737854],[-.0020098814612884,-.0017191109825989,70414782780416e-18]],[73e4,[4.24325283709,-30.118201690825,-10.707441231349],[.0031725847067411,.0001609846120227,-.00090672150593868]]],qe=class n{constructor(t,e,i){this.x=t,this.y=e,this.z=i}clone(){return new n(this.x,this.y,this.z)}ToAstroVector(t){return new pe(this.x,this.y,this.z,t)}static zero(){return new n(0,0,0)}quadrature(){return this.x*this.x+this.y*this.y+this.z*this.z}add(t){return new n(this.x+t.x,this.y+t.y,this.z+t.z)}sub(t){return new n(this.x-t.x,this.y-t.y,this.z-t.z)}incr(t){this.x+=t.x,this.y+=t.y,this.z+=t.z}decr(t){this.x-=t.x,this.y-=t.y,this.z-=t.z}mul(t){return new n(t*this.x,t*this.y,t*this.z)}div(t){return new n(this.x/t,this.y/t,this.z/t)}mean(t){return new n((this.x+t.x)/2,(this.y+t.y)/2,(this.z+t.z)/2)}neg(){return new n(-this.x,-this.y,-this.z)}},Ii=class n{constructor(t,e,i){this.tt=t,this.r=e,this.v=i}clone(){return new n(this.tt,this.r,this.v)}sub(t){return new n(this.tt,this.r.sub(t.r),this.v.sub(t.v))}};Fs=class{constructor(t){let e=new Ii(t,new qe(0,0,0),new qe(0,0,0));this.Jupiter=In(e,t,F.Jupiter,Fr),this.Saturn=In(e,t,F.Saturn,Or),this.Uranus=In(e,t,F.Uranus,Br),this.Neptune=In(e,t,F.Neptune,kr),this.Jupiter.r.decr(e.r),this.Jupiter.v.decr(e.v),this.Saturn.r.decr(e.r),this.Saturn.v.decr(e.v),this.Uranus.r.decr(e.r),this.Uranus.v.decr(e.v),this.Neptune.r.decr(e.r),this.Neptune.v.decr(e.v),this.Sun=new Ii(t,e.r.mul(-1),e.v.mul(-1))}Acceleration(t){let e=to(t,lo,this.Sun.r);return e.incr(to(t,Fr,this.Jupiter.r)),e.incr(to(t,Or,this.Saturn.r)),e.incr(to(t,Br,this.Uranus.r)),e.incr(to(t,kr,this.Neptune.r)),e}},ro=class n{constructor(t,e,i,s){this.tt=t,this.r=e,this.v=i,this.a=s}clone(){return new n(this.tt,this.r.clone(),this.v.clone(),this.a.clone())}},Yl=class{constructor(t,e){this.bary=t,this.grav=e}};$v=[];qv=new Oe([[.999432765338654,-.0336771074697641,0],[.0303959428906285,.902057912352809,.430543388542295],[-.0144994559663353,-.430299169409101,.902569881273754]]),Ol=[{mu:282489428433814e-21,al:[1.446213296021224,3.5515522861824],a:[[.0028210960212903,0,0]],l:[[-.0001925258348666,4.9369589722645,.01358483658305],[-970803596076e-16,4.3188796477322,.01303413843243],[-8988174165e-14,1.9080016428617,.00305064867158],[-553101050262e-16,1.4936156681569,.01293892891155]],z:[[.0041510849668155,4.089939635545,-.01290686414666],[.0006260521444113,1.446188898627,3.5515522949802],[352747346169e-16,2.1256287034578,.00012727416567]],zeta:[[.0003142172466014,2.7964219722923,-.002315096098],[904169207946e-16,1.0477061879627,-.00056920638196]]},{mu:282483274392893e-21,al:[-.3735263437471362,1.76932271112347],a:[[.0044871037804314,0,0],[4324367498e-16,1.819645606291,1.7822295777568]],l:[[.0008576433172936,4.3188693178264,.01303413830805],[.0004549582875086,1.4936531751079,.01293892881962],[.0003248939825174,1.8196494533458,1.7822295777568],[-.0003074250079334,4.9377037005911,.01358483286724],[.0001982386144784,1.907986905476,.00305101212869],[.0001834063551804,2.1402853388529,.00145009789338],[-.0001434383188452,5.622214036663,.89111478887838],[-771939140944e-16,4.300272437235,2.6733443704266]],z:[[-.0093589104136341,4.0899396509039,-.01290686414666],[.0002988994545555,5.9097265185595,1.7693227079462],[.000213903639035,2.1256289300016,.00012727418407],[.0001980963564781,2.743516829265,.00067797343009],[.0001210388158965,5.5839943711203,320566149e-13],[837042048393e-16,1.6094538368039,-.90402165808846],[823525166369e-16,1.4461887708689,3.5515522949802]],zeta:[[.0040404917832303,1.0477063169425,-.0005692064054],[.0002200421034564,3.3368857864364,-.00012491307307],[.0001662544744719,2.4134862374711,0],[590282470983e-16,5.9719930968366,-3056160225e-14]]},{mu:282498184184723e-21,al:[.2874089391143348,.878207923589328],a:[[.0071566594572575,0,0],[1393029911e-15,1.1586745884981,2.6733443704266]],l:[[.0002310797886226,2.1402987195942,.00145009784384],[-.0001828635964118,4.3188672736968,.01303413828263],[.0001512378778204,4.9373102372298,.01358483481252],[-.0001163720969778,4.300265986149,2.6733443704266],[-955478069846e-16,1.4936612842567,.01293892879857],[815246854464e-16,5.6222137132535,.89111478887838],[-801219679602e-16,1.2995922951532,1.0034433456729],[-607017260182e-16,.64978769669238,.50172167043264]],z:[[.0014289811307319,2.1256295942739,.00012727413029],[.000771093122676,5.5836330003496,320643411e-13],[.0005925911780766,4.0899396636448,-.01290686414666],[.0002045597496146,5.2713683670372,-.12523544076106],[.0001785118648258,.28743156721063,.8782079244252],[.0001131999784893,1.4462127277818,3.5515522949802],[-65877816921e-15,2.2702423990985,-1.7951364394537],[497058888328e-16,5.9096792204858,1.7693227129285]],zeta:[[.0015932721570848,3.3368862796665,-.00012491307058],[.0008533093128905,2.4133881688166,0],[.0003513347911037,5.9720789850127,-3056101771e-14],[-.0001441929255483,1.0477061764435,-.00056920632124]]},{mu:282492144889909e-21,al:[-.3620341291375704,.376486233433828],a:[[.0125879701715314,0,0],[3595204947e-15,.64965776007116,.50172168165034],[27580210652e-16,1.808423578151,3.1750660413359]],l:[[.0005586040123824,2.1404207189815,.00145009793231],[-.0003805813868176,2.7358844897853,2972965062e-14],[.0002205152863262,.649796525964,.5017216724358],[.0001877895151158,1.8084787604005,3.1750660413359],[766916975242e-16,6.2720114319755,1.3928364636651],[747056855106e-16,1.2995916202344,1.0034433456729]],z:[[.0073755808467977,5.5836071576084,3206509914e-14],[.0002065924169942,5.9209831565786,.37648624194703],[.0001589869764021,.28744006242623,.8782079244252],[-.0001561131605348,2.1257397865089,.00012727441285],[.0001486043380971,1.4462134301023,3.5515522949802],[635073108731e-16,5.9096803285954,1.7693227129285],[599351698525e-16,4.1125517584798,-2.7985797954589],[540660842731e-16,5.5390350845569,.00286834082283],[-489596900866e-16,4.6218149483338,-.62695712529519]],zeta:[[.0038422977898495,2.4133922085557,0],[.0022453891791894,5.9721736773277,-3056125525e-14],[-.0002604479450559,3.3368746306409,-.00012491309972],[33211214323e-15,5.5604137742337,.00290037688507]]}],Jl=class{constructor(t,e,i,s){this.io=t,this.europa=e,this.ganymede=i,this.callisto=s}};F0=class{constructor(t,e,i,s){this.observerBody=t,this.targetBody=e,this.aberration=i,this.observerPos=s}Position(t){this.aberration&&(this.observerPos=li(this.observerBody,t));let e=li(this.targetBody,t);return new pe(e.x-this.observerPos.x,e.y-this.observerPos.y,e.z-this.observerPos.z,t)}};Zl=class{constructor(t,e,i,s,r,a,o,c){this.time=t,this.mag=e,this.phase_angle=i,this.helio_dist=s,this.geo_dist=r,this.gc=a,this.hc=o,this.ring_tilt=c,this.phase_fraction=(1+Math.cos(ot*i))/2}};jl=class{constructor(t,e){this.quarter=t,this.time=e}};Ql=class{constructor(t,e,i){this.pressure=t,this.temperature=e,this.density=i}};O0=class{constructor(t,e,i,s){this.tx=t,this.ty=e,this.ax=i,this.ay=s}};th=class{constructor(t,e){this.time=t,this.hor=e}};eh=class{constructor(t,e,i,s){this.mar_equinox=t,this.jun_solstice=e,this.sep_equinox=i,this.dec_solstice=s}};nh=class{constructor(t,e,i,s){this.time=t,this.visibility=e,this.elongation=i,this.ecliptic_separation=s}};(function(n){n[n.Pericenter=0]="Pericenter",n[n.Apocenter=1]="Apocenter"})(ji||(ji={}));Bs=class{constructor(t,e,i){this.time=t,this.kind=e,this.dist_au=i,this.dist_km=i*Se}};wM=[["And","Andromeda"],["Ant","Antila"],["Aps","Apus"],["Aql","Aquila"],["Aqr","Aquarius"],["Ara","Ara"],["Ari","Aries"],["Aur","Auriga"],["Boo","Bootes"],["Cae","Caelum"],["Cam","Camelopardis"],["Cap","Capricornus"],["Car","Carina"],["Cas","Cassiopeia"],["Cen","Centaurus"],["Cep","Cepheus"],["Cet","Cetus"],["Cha","Chamaeleon"],["Cir","Circinus"],["CMa","Canis Major"],["CMi","Canis Minor"],["Cnc","Cancer"],["Col","Columba"],["Com","Coma Berenices"],["CrA","Corona Australis"],["CrB","Corona Borealis"],["Crt","Crater"],["Cru","Crux"],["Crv","Corvus"],["CVn","Canes Venatici"],["Cyg","Cygnus"],["Del","Delphinus"],["Dor","Dorado"],["Dra","Draco"],["Equ","Equuleus"],["Eri","Eridanus"],["For","Fornax"],["Gem","Gemini"],["Gru","Grus"],["Her","Hercules"],["Hor","Horologium"],["Hya","Hydra"],["Hyi","Hydrus"],["Ind","Indus"],["Lac","Lacerta"],["Leo","Leo"],["Lep","Lepus"],["Lib","Libra"],["LMi","Leo Minor"],["Lup","Lupus"],["Lyn","Lynx"],["Lyr","Lyra"],["Men","Mensa"],["Mic","Microscopium"],["Mon","Monoceros"],["Mus","Musca"],["Nor","Norma"],["Oct","Octans"],["Oph","Ophiuchus"],["Ori","Orion"],["Pav","Pavo"],["Peg","Pegasus"],["Per","Perseus"],["Phe","Phoenix"],["Pic","Pictor"],["PsA","Pisces Austrinus"],["Psc","Pisces"],["Pup","Puppis"],["Pyx","Pyxis"],["Ret","Reticulum"],["Scl","Sculptor"],["Sco","Scorpius"],["Sct","Scutum"],["Ser","Serpens"],["Sex","Sextans"],["Sge","Sagitta"],["Sgr","Sagittarius"],["Tau","Taurus"],["Tel","Telescopium"],["TrA","Triangulum Australe"],["Tri","Triangulum"],["Tuc","Tucana"],["UMa","Ursa Major"],["UMi","Ursa Minor"],["Vel","Vela"],["Vir","Virgo"],["Vol","Volans"],["Vul","Vulpecula"]],TM=[[83,0,8640,2112],[83,2880,5220,2076],[83,7560,8280,2068],[83,6480,7560,2064],[15,0,2880,2040],[10,3300,3840,1968],[15,0,1800,1920],[10,3840,5220,1920],[83,6300,6480,1920],[33,7260,7560,1920],[15,0,1263,1848],[10,4140,4890,1848],[83,5952,6300,1800],[15,7260,7440,1800],[10,2868,3300,1764],[33,3300,4080,1764],[83,4680,5952,1680],[13,1116,1230,1632],[33,7350,7440,1608],[33,4080,4320,1596],[15,0,120,1584],[83,5040,5640,1584],[15,8490,8640,1584],[33,4320,4860,1536],[33,4860,5190,1512],[15,8340,8490,1512],[10,2196,2520,1488],[33,7200,7350,1476],[15,7393.2,7416,1462],[10,2520,2868,1440],[82,2868,3030,1440],[33,7116,7200,1428],[15,7200,7393.2,1428],[15,8232,8340,1418],[13,0,876,1404],[33,6990,7116,1392],[13,612,687,1380],[13,876,1116,1368],[10,1116,1140,1368],[15,8034,8232,1350],[10,1800,2196,1344],[82,5052,5190,1332],[33,5190,6990,1332],[10,1140,1200,1320],[15,7968,8034,1320],[15,7416,7908,1316],[13,0,612,1296],[50,2196,2340,1296],[82,4350,4860,1272],[33,5490,5670,1272],[15,7908,7968,1266],[10,1200,1800,1260],[13,8232,8400,1260],[33,5670,6120,1236],[62,735,906,1212],[33,6120,6564,1212],[13,0,492,1200],[62,492,600,1200],[50,2340,2448,1200],[13,8400,8640,1200],[82,4860,5052,1164],[13,0,402,1152],[13,8490,8640,1152],[39,6543,6564,1140],[33,6564,6870,1140],[30,6870,6900,1140],[62,600,735,1128],[82,3030,3300,1128],[13,60,312,1104],[82,4320,4350,1080],[50,2448,2652,1068],[30,7887,7908,1056],[30,7875,7887,1050],[30,6900,6984,1044],[82,3300,3660,1008],[82,3660,3882,960],[8,5556,5670,960],[39,5670,5880,960],[50,3330,3450,954],[0,0,906,882],[62,906,924,882],[51,6969,6984,876],[62,1620,1689,864],[30,7824,7875,864],[44,7875,7920,864],[7,2352,2652,852],[50,2652,2790,852],[0,0,720,840],[44,7920,8214,840],[44,8214,8232,828],[0,8232,8460,828],[62,924,978,816],[82,3882,3960,816],[29,4320,4440,816],[50,2790,3330,804],[48,3330,3558,804],[0,258,507,792],[8,5466,5556,792],[0,8460,8550,770],[29,4440,4770,768],[0,8550,8640,752],[29,5025,5052,738],[80,870,978,736],[62,978,1620,736],[7,1620,1710,720],[51,6543,6969,720],[82,3960,4320,696],[30,7080,7530,696],[7,1710,2118,684],[48,3558,3780,684],[29,4770,5025,684],[0,0,24,672],[80,507,600,672],[7,2118,2352,672],[37,2838,2880,672],[30,7530,7824,672],[30,6933,7080,660],[80,690,870,654],[25,5820,5880,648],[8,5430,5466,624],[25,5466,5820,624],[51,6612,6792,624],[48,3870,3960,612],[51,6792,6933,612],[80,600,690,600],[66,258,306,570],[48,3780,3870,564],[87,7650,7710,564],[77,2052,2118,548],[0,24,51,528],[73,5730,5772,528],[37,2118,2238,516],[87,7140,7290,510],[87,6792,6930,506],[0,51,306,504],[87,7290,7404,492],[37,2811,2838,480],[87,7404,7650,468],[87,6930,7140,460],[6,1182,1212,456],[75,6792,6840,444],[59,2052,2076,432],[37,2238,2271,420],[75,6840,7140,388],[77,1788,1920,384],[39,5730,5790,384],[75,7140,7290,378],[77,1662,1788,372],[77,1920,2016,372],[23,4620,4860,360],[39,6210,6570,344],[23,4272,4620,336],[37,2700,2811,324],[39,6030,6210,308],[61,0,51,300],[77,2016,2076,300],[37,2520,2700,300],[61,7602,7680,300],[37,2271,2496,288],[39,6570,6792,288],[31,7515,7578,284],[61,7578,7602,284],[45,4146,4272,264],[59,2247,2271,240],[37,2496,2520,240],[21,2811,2853,240],[61,8580,8640,240],[6,600,1182,238],[31,7251,7308,204],[8,4860,5430,192],[61,8190,8580,180],[21,2853,3330,168],[45,3330,3870,168],[58,6570,6718.4,150],[3,6718.4,6792,150],[31,7500,7515,144],[20,2520,2526,132],[73,6570,6633,108],[39,5790,6030,96],[58,6570,6633,72],[61,7728,7800,66],[66,0,720,48],[73,6690,6792,48],[31,7308,7500,48],[34,7500,7680,48],[61,7680,7728,48],[61,7920,8190,48],[61,7800,7920,42],[20,2526,2592,36],[77,1290,1662,0],[59,1662,1680,0],[20,2592,2910,0],[85,5280,5430,0],[58,6420,6570,0],[16,954,1182,-42],[77,1182,1290,-42],[73,5430,5856,-78],[59,1680,1830,-96],[59,2100,2247,-96],[73,6420,6468,-96],[73,6570,6690,-96],[3,6690,6792,-96],[66,8190,8580,-96],[45,3870,4146,-144],[85,4146,4260,-144],[66,0,120,-168],[66,8580,8640,-168],[85,5130,5280,-192],[58,5730,5856,-192],[3,7200,7392,-216],[4,7680,7872,-216],[58,6180,6468,-240],[54,2100,2910,-264],[35,1770,1830,-264],[59,1830,2100,-264],[41,2910,3012,-264],[74,3450,3870,-264],[85,4260,4620,-264],[58,6330,6360,-280],[3,6792,7200,-288.8],[35,1740,1770,-348],[4,7392,7680,-360],[73,6180,6570,-384],[72,6570,6792,-384],[41,3012,3090,-408],[58,5856,5895,-438],[41,3090,3270,-456],[26,3870,3900,-456],[71,5856,5895,-462],[47,5640,5730,-480],[28,4530,4620,-528],[85,4620,5130,-528],[41,3270,3510,-576],[16,600,954,-585.2],[35,954,1350,-585.2],[26,3900,4260,-588],[28,4260,4530,-588],[47,5130,5370,-588],[58,5856,6030,-590],[16,0,600,-612],[11,7680,7872,-612],[4,7872,8580,-612],[16,8580,8640,-612],[41,3510,3690,-636],[35,1692,1740,-654],[46,1740,2202,-654],[11,7200,7680,-672],[41,3690,3810,-700],[41,4530,5370,-708],[47,5370,5640,-708],[71,5640,5760,-708],[35,1650,1692,-720],[58,6030,6336,-720],[76,6336,6420,-720],[41,3810,3900,-748],[19,2202,2652,-792],[41,4410,4530,-792],[41,3900,4410,-840],[36,1260,1350,-864],[68,3012,3372,-882],[35,1536,1650,-888],[76,6420,6900,-888],[65,7680,8280,-888],[70,8280,8400,-888],[36,1080,1260,-950],[1,3372,3960,-954],[70,0,600,-960],[36,600,1080,-960],[35,1392,1536,-960],[70,8400,8640,-960],[14,5100,5370,-1008],[49,5640,5760,-1008],[71,5760,5911.5,-1008],[9,1740,1800,-1032],[22,1800,2370,-1032],[67,2880,3012,-1032],[35,1230,1392,-1056],[71,5911.5,6420,-1092],[24,6420,6900,-1092],[76,6900,7320,-1092],[53,7320,7680,-1092],[35,1080,1230,-1104],[9,1620,1740,-1116],[49,5520,5640,-1152],[63,0,840,-1156],[35,960,1080,-1176],[40,1470,1536,-1176],[9,1536,1620,-1176],[38,7680,7920,-1200],[67,2160,2880,-1218],[84,2880,2940,-1218],[35,870,960,-1224],[40,1380,1470,-1224],[63,0,660,-1236],[12,2160,2220,-1260],[84,2940,3042,-1272],[40,1260,1380,-1276],[32,1380,1440,-1276],[63,0,570,-1284],[35,780,870,-1296],[64,1620,1800,-1296],[49,5418,5520,-1296],[84,3042,3180,-1308],[12,2220,2340,-1320],[14,4260,4620,-1320],[49,5100,5418,-1320],[56,5418,5520,-1320],[32,1440,1560,-1356],[84,3180,3960,-1356],[14,3960,4050,-1356],[5,6300,6480,-1368],[78,6480,7320,-1368],[38,7920,8400,-1368],[40,1152,1260,-1380],[64,1800,1980,-1380],[12,2340,2460,-1392],[63,0,480,-1404],[35,480,780,-1404],[63,8400,8640,-1404],[32,1560,1650,-1416],[56,5520,5911.5,-1440],[43,7320,7680,-1440],[64,1980,2160,-1464],[18,5460,5520,-1464],[5,5911.5,5970,-1464],[18,5370,5460,-1526],[5,5970,6030,-1526],[64,2160,2460,-1536],[12,2460,3252,-1536],[14,4050,4260,-1536],[27,4260,4620,-1536],[14,4620,5232,-1536],[18,4860,4920,-1560],[5,6030,6060,-1560],[40,780,1152,-1620],[69,1152,1650,-1620],[18,5310,5370,-1620],[5,6060,6300,-1620],[60,6300,6480,-1620],[81,7920,8400,-1620],[32,1650,2370,-1680],[18,4920,5310,-1680],[79,5310,6120,-1680],[81,0,480,-1800],[42,1260,1650,-1800],[86,2370,3252,-1800],[12,3252,4050,-1800],[55,4050,4920,-1800],[60,6480,7680,-1800],[43,7680,8400,-1800],[81,8400,8640,-1800],[81,270,480,-1824],[42,0,1260,-1980],[17,2760,4920,-1980],[2,4920,6480,-1980],[52,1260,2760,-2040],[57,0,8640,-2160]],ih=class{constructor(t,e,i,s){this.symbol=t,this.name=e,this.ra1875=i,this.dec1875=s}};(function(n){n.Penumbral="penumbral",n.Partial="partial",n.Annular="annular",n.Total="total"})(Ln||(Ln={}));sh=class{constructor(t,e,i,s,r,a){this.kind=t,this.obscuration=e,this.peak=i,this.sd_penum=s,this.sd_partial=r,this.sd_total=a}},k0=class{constructor(t,e,i,s,r,a,o){this.time=t,this.u=e,this.r=i,this.k=s,this.p=r,this.target=a,this.dir=o}};oh=class{constructor(t,e,i,s,r,a){this.kind=t,this.obscuration=e,this.peak=i,this.distance=s,this.latitude=r,this.longitude=a}};ch=class{constructor(t,e){this.time=t,this.altitude=e}},lh=class{constructor(t,e,i,s,r,a,o){this.kind=t,this.obscuration=e,this.partial_begin=i,this.total_begin=s,this.peak=r,this.total_end=a,this.partial_end=o}};hh=class{constructor(t,e,i,s){this.start=t,this.peak=e,this.finish=i,this.separation=s}};(function(n){n[n.Invalid=0]="Invalid",n[n.Ascending=1]="Ascending",n[n.Descending=-1]="Descending"})(Pi||(Pi={}));uh=class{constructor(t,e){this.kind=t,this.time=e}},n1=10;co=class{constructor(t,e,i,s){this.ra=t,this.dec=e,this.spin=i,this.north=s}};G0=class n{constructor(t,e,i){let s=Bt(e);this.originBody=t;for(let c of i)if(c.t.tt!==s.tt)throw"Inconsistent times in bodyStates";let r=[],a=n.CalcSolarSystem(s);this.curr=new dh(s,a,r);let o=this.InternalBodyState(t);for(let c of i){let l=new qe(c.x+o.r.x,c.y+o.r.y,c.z+o.r.z),h=new qe(c.vx+o.v.x,c.vy+o.v.y,c.vz+o.v.z),u=qe.zero();r.push(new ro(s.tt,l,h,u))}this.CalcBodyAccelerations(),this.prev=this.Duplicate()}get OriginBody(){return this.originBody}get Time(){return this.curr.time}Update(t){let e=Bt(t),i=e.tt-this.curr.time.tt;if(i===0)this.prev=this.Duplicate();else{this.Swap(),this.curr.time=e,this.curr.gravitators=n.CalcSolarSystem(e);for(let a=0;a<this.curr.bodies.length;++a){let o=this.prev.bodies[a];this.curr.bodies[a].r=Hr(i,o.r,o.v,o.a)}this.CalcBodyAccelerations();for(let a=0;a<this.curr.bodies.length;++a){let o=this.prev.bodies[a],c=this.curr.bodies[a],l=o.a.mean(c.a);c.tt=e.tt,c.r=Hr(i,o.r,o.v,l),c.v=L0(i,o.v,l)}this.CalcBodyAccelerations()}let s=[],r=this.InternalBodyState(this.originBody);for(let a of this.curr.bodies)s.push(new Ne(a.r.x-r.r.x,a.r.y-r.r.y,a.r.z-r.r.z,a.v.x-r.v.x,a.v.y-r.v.y,a.v.z-r.v.z,e));return s}Swap(){let t=this.curr;this.curr=this.prev,this.prev=t}SolarSystemBodyState(t){let e=this.InternalBodyState(t),i=this.InternalBodyState(this.originBody);return Cs(e.sub(i),this.curr.time)}InternalBodyState(t){if(t===F.SSB)return new Ii(this.curr.time.tt,qe.zero(),qe.zero());let e=this.curr.gravitators[t];if(e)return e;throw`Invalid body: ${t}`}static CalcSolarSystem(t){let e={},i=new Ii(t.tt,qe.zero(),qe.zero());e[F.Mercury]=In(i,t.tt,F.Mercury,w0),e[F.Venus]=In(i,t.tt,F.Venus,T0),e[F.Earth]=In(i,t.tt,F.Earth,no+Vl),e[F.Mars]=In(i,t.tt,F.Mars,E0),e[F.Jupiter]=In(i,t.tt,F.Jupiter,Fr),e[F.Saturn]=In(i,t.tt,F.Saturn,Or),e[F.Uranus]=In(i,t.tt,F.Uranus,Br),e[F.Neptune]=In(i,t.tt,F.Neptune,kr);for(let s in e)e[s].r.decr(i.r),e[s].v.decr(i.v);return e[F.Sun]=new Ii(t.tt,i.r.neg(),i.v.neg()),e}CalcBodyAccelerations(){for(let t of this.curr.bodies)t.a=qe.zero(),n.AddAcceleration(t.a,t.r,this.curr.gravitators[F.Sun].r,lo),n.AddAcceleration(t.a,t.r,this.curr.gravitators[F.Mercury].r,w0),n.AddAcceleration(t.a,t.r,this.curr.gravitators[F.Venus].r,T0),n.AddAcceleration(t.a,t.r,this.curr.gravitators[F.Earth].r,no+Vl),n.AddAcceleration(t.a,t.r,this.curr.gravitators[F.Mars].r,E0),n.AddAcceleration(t.a,t.r,this.curr.gravitators[F.Jupiter].r,Fr),n.AddAcceleration(t.a,t.r,this.curr.gravitators[F.Saturn].r,Or),n.AddAcceleration(t.a,t.r,this.curr.gravitators[F.Uranus].r,Br),n.AddAcceleration(t.a,t.r,this.curr.gravitators[F.Neptune].r,kr)}static AddAcceleration(t,e,i,s){let r=i.x-e.x,a=i.y-e.y,o=i.z-e.z,c=r*r+a*a+o*o,l=s/(c*Math.sqrt(c));t.x+=r*l,t.y+=a*l,t.z+=o*l}Duplicate(){let t={};for(let i in this.curr.gravitators)t[i]=this.curr.gravitators[i].clone();let e=[];for(let i of this.curr.bodies)e.push(i.clone());return new dh(this.curr.time,t,e)}},dh=class{constructor(t,e,i){this.time=t,this.gravitators=e,this.bodies=i}}});var b1=Eg(ns=>{"use strict";Object.defineProperty(ns,"__esModule",{value:!0});ns.AYANAMSA_SYSTEMS=void 0;ns.getNutationInLongitude=M1;ns.getAyanamsaBySystem=S1;ns.getAyanamsa=lS;var $n=(po(),Cg(r1));ns.AYANAMSA_SYSTEMS=["Lahiri","Raman","KP","SuryaSiddhanta","TrueChitra","TruePushya","DrikLahiri"];var KM=23,ZM=-.023,jM=2451545,QM=24405875e-1,tS=36525,Ch=3600,eS=23*3600+3060+25.532,nS=5029.0966,iS=1.11161,sS={Raman:5206.685,KP:348.669,SuryaSiddhanta:10663.32};function y1(n){return(n.getTime()/864e5+QM-jM)/tS}function v1(n){let t=y1(n);return(eS+nS*t+iS*t*t)/Ch}var rS={raDeg:(13+25/60+11.57937/3600)*15,decDeg:-(11+9/60+40.7501/3600),pmRa:-42.35,pmDec:-30.67,siderealLon:180},aS={raDeg:(8+44/60+41.09921/3600)*15,decDeg:18+9/60+15.5034/3600,pmRa:-17.67,pmDec:-229.26,siderealLon:106},ea=Math.PI/180;function oS(n,t){let e=(0,$n.MakeTime)(t),i=e.tt/365.25,s=n.decDeg*ea+n.pmDec*i/36e5*ea,r=n.raDeg*ea+n.pmRa*i/36e5/Math.cos(n.decDeg*ea)*ea,a=(0,$n.BaryState)($n.Body.Earth,e),o=Math.cos(s)*Math.cos(r)+a.vx/$n.C_AUDAY,c=Math.cos(s)*Math.sin(r)+a.vy/$n.C_AUDAY,l=Math.sin(s)+a.vz/$n.C_AUDAY,h=(0,$n.RotateVector)((0,$n.Rotation_EQJ_ECT)(e),new $n.Vector(o,c,l,e));return(Math.atan2(h.y,h.x)/ea+360)%360}function x1(n,t){return((oS(t,n)-t.siderealLon)%360+360)%360}function M1(n){return(0,$n.e_tilt)((0,$n.MakeTime)(n)).dpsi/Ch}function cS(n,t){let e=v1(n);return t==="Lahiri"?e:e-sS[t]/Ch}function S1(n,t="Lahiri"){switch(t){case"TrueChitra":return x1(n,rS);case"TruePushya":return x1(n,aS);case"Lahiri":case"Raman":case"KP":case"SuryaSiddhanta":return cS(n,t)+M1(n);case"DrikLahiri":{let e=y1(n);return v1(n)+(KM+ZM*e)/Ch}default:throw new Error(`Unknown ayanamsa system '${String(t)}'. Supported: ${ns.AYANAMSA_SYSTEMS.join(", ")}`)}}function lS(n){return S1(n,"Lahiri")}});var Lf=0,Tu=1,Nf=2;var Va=1,Uf=2,Sr=3,Xi=0,hn=1,ii=2,bs=0,br=1,Eu=2,Ru=3,Cu=4,Ff=5;var As=100,Of=101,Bf=102,kf=103,zf=104,Gf=200,Vf=201,Hf=202,Wf=203,Pu=204,Iu=205,$f=206,Xf=207,qf=208,Yf=209,Jf=210,Kf=211,Zf=212,jf=213,Qf=214,lc=0,hc=1,uc=2,or=3,dc=4,fc=5,pc=6,mc=7,Du=0,tp=1,ep=2,si=0,Lu=1,Nu=2,Uu=3,Fu=4,Ou=5,Bu=6,ku=7;var zu=300,Ei=301,qi=302,Ha=303,Wa=304,cr=1e3,jn=1001,gc=1002,Ie=1003,Gc=1004;var Gu=1005;var ln=1006,np=1007;var ws=1008;var Mn=1009,Vu=1010,Hu=1011,Ar=1012,Vc=1013,Gn=1014,Pn=1015,Vn=1016,Hc=1017,Wc=1018,Ts=1020,Wu=35902,$u=35899,Xu=1021,qu=1022,Hn=1023,ei=1026,ri=1027,Yu=1028,$c=1029,Yi=1030,Xc=1031;var qc=1033,$a=33776,Xa=33777,qa=33778,Ya=33779,Yc=35840,Jc=35841,Kc=35842,Zc=35843,jc=36196,Qc=37492,tl=37496,el=37488,nl=37489,Ja=37490,il=37491,sl=37808,rl=37809,al=37810,ol=37811,cl=37812,ll=37813,hl=37814,ul=37815,dl=37816,fl=37817,pl=37818,ml=37819,gl=37820,_l=37821,xl=36492,yl=36494,vl=36495,Ml=36283,Sl=36284,Ka=36285,bl=36286;var Sa=2300,_c=2301,ac=2302,xu=2303,yu=2400,vu=2401,Mu=2402;var ip=3200;var Ju=0,sp=1,Ri="",cn="srgb",ba="srgb-linear",Aa="linear",_e="srgb";var oc=7680;var rp=519,ap=512,op=513,cp=514,Ku=515,lp=516,hp=517,Zu=518,ju=519,Qu=35044;var t0="300 es",En=2e3,wa=2001;function Pg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Ig={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ig.Float16Array=Float16Array);function Dg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function lr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function up(){let n=lr("canvas");return n.style.display="block",n}var tf={},hr=null;function Ta(...n){let t="THREE."+n.shift();hr?hr("log",t,...n):console.log(t,...n)}function dp(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function qt(...n){n=dp(n);let t="THREE."+n.shift();if(hr)hr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Ht(...n){n=dp(n);let t="THREE."+n.shift();if(hr)hr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Qn(...n){let t=n.join(" ");t in tf||(tf[t]=!0,qt(...n))}function fp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var pp={[lc]:lc,[uc]:pc,[dc]:dc,[or]:fc,[hc]:hc,[pc]:uc,[mc]:mc,[fc]:or},ni=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Yh=Math.PI/180,xc=180/Math.PI;function Es(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]).toLowerCase()}function le(n,t,e){return Math.max(t,Math.min(e,n))}function Lg(n,t){return(n%t+t)%t}function Jh(n,t,e){return(1-e)*n+e*t}function Al(n){return Math.pow(2,Math.floor(Math.log2(n)))}function wl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=wl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function gp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=wl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var r0=class r0{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};r0.prototype.isVector2=!0;var Kt=r0,Rn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||c!==d||l!==f||h!==p){let m=c*d+l*f+h*p+u*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let S=Math.acos(m),T=Math.sin(S);g=Math.sin(g*S)/T,o=Math.sin(o*S)/T,c=c*g+d*o,l=l*g+f*o,h=h*g+p*o,u=u*g+x*o}else{c=c*g+d*o,l=l*g+f*o,h=h*g+p*o,u=u*g+x*o;let S=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=S,l*=S,h*=S,u*=S}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+c*f-l*d,t[e+1]=c*p+h*d+l*u-o*f,t[e+2]=l*p+h*f+o*d-c*u,t[e+3]=h*p-o*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),u=o(r/2),d=c(i/2),f=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"YZX":this._x=d*h*u+l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u-d*f*p;break;case"XZY":this._x=d*h*u-l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u+d*f*p;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},a0=class a0{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ef.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ef.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Kh.copy(this).projectOnVector(t),this.sub(Kh)}reflect(t){return this.sub(Kh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};a0.prototype.isVector3=!0;var V=a0,Kh=new V,ef=new Rn,o0=class o0{constructor(t,e,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],x=s[0],m=s[3],g=s[6],S=s[1],T=s[4],w=s[7],E=s[2],A=s[5],_=s[8];return r[0]=a*x+o*S+c*E,r[3]=a*m+o*T+c*A,r[6]=a*g+o*w+c*_,r[1]=l*x+h*S+u*E,r[4]=l*m+h*T+u*A,r[7]=l*g+h*w+u*_,r[2]=d*x+f*S+p*E,r[5]=d*m+f*T+p*A,r[8]=d*g+f*w+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,p=e*u+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*l-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(i*c-l*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zh.makeScale(t,e)),this}rotate(t){return Qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zh.makeRotation(-t)),this}translate(t,e){return Qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};o0.prototype.isMatrix3=!0;var Zt=o0,Zh=new Zt,nf=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sf=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ng(){let n={enabled:!0,workingColorSpace:ba,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_e&&(s.r=bi(s.r),s.g=bi(s.g),s.b=bi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_e&&(s.r=ar(s.r),s.g=ar(s.g),s.b=ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ri?Aa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ba]:{primaries:t,whitePoint:i,transfer:Aa,toXYZ:nf,fromXYZ:sf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:t,whitePoint:i,transfer:_e,toXYZ:nf,fromXYZ:sf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),n}var ce=Ng();function bi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ar(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Vs,yc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Vs===void 0&&(Vs=lr("canvas")),Vs.width=t.width,Vs.height=t.height;let s=Vs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Vs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=lr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=bi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(bi(e[i]/255)*255):e[i]=bi(e[i]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ug=0,ur=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=Es(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(jh(s[a].image)):r.push(jh(s[a]))}else r=jh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function jh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?yc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var Fg=0,Qh=new V,Qe=class n extends ni{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=jn,s=jn,r=ln,a=ws,o=Hn,c=Mn,l=n.DEFAULT_ANISOTROPY,h=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=Es(),this.name="",this.source=new ur(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qh).x}get height(){return this.source.getSize(Qh).y}get depth(){return this.source.getSize(Qh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case cr:t.x=t.x-Math.floor(t.x);break;case jn:t.x=t.x<0?0:1;break;case gc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case cr:t.y=t.y-Math.floor(t.y);break;case jn:t.y=t.y<0?0:1;break;case gc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=zu;Qe.DEFAULT_ANISOTROPY=1;var c0=class c0{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=le(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],p=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(l+1)/2,w=(f+1)/2,E=(g+1)/2,A=(h+d)/4,_=(u+x)/4,v=(p+m)/4;return T>w&&T>E?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=A/i,r=_/i):w>E?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=A/s,r=v/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=_/r,s=v/r),this.set(i,s,r,e),this}let S=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-p)/S,this.y=(u-x)/S,this.z=(d-h)/S,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};c0.prototype.isVector4=!0;var we=c0,vc=class extends ni{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Qe({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ur(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends vc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ea=class extends Qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Mc=class extends Qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var zc=class zc{constructor(t,e,i,s,r,a,o,c,l,h,u,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,u,d,f,p,x,m)}set(t,e,i,s,r,a,o,c,l,h,u,d,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zc().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Hs.setFromMatrixColumn(t,0).length(),r=1/Hs.setFromMatrixColumn(t,1).length(),a=1/Hs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,x=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+p*l,e[5]=d-x*l,e[9]=-o*c,e[2]=x-d*l,e[6]=p+f*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,p=l*h,x=l*u;e[0]=d+x*o,e[4]=p*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=x+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,p=l*h,x=l*u;e[0]=d-x*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,x=o*u;e[0]=c*h,e[4]=p*l-f,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=f*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,f=a*l,p=o*c,x=o*l;e[0]=c*h,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*c,f=a*l,p=o*c,x=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Og,t,Bg)}lookAt(t,e,i){let s=this.elements;return gn.subVectors(t,e),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Oi.crossVectors(i,gn),Oi.lengthSq()===0&&(Math.abs(i.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Oi.crossVectors(i,gn)),Oi.normalize(),Po.crossVectors(gn,Oi),s[0]=Oi.x,s[4]=Po.x,s[8]=gn.x,s[1]=Oi.y,s[5]=Po.y,s[9]=gn.y,s[2]=Oi.z,s[6]=Po.z,s[10]=gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],x=i[6],m=i[10],g=i[14],S=i[3],T=i[7],w=i[11],E=i[15],A=s[0],_=s[4],v=s[8],I=s[12],R=s[1],N=s[5],O=s[9],L=s[13],B=s[2],W=s[6],Z=s[10],z=s[14],tt=s[3],X=s[7],q=s[11],lt=s[15];return r[0]=a*A+o*R+c*B+l*tt,r[4]=a*_+o*N+c*W+l*X,r[8]=a*v+o*O+c*Z+l*q,r[12]=a*I+o*L+c*z+l*lt,r[1]=h*A+u*R+d*B+f*tt,r[5]=h*_+u*N+d*W+f*X,r[9]=h*v+u*O+d*Z+f*q,r[13]=h*I+u*L+d*z+f*lt,r[2]=p*A+x*R+m*B+g*tt,r[6]=p*_+x*N+m*W+g*X,r[10]=p*v+x*O+m*Z+g*q,r[14]=p*I+x*L+m*z+g*lt,r[3]=S*A+T*R+w*B+E*tt,r[7]=S*_+T*N+w*W+E*X,r[11]=S*v+T*O+w*Z+E*q,r[15]=S*I+T*L+w*z+E*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15],S=c*f-l*d,T=o*f-l*u,w=o*d-c*u,E=a*f-l*h,A=a*d-c*h,_=a*u-o*h;return e*(x*S-m*T+g*w)-i*(p*S-m*E+g*A)+s*(p*T-x*E+g*_)-r*(p*w-x*A+m*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-i*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],S=e*o-i*a,T=e*c-s*a,w=e*l-r*a,E=i*c-s*o,A=i*l-r*o,_=s*l-r*c,v=h*x-u*p,I=h*m-d*p,R=h*g-f*p,N=u*m-d*x,O=u*g-f*x,L=d*g-f*m,B=S*L-T*O+w*N+E*R-A*I+_*v;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/B;return t[0]=(o*L-c*O+l*N)*W,t[1]=(s*O-i*L-r*N)*W,t[2]=(x*_-m*A+g*E)*W,t[3]=(d*A-u*_-f*E)*W,t[4]=(c*R-a*L-l*I)*W,t[5]=(e*L-s*R+r*I)*W,t[6]=(m*w-p*_-g*T)*W,t[7]=(h*_-d*w+f*T)*W,t[8]=(a*O-o*R+l*v)*W,t[9]=(i*R-e*O-r*v)*W,t[10]=(p*A-x*w+g*S)*W,t[11]=(u*w-h*A-f*S)*W,t[12]=(o*I-a*N-c*v)*W,t[13]=(e*N-i*I+s*v)*W,t[14]=(x*T-p*E-m*S)*W,t[15]=(h*E-u*T+d*S)*W,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,p=r*u,x=a*h,m=a*u,g=o*u,S=c*l,T=c*h,w=c*u,E=i.x,A=i.y,_=i.z;return s[0]=(1-(x+g))*E,s[1]=(f+w)*E,s[2]=(p-T)*E,s[3]=0,s[4]=(f-w)*A,s[5]=(1-(d+g))*A,s[6]=(m+S)*A,s[7]=0,s[8]=(p+T)*_,s[9]=(m-S)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Hs.set(s[0],s[1],s[2]).length(),o=Hs.set(s[4],s[5],s[6]).length(),c=Hs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),On.copy(this);let l=1/a,h=1/o,u=1/c;return On.elements[0]*=l,On.elements[1]*=l,On.elements[2]*=l,On.elements[4]*=h,On.elements[5]*=h,On.elements[6]*=h,On.elements[8]*=u,On.elements[9]*=u,On.elements[10]*=u,e.setFromRotationMatrix(On),i.x=a,i.y=o,i.z=c,this}makePerspective(t,e,i,s,r,a,o=En,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),p,x;if(c)p=r/(a-r),x=a*r/(a-r);else if(o===En)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===wa)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=En,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),p,x;if(c)p=1/(a-r),x=a/(a-r);else if(o===En)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===wa)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};zc.prototype.isMatrix4=!0;var ve=zc,Hs=new V,On=new ve,Og=new V(0,0,0),Bg=new V(1,1,1),Oi=new V,Po=new V,gn=new V,rf=new ve,af=new Rn,Gi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-le(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(le(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return rf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return af.setFromEuler(this),this.setFromQuaternion(af,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gi.DEFAULT_ORDER="XYZ";var dr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},kg=0,of=new V,Ws=new Rn,xi=new ve,Io=new V,ma=new V,zg=new V,Gg=new Rn,cf=new V(1,0,0),lf=new V(0,1,0),hf=new V(0,0,1),uf={type:"added"},Vg={type:"removed"},$s={type:"childadded",child:null},tu={type:"childremoved",child:null},eu=!0,nu=!0,Cn=class n extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new V,e=new Gi,i=new Rn,s=new V(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new Zt}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=eu,this.matrixWorldAutoUpdate=nu,this.matrixWorldNeedsUpdate=!1,this.layers=new dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ws.setFromAxisAngle(t,e),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(t,e){return Ws.setFromAxisAngle(t,e),this.quaternion.premultiply(Ws),this}rotateX(t){return this.rotateOnAxis(cf,t)}rotateY(t){return this.rotateOnAxis(lf,t)}rotateZ(t){return this.rotateOnAxis(hf,t)}translateOnAxis(t,e){return of.copy(t).applyQuaternion(this.quaternion),this.position.add(of.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cf,t)}translateY(t){return this.translateOnAxis(lf,t)}translateZ(t){return this.translateOnAxis(hf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Io.copy(t):Io.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(ma,Io,this.up):xi.lookAt(Io,ma,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),Ws.setFromRotationMatrix(xi),this.quaternion.premultiply(Ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uf),$s.child=t,this.dispatchEvent($s),$s.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vg),tu.child=t,this.dispatchEvent(tu),tu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uf),$s.child=t,this.dispatchEvent($s),$s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,t,zg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,Gg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),eu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),eu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nu=t}};Cn.DEFAULT_UP=new V(0,1,0);var ti=class extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hg={type:"move"},fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(l,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ti;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},_p={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bn={h:0,s:0,l:0},ps={h:0,s:0,l:0};function iu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ue=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ce.workingColorSpace){if(t=Lg(t,1),e=le(e,0,1),i=le(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=iu(a,r,t+1/3),this.g=iu(a,r,t),this.b=iu(a,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=cn){function i(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=cn){let i=_p[t.toLowerCase()];return i!==void 0?this.setHex(i,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bi(t.r),this.g=bi(t.g),this.b=bi(t.b),this}copyLinearToSRGB(t){return this.r=ar(t.r),this.g=ar(t.g),this.b=ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=cn){return ce.workingToColorSpace(Ze.copy(this),t),Math.round(le(Ze.r*255,0,255))*65536+Math.round(le(Ze.g*255,0,255))*256+Math.round(le(Ze.b*255,0,255))}getHexString(t=cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(Ze.copy(this),e);let i=Ze.r,s=Ze.g,r=Ze.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=cn){ce.workingToColorSpace(Ze.copy(this),t);let e=Ze.r,i=Ze.g,s=Ze.b;return t!==cn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Bn),this.setHSL(Bn.h+t,Bn.s+e,Bn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Bn),t.getHSL(ps),Bn.s===0&&(Bn.h=ps.h),ps.s===0&&(ps.h=Bn.h);let i=Jh(Bn.h,ps.h,e),s=Jh(Bn.s,ps.s,e),r=Jh(Bn.l,ps.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ze=new ue;ue.NAMES=_p;var Ra=class extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},kn=new V,yi=new V,su=new V,vi=new V,Xs=new V,qs=new V,df=new V,ru=new V,au=new V,ou=new V,cu=new we,lu=new we,hu=new we,pr=class n{constructor(t=new V,e=new V,i=new V){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),kn.subVectors(t,e),s.cross(kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){kn.subVectors(s,e),yi.subVectors(i,e),su.subVectors(t,e);let a=kn.dot(kn),o=kn.dot(yi),c=kn.dot(su),l=yi.dot(yi),h=yi.dot(su),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,p=(a*h-o*c)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,vi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,vi.x),c.addScaledVector(a,vi.y),c.addScaledVector(o,vi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return cu.setScalar(0),lu.setScalar(0),hu.setScalar(0),cu.fromBufferAttribute(t,e),lu.fromBufferAttribute(t,i),hu.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(cu,r.x),a.addScaledVector(lu,r.y),a.addScaledVector(hu,r.z),a}static isFrontFacing(t,e,i,s){return kn.subVectors(i,e),yi.subVectors(t,e),kn.cross(yi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),kn.cross(yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Xs.subVectors(s,i),qs.subVectors(r,i),ru.subVectors(t,i);let c=Xs.dot(ru),l=qs.dot(ru);if(c<=0&&l<=0)return e.copy(i);au.subVectors(t,s);let h=Xs.dot(au),u=qs.dot(au);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(i).addScaledVector(Xs,a);ou.subVectors(t,r);let f=Xs.dot(ou),p=qs.dot(ou);if(p>=0&&f<=p)return e.copy(r);let x=f*l-c*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(i).addScaledVector(qs,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return df.subVectors(r,s),o=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(df,o);let g=1/(m+x+d);return a=x*g,o=d*g,e.copy(i).addScaledVector(Xs,a).addScaledVector(qs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vi=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,zn):zn.fromBufferAttribute(r,a),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Do.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Do.copy(i.boundingBox)),Do.applyMatrix4(t.matrixWorld),this.union(Do)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ga),Lo.subVectors(this.max,ga),Ys.subVectors(t.a,ga),Js.subVectors(t.b,ga),Ks.subVectors(t.c,ga),!uu(Wg,Ys,Js,Ks,Lo)))return!1;Bi.subVectors(Js,Ys),ki.subVectors(Ks,Js),ms.subVectors(Ys,Ks);let e=[0,-Bi.z,Bi.y,0,-ki.z,ki.y,0,-ms.z,ms.y,Bi.z,0,-Bi.x,ki.z,0,-ki.x,ms.z,0,-ms.x,-Bi.y,Bi.x,0,-ki.y,ki.x,0,-ms.y,ms.x,0];return uu(e,Ys,Js,Ks,Lo)?(No.crossVectors(Bi,ki),e=[No.x,No.y,No.z],uu(e,Ys,Js,Ks,Lo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Mi=[new V,new V,new V,new V,new V,new V,new V,new V],zn=new V,Do=new Vi,Ys=new V,Js=new V,Ks=new V,Bi=new V,ki=new V,ms=new V,ga=new V,Lo=new V,No=new V,gs=new V,Wg=[1,0,0,0,1,0,0,0,1];function uu(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){gs.fromArray(n,r);let o=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),c=t.dot(gs),l=e.dot(gs),h=i.dot(gs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Fe=new V,Uo=new Kt,$g=0,dn=class extends ni{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$g++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Qu,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=t!==void 0?wl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Uo.fromBufferAttribute(this,e),Uo.applyMatrix3(t),this.setXY(e,Uo.x,Uo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):mp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):gp(t,this.array)}};var Ca=class extends dn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Pa=class extends dn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var We=class extends dn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Xg=new Vi,_a=new V,du=new V,ys=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Xg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_a.subVectors(t,this.center);let e=_a.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(_a,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(du.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_a.copy(t.center).add(du)),this.expandByPoint(_a.copy(t.center).sub(du))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},qg=0,Tn=new ve,fu=new Cn,Zs=new V,_n=new Vi,xa=new Vi,Kn=new V,Fo=new V,Oo=new V,fn=class n extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pg(t)?Pa:Ca)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Tn.makeRotationFromQuaternion(t),this.applyMatrix4(Tn),this}rotateX(t){return Tn.makeRotationX(t),this.applyMatrix4(Tn),this}rotateY(t){return Tn.makeRotationY(t),this.applyMatrix4(Tn),this}rotateZ(t){return Tn.makeRotationZ(t),this.applyMatrix4(Tn),this}translate(t,e,i){return Tn.makeTranslation(t,e,i),this.applyMatrix4(Tn),this}scale(t,e,i){return Tn.makeScale(t,e,i),this.applyMatrix4(Tn),this}lookAt(t){return fu.lookAt(t),fu.updateMatrix(),this.applyMatrix4(fu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new We(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(Fo.addVectors(this.boundingBox.min,_n.min),Oo.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(Fo),this.boundingBox.expandByPoint(Oo)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ys);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let i=this.boundingSphere.center;if(_n.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];xa.setFromBufferAttribute(o),this.morphTargetsRelative?(Fo.addVectors(_n.min,xa.min),Oo.addVectors(_n.max,xa.max),_n.expandByPoint(Fo),_n.expandByPoint(Oo)):(_n.expandByPoint(xa.min),_n.expandByPoint(xa.max))}_n.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Kn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Kn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Kn.fromBufferAttribute(o,l),c&&(Zs.fromBufferAttribute(t,l),Kn.add(Zs)),s=Math.max(s,i.distanceToSquared(Kn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new dn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new V,c[I]=new V;let h=new V,u=new V,d=new V,f=new Kt,p=new Kt,x=new Kt,m=new V,g=new V;function S(I,R,N){l[I]=l[R]=l[N]=1,h.fromBufferAttribute(i,I),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,N),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,N),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let O=1/(p.x*x.y-x.x*p.y);isFinite(O)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(O),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(O),o[I].add(m),o[R].add(m),o[N].add(m),c[I].add(g),c[R].add(g),c[N].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let I=0,R=T.length;I<R;++I){let N=T[I],O=N.start,L=N.count;for(let B=O,W=Math.min(t.count,O+L);B<W;B+=3)S(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let w=new V,E=new V,A=new V,_=new V;function v(I){A.fromBufferAttribute(s,I),_.copy(A);let R=o[I];w.copy(R),w.sub(A.multiplyScalar(A.dot(R))).normalize(),w.lengthSq()===0&&(Math.abs(_.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(_,w).normalize()),E.crossVectors(_,R);let O=E.dot(c[I])<0?-1:1;a.setXYZW(I,w.x,w.y,w.z,O)}for(let I=0,R=i.count;I<R;++I)l[I]&&v(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new dn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new V,r=new V,a=new V,o=new V,c=new V,l=new V,h=new V,u=new V;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Kn.fromBufferAttribute(t,e),Kn.normalize(),t.setXYZ(e,Kn.x,Kn.y,Kn.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,p=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*h;for(let g=0;g<h;g++)d[p++]=l[f++]}return new dn(d,h,u)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,i);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Qu,this.updateRanges=[],this.version=0,this.uuid=Es()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ff(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ff(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function ff(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Es()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var on=new V,Ia=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?wl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ta("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new dn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ta("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):mp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):gp(t,this.data.array)}},pu=new V,Yg=new V,Jg=new Zt,xn=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=pu.subVectors(i,e).cross(Yg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(pu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Jg.getNormalMatrix(t),s=this.coplanarPoint(pu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Kg=0,Ai=class extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=Es(),this.name="",this.type="Material",this.blending=br,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pu,this.blendDst=Iu,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oc,this.stencilZFail=oc,this.stencilZPass=oc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ue().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new xn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Kt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},mr=class extends Ai{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},js,ya=new V,Qs=new V,tr=new V,er=new Kt,va=new Kt,xp=new ve,Bo=new V,Ma=new V,ko=new V,pf=new Kt,mu=new Kt,mf=new Kt,Da=class extends Cn{constructor(t=new mr){if(super(),this.isSprite=!0,this.type="Sprite",js===void 0){js=new fn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Sc(e,5);js.setIndex([0,1,2,0,2,3]),js.setAttribute("position",new Ia(i,3,0,!1)),js.setAttribute("uv",new Ia(i,2,3,!1))}this.geometry=js,this.material=t,this.center=new Kt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ht('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qs.setFromMatrixScale(this.matrixWorld),xp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),tr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qs.multiplyScalar(-tr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;zo(Bo.set(-.5,-.5,0),tr,a,Qs,s,r),zo(Ma.set(.5,-.5,0),tr,a,Qs,s,r),zo(ko.set(.5,.5,0),tr,a,Qs,s,r),pf.set(0,0),mu.set(1,0),mf.set(1,1);let o=t.ray.intersectTriangle(Bo,Ma,ko,!1,ya);if(o===null&&(zo(Ma.set(-.5,.5,0),tr,a,Qs,s,r),mu.set(0,1),o=t.ray.intersectTriangle(Bo,ko,Ma,!1,ya),o===null))return;let c=t.ray.origin.distanceTo(ya);c<t.near||c>t.far||e.push({distance:c,point:ya.clone(),uv:pr.getInterpolation(ya,Bo,Ma,ko,pf,mu,mf,new Kt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function zo(n,t,e,i,s,r){er.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(va.x=r*er.x-s*er.y,va.y=s*er.x+r*er.y):va.copy(er),n.copy(t),n.x+=va.x,n.y+=va.y,n.applyMatrix4(xp)}var Si=new V,gu=new V,Go=new V,Vo=new V,gr=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Si.copy(this.origin).addScaledVector(this.direction,e),Si.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){gu.copy(t).add(e).multiplyScalar(.5),Go.copy(e).sub(t).normalize(),Vo.copy(this.origin).sub(gu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Go),o=Vo.dot(this.direction),c=-Vo.dot(Go),l=Vo.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*c-o,d=a*o-c,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=p?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(gu).addScaledVector(Go,d),f}intersectSphere(t,e){if(t.radius<0)return null;Si.subVectors(t.center,this.origin);let i=Si.dot(this.direction),s=Si.dot(Si)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Si)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=i.x-a.x,S=i.y-a.y,T=i.z-a.z,w=Math.abs(c),E=Math.abs(l),A=Math.abs(h),_,v,I,R,N,O,L,B,W,Z,z,tt;if(w>=E&&w>=A?(I=c,O=u,W=p,tt=g,c>=0?(_=l,v=h,R=d,N=f,L=x,B=m,Z=S,z=T):(_=h,v=l,R=f,N=d,L=m,B=x,Z=T,z=S)):E>=A?(I=l,O=d,W=x,tt=S,l>=0?(_=h,v=c,R=f,N=u,L=m,B=p,Z=T,z=g):(_=c,v=h,R=u,N=f,L=p,B=m,Z=g,z=T)):(I=h,O=f,W=m,tt=T,h>=0?(_=c,v=l,R=u,N=d,L=p,B=x,Z=g,z=S):(_=l,v=c,R=d,N=u,L=x,B=p,Z=S,z=g)),I===0)return null;let X=_/I,q=v/I,lt=1/I,St=R-X*O,te=N-q*O,Y=L-X*W,gt=B-q*W,At=Z-X*tt,Ft=z-q*tt,_t=At*gt-Ft*Y,H=St*Ft-te*At,fe=Y*te-gt*St;if(s){if(_t<0||H<0||fe<0)return null}else if((_t<0||H<0||fe<0)&&(_t>0||H>0||fe>0))return null;let Gt=_t+H+fe;if(Gt===0)return null;let Et=lt*(_t*O+H*W+fe*tt);return(Gt>0?Et<0:Et>0)?null:this.at(Et/Gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_r=class extends Ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=Du,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},gf=new ve,_s=new gr,Ho=new ys,_f=new V,Wo=new V,$o=new V,Xo=new V,xf=new V,yf=new V,vf=new V,qo=new Kt,Yo=new Kt,Jo=new Kt,_u=new we,Ko=new we,Mf=new V,Zo=new V,ke=class extends Cn{constructor(t=new fn,e=new _r){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){Ko.setScalar(0);for(let l=0,h=a.length;l<h;l++){let u=c[l];u!==0&&(_u.fromBufferAttribute(a[l],e),o?Ko.addScaledVector(_u,u):Ko.addScaledVector(_u.sub(i),u))}i.add(Ko)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ho.copy(i.boundingSphere),Ho.applyMatrix4(r),_s.copy(t.ray).recast(t.near),!(Ho.containsPoint(_s.origin)===!1&&(_s.intersectSphere(Ho,_f)===null||_s.origin.distanceToSquared(_f)>(t.far-t.near)**2))&&(gf.copy(r).invert(),_s.copy(t.ray).applyMatrix4(gf),!(i.boundingBox!==null&&_s.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,_s)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],S=Math.max(m.start,f.start),T=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let w=S,E=T;w<E;w+=3){let A=o.getX(w),_=o.getX(w+1),v=o.getX(w+2);s=jo(this,g,t,i,l,h,u,A,_,v),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let S=o.getX(m),T=o.getX(m+1),w=o.getX(m+2);s=jo(this,a,t,i,l,h,u,S,T,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],S=Math.max(m.start,f.start),T=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let w=S,E=T;w<E;w+=3){let A=w,_=w+1,v=w+2;s=jo(this,g,t,i,l,h,u,A,_,v),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let S=m,T=m+1,w=m+2;s=jo(this,a,t,i,l,h,u,S,T,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Zg(n,t,e,i,s,r,a,o){let c;if(t.side===hn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===Xi,o),c===null)return null;Zo.copy(o),Zo.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Zo);return l<e.near||l>e.far?null:{distance:l,point:Zo.clone(),object:n}}function jo(n,t,e,i,s,r,a,o,c,l){n.getVertexAttribute("position",o,Wo),n.getVertexAttribute("position",c,$o),n.getVertexAttribute("position",l,Xo);let h=Zg(n,t,e,i,Wo,$o,Xo,Mf);if(h){let u=new V;pr.getBarycoord(Mf,Wo,$o,Xo,u),s&&(n.getVertexAttribute("uv",o,qo),n.getVertexAttribute("uv",c,Yo),n.getVertexAttribute("uv",l,Jo),h.uv=new Kt().addScaledVector(qo,u.x).addScaledVector(Yo,u.y).addScaledVector(Jo,u.z)),r&&(n.getVertexAttribute("uv1",o,qo),n.getVertexAttribute("uv1",c,Yo),n.getVertexAttribute("uv1",l,Jo),h.uv1=new Kt().addScaledVector(qo,u.x).addScaledVector(Yo,u.y).addScaledVector(Jo,u.z)),a&&(n.getVertexAttribute("normal",o,xf),n.getVertexAttribute("normal",c,yf),n.getVertexAttribute("normal",l,vf),h.normal=new V().addScaledVector(xf,u.x).addScaledVector(yf,u.y).addScaledVector(vf,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new V,materialIndex:0};pr.getNormal(Wo,$o,Xo,d.normal),h.face=d,h.barycoord=u}return h}var vs=class extends Qe{constructor(t=null,e=1,i=1,s,r,a,o,c,l=Ie,h=Ie,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xs=new ys,jg=new Kt(.5,.5),Qo=new V,Ms=class{constructor(t=new xn,e=new xn,i=new xn,s=new xn,r=new xn,a=new xn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=En,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],S=r[12],T=r[13],w=r[14],E=r[15];if(s[0].setComponents(l-a,f-h,g-p,E-S).normalize(),s[1].setComponents(l+a,f+h,g+p,E+S).normalize(),s[2].setComponents(l+o,f+u,g+x,E+T).normalize(),s[3].setComponents(l-o,f-u,g-x,E-T).normalize(),i)s[4].setComponents(c,d,m,w).normalize(),s[5].setComponents(l-c,f-d,g-m,E-w).normalize();else if(s[4].setComponents(l-c,f-d,g-m,E-w).normalize(),e===En)s[5].setComponents(l+c,f+d,g+m,E+w).normalize();else if(e===wa)s[5].setComponents(c,d,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(t){xs.center.set(0,0,0);let e=jg.distanceTo(t.center);return xs.radius=.7071067811865476+e,xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Qo.x=s.normal.x>0?t.max.x:t.min.x,Qo.y=s.normal.y>0?t.max.y:t.min.y,Qo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Qo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Sf=new ve,bc=class n{constructor(){this.coordinateSystem=En,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Sf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ms),i[s].setFromProjectionMatrix(Sf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ms),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Ac=class extends Ai{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},bf=new ve,Su=new gr,tc=new ys,ec=new V,La=class extends Cn{constructor(t=new fn,e=new Ac){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),tc.copy(i.boundingSphere),tc.applyMatrix4(s),tc.radius+=r,t.ray.intersectsSphere(tc)===!1)return;bf.copy(s).invert(),Su.copy(t.ray).applyMatrix4(bf);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let p=d,x=f;p<x;p++){let m=l.getX(p);ec.fromBufferAttribute(u,m),Af(ec,m,c,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,x=f;p<x;p++)ec.fromBufferAttribute(u,p),Af(ec,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Af(n,t,e,i,s,r,a){let o=Su.distanceSqToPoint(n);if(o<e){let c=new V;Su.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Na=class extends Qe{constructor(t=[],e=Ei,i,s,r,a,o,c,l,h){super(t,e,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ua=class extends Qe{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var wi=class extends Qe{constructor(t,e,i=Gn,s,r,a,o=Ie,c=Ie,l,h=ei,u=1){if(h!==ei&&h!==ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ur(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Fa=class extends wi{constructor(t,e=Gn,i=Ei,s,r,a=Ie,o=Ie,c,l=ei){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Oa=class extends Qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},xr=class n extends fn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(u,2));function p(x,m,g,S,T,w,E,A,_,v,I){let R=w/_,N=E/v,O=w/2,L=E/2,B=A/2,W=_+1,Z=v+1,z=0,tt=0,X=new V;for(let q=0;q<Z;q++){let lt=q*N-L;for(let St=0;St<W;St++){let te=St*R-O;X[x]=te*S,X[m]=lt*T,X[g]=B,l.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[g]=A>0?1:-1,h.push(X.x,X.y,X.z),u.push(St/_),u.push(1-q/v),z+=1}}for(let q=0;q<v;q++)for(let lt=0;lt<_;lt++){let St=d+lt+W*q,te=d+lt+W*(q+1),Y=d+(lt+1)+W*(q+1),gt=d+(lt+1)+W*q;c.push(St,te,gt),c.push(te,Y,gt),tt+=6}o.addGroup(f,tt,I),f+=tt,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ti=class n extends fn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let S=g*d-a;for(let T=0;T<l;T++){let w=T*u-r;p.push(w,-S,0),x.push(0,0,1),m.push(T/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let S=0;S<o;S++){let T=S+l*g,w=S+l*(g+1),E=S+1+l*(g+1),A=S+1+l*g;f.push(T,w,A),f.push(w,E,A)}this.setIndex(f),this.setAttribute("position",new We(p,3)),this.setAttribute("normal",new We(x,3)),this.setAttribute("uv",new We(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ss=class n extends fn{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=t,d=(e-t)/s,f=new V,p=new Kt;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let g=r+m/i*a;f.x=u*Math.cos(g),f.y=u*Math.sin(g),c.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<s;x++){let m=x*(i+1);for(let g=0;g<i;g++){let S=g+m,T=S,w=S+i+1,E=S+i+2,A=S+1;o.push(T,w,A),o.push(w,E,A)}}this.setIndex(o),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(l,3)),this.setAttribute("uv",new We(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var yr=class n extends fn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new V,d=new V,f=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let S=[],T=g/i,w=a+T*o,E=t*Math.cos(w),A=Math.sqrt(t*t-E*E),_=0;g===0&&a===0?_=.5/e:g===i&&c===Math.PI&&(_=-.5/e);for(let v=0;v<=e;v++){let I=v/e,R=s+I*r;u.x=-A*Math.cos(R),u.y=E,u.z=A*Math.sin(R),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(I+_,1-T),S.push(l++)}h.push(S)}for(let g=0;g<i;g++)for(let S=0;S<e;S++){let T=h[g][S+1],w=h[g][S],E=h[g+1][S],A=h[g+1][S+1];(g!==0||a>0)&&f.push(T,w,A),(g!==i-1||c<Math.PI)&&f.push(w,E,A)}this.setIndex(f),this.setAttribute("position",new We(p,3)),this.setAttribute("normal",new We(x,3)),this.setAttribute("uv",new We(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Rs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(wf(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(wf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function en(n){let t={};for(let e=0;e<n.length;e++){let i=Rs(n[e]);for(let s in i)t[s]=i[s]}return t}function wf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Qg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function e0(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var yp={clone:Rs,merge:en},t2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,e2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends Ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=t2,this.fragmentShader=e2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rs(t.uniforms),this.uniformsGroups=Qg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new ue().setHex(s.value);break;case"v2":this.uniforms[i].value=new Kt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new V().fromArray(s.value);break;case"v4":this.uniforms[i].value=new we().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Zt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ve().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},wc=class extends tn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Tc=class extends Ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ec=class extends Ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function nr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function nc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Hi=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Rc=class extends Hi{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yu,endingEnd:yu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case vu:r=t,o=2*e-i;break;case Mu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case vu:a=t,c=2*i-e;break;case Mu:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(s-e),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,S=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,T=(-1-f)*m+(1.5+f)*x+.5*p,w=f*m-f*x;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+S*a[l+E]+T*a[c+E]+w*a[u+E];return r}},Cc=class extends Hi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Pc=class extends Hi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ic=class extends Hi{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(s-e),x=1-p;for(let m=0;m!==o;++m)r[m]=a[l+m]*x+a[c+m]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let x=a[l+p],m=a[c+p],g=f*d+p*2,S=u[g],T=u[g+1],w=t*d+p*2,E=h[w],A=h[w+1],_=i2(i,e,S,E,s);r[p]=vp(_,x,T,A,m)}return r}};function vp(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function n2(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function i2(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=vp(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let c=n2(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var vn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=nr(e,this.TimeBufferType),this.values=nr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:nr(t.times,Array),values:nr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),nc(t.settings)&&(i.settings={inTangents:nr(t.settings.inTangents,Array),outTangents:nr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Rc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ic(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Sa:e=this.InterpolantFactoryMethodDiscrete;break;case _c:e=this.InterpolantFactoryMethodLinear;break;case ac:e=this.InterpolantFactoryMethodSmooth;break;case xu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return qt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sa;case this.InterpolantFactoryMethodLinear:return _c;case this.InterpolantFactoryMethodSmooth:return ac;case this.InterpolantFactoryMethodBezier:return xu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;nc(this.settings)&&(Tf(this.settings.inTangents,t),Tf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;nc(this.settings)&&(Ef(this.settings.inTangents,t),Ef(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ht("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Ht("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Ht("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Dg(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Ht("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ac,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let x=e[u+p];if(x!==e[d+p]||x!==e[f+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,nc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Tf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Ef(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=_c;var Wi=class extends vn{constructor(t,e,i){super(t,e,i)}};Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Sa;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Dc=class extends vn{constructor(t,e,i,s){super(t,e,i,s)}};Dc.prototype.ValueTypeName="color";var Lc=class extends vn{constructor(t,e,i,s){super(t,e,i,s)}};Lc.prototype.ValueTypeName="number";var Nc=class extends Hi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Rn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ba=class extends vn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Nc(this.times,this.values,this.getValueSize(),t)}};Ba.prototype.ValueTypeName="quaternion";Ba.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends vn{constructor(t,e,i){super(t,e,i)}};$i.prototype.ValueTypeName="string";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Sa;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Uc=class extends vn{constructor(t,e,i,s){super(t,e,i,s)}};Uc.prototype.ValueTypeName="vector";var cc={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(Rf(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!Rf(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Rf(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Fc=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Mp=new Fc,vr=class{constructor(t){this.manager=t!==void 0?t:Mp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};vr.DEFAULT_MATERIAL_NAME="__DEFAULT";var ir=new WeakMap,Oc=class extends vr{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=cc.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=ir.get(a);u===void 0&&(u=[],ir.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=lr("img");function c(){h(),e&&e(this);let u=ir.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}ir.delete(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),cc.remove(`image:${t}`);let d=ir.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}ir.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),cc.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var ka=class extends vr{constructor(t){super(t)}load(t,e,i,s){let r=new Qe,a=new Oc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}};var ic=new V,sc=new Rn,Zn=new V,za=class extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=En,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ic,sc,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ic,sc,Zn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(ic,sc,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ic,sc,Zn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},zi=new V,Cf=new Kt,Pf=new Kt,je=class extends za{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=xc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Yh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xc*2*Math.atan(Math.tan(Yh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zi.x,zi.y).multiplyScalar(-t/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zi.x,zi.y).multiplyScalar(-t/zi.z)}getViewSize(t,e){return this.getViewBounds(t,Cf,Pf),e.subVectors(Pf,Cf)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Yh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Bc=class extends za{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var sr=-90,rr=1,Mr=class extends Cn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new je(sr,rr,t,e);s.layers=this.layers,this.add(s);let r=new je(sr,rr,t,e);r.layers=this.layers,this.add(r);let a=new je(sr,rr,t,e);a.layers=this.layers,this.add(a);let o=new je(sr,rr,t,e);o.layers=this.layers,this.add(o);let c=new je(sr,rr,t,e);c.layers=this.layers,this.add(c);let l=new je(sr,rr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===En)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===wa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},kc=class extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var n0="\\[\\]\\.:\\/",s2=new RegExp("["+n0+"]","g"),i0="[^"+n0+"]",r2="[^"+n0.replace("\\.","")+"]",a2=/((?:WC+[\/:])*)/.source.replace("WC",i0),o2=/(WCOD+)?/.source.replace("WCOD",r2),c2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",i0),l2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",i0),h2=new RegExp("^"+a2+o2+c2+l2+"$"),u2=["material","materials","bones","map"],rc=["__proto__","constructor","prototype"],bu=class{constructor(t,e,i){let s=i||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ae=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(s2,"")}static parseTrackName(t){let e=h2.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);u2.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(rc.includes(i)||rc.includes(e.objectIndex)||rc.includes(s)||rc.includes(r)){Ht("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Ht("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ht("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=bu;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var g4=new Float32Array(1);var If=new ve,Ga=class{constructor(t,e,i=0,s=1/0){this.ray=new gr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ht("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return If.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(If),this}intersectObject(t,e=!0,i=[]){return Au(t,this,i,e),i.sort(Df),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Au(t[s],this,i,e);return i.sort(Df),i}};function Df(n,t){return n.distance-t.distance}function Au(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Au(r[a],t,e,!0)}}var l0=class l0{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};l0.prototype.isMatrix2=!0;var wu=l0;function s0(n,t,e,i){let s=d2(i);switch(e){case Xu:return n*t;case Yu:return n*t/s.components*s.byteLength;case $c:return n*t/s.components*s.byteLength;case Yi:return n*t*2/s.components*s.byteLength;case Xc:return n*t*2/s.components*s.byteLength;case qu:return n*t*3/s.components*s.byteLength;case Hn:return n*t*4/s.components*s.byteLength;case qc:return n*t*4/s.components*s.byteLength;case $a:case Xa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case qa:case Ya:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Jc:case Zc:return Math.max(n,16)*Math.max(t,8)/4;case Yc:case Kc:return Math.max(n,8)*Math.max(t,8)/2;case jc:case Qc:case el:case nl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case tl:case Ja:case il:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case sl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case rl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case al:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ol:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case cl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ll:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case hl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ul:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case dl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case fl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case pl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ml:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case gl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case _l:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case xl:case yl:case vl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ml:case Sl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ka:case bl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function d2(n){switch(n){case Mn:case Vu:return{byteLength:1,components:1};case Ar:case Hu:case Vn:return{byteLength:2,components:1};case Hc:case Wc:return{byteLength:2,components:4};case Gn:case Vc:case Pn:return{byteLength:4,components:1};case Wu:case $u:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Hp(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function p2(n){let t=new WeakMap;function e(c,l){let h=c.array,u=c.usage,d=h.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,h,u),c.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function i(c,l,h){let u=l.array,d=l.updateRanges;if(n.bindBuffer(h,c),d.length===0)n.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let x=d[f],m=d[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){let m=d[p];n.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(n.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=t.get(c);(!u||u.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var m2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,g2=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,_2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,x2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,y2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,v2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,M2=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,S2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,b2=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,A2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,w2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,T2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,E2=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,R2=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,C2=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,P2=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,I2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,D2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,N2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,U2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,F2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,O2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,B2=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,k2=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,z2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,G2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,V2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,W2="gl_FragColor = linearToOutputTexel( gl_FragColor );",$2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,X2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,q2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Y2=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,J2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,K2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Z2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,j2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Q2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,t_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,n_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,s_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,a_=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,o_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,c_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,h_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,u_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,d_=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,f_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,p_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,m_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,__=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,x_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,M_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,A_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,w_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R_=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,C_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,I_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,L_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,N_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,O_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,B_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,k_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,W_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Y_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Z_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,j_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Q_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,tx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ex=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,nx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ix=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,sx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ax=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ox=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,cx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,lx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,fx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,px=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_x=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Mx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Sx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,bx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ex=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Rx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Cx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Px=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ix=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Lx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Ux=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Fx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ox=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,kx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Hx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Wx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$x=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Xx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,qx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ie={alphahash_fragment:m2,alphahash_pars_fragment:g2,alphamap_fragment:_2,alphamap_pars_fragment:x2,alphatest_fragment:y2,alphatest_pars_fragment:v2,aomap_fragment:M2,aomap_pars_fragment:S2,batching_pars_vertex:b2,batching_vertex:A2,begin_vertex:w2,beginnormal_vertex:T2,bsdfs:E2,iridescence_fragment:R2,bumpmap_pars_fragment:C2,clipping_planes_fragment:P2,clipping_planes_pars_fragment:I2,clipping_planes_pars_vertex:D2,clipping_planes_vertex:L2,color_fragment:N2,color_pars_fragment:U2,color_pars_vertex:F2,color_vertex:O2,common:B2,defaultnormal_vertex:k2,displacementmap_pars_vertex:z2,displacementmap_vertex:G2,emissivemap_fragment:V2,emissivemap_pars_fragment:H2,colorspace_fragment:W2,colorspace_pars_fragment:$2,envmap_fragment:X2,envmap_common_pars_fragment:q2,envmap_pars_fragment:Y2,envmap_pars_vertex:J2,envmap_physical_pars_fragment:a_,envmap_vertex:K2,fog_vertex:Z2,fog_pars_vertex:j2,fog_fragment:Q2,fog_pars_fragment:t_,gradientmap_pars_fragment:e_,lightmap_pars_fragment:n_,lights_lambert_fragment:i_,lights_lambert_pars_fragment:s_,lights_pars_begin:r_,lights_toon_fragment:o_,lights_toon_pars_fragment:c_,lights_phong_fragment:l_,lights_phong_pars_fragment:h_,lights_physical_fragment:u_,lights_physical_pars_fragment:d_,lights_fragment_begin:f_,lights_fragment_maps:p_,lights_fragment_end:m_,lightprobes_pars_fragment:g_,logdepthbuf_fragment:__,logdepthbuf_pars_fragment:x_,logdepthbuf_pars_vertex:y_,logdepthbuf_vertex:v_,map_fragment:M_,map_pars_fragment:S_,map_particle_fragment:b_,map_particle_pars_fragment:A_,metalnessmap_fragment:w_,metalnessmap_pars_fragment:T_,morphinstance_vertex:E_,morphcolor_vertex:R_,morphnormal_vertex:C_,morphtarget_pars_vertex:P_,morphtarget_vertex:I_,normal_fragment_begin:D_,normal_fragment_maps:L_,normal_pars_fragment:N_,normal_pars_vertex:U_,normal_vertex:F_,normalmap_pars_fragment:O_,clearcoat_normal_fragment_begin:B_,clearcoat_normal_fragment_maps:k_,clearcoat_pars_fragment:z_,iridescence_pars_fragment:G_,opaque_fragment:V_,packing:H_,premultiplied_alpha_fragment:W_,project_vertex:$_,dithering_fragment:X_,dithering_pars_fragment:q_,roughnessmap_fragment:Y_,roughnessmap_pars_fragment:J_,shadowmap_pars_fragment:K_,shadowmap_pars_vertex:Z_,shadowmap_vertex:j_,shadowmask_pars_fragment:Q_,skinbase_vertex:tx,skinning_pars_vertex:ex,skinning_vertex:nx,skinnormal_vertex:ix,specularmap_fragment:sx,specularmap_pars_fragment:rx,tonemapping_fragment:ax,tonemapping_pars_fragment:ox,transmission_fragment:cx,transmission_pars_fragment:lx,uv_pars_fragment:hx,uv_pars_vertex:ux,uv_vertex:dx,worldpos_vertex:fx,background_vert:px,background_frag:mx,backgroundCube_vert:gx,backgroundCube_frag:_x,cube_vert:xx,cube_frag:yx,depth_vert:vx,depth_frag:Mx,distance_vert:Sx,distance_frag:bx,equirect_vert:Ax,equirect_frag:wx,linedashed_vert:Tx,linedashed_frag:Ex,meshbasic_vert:Rx,meshbasic_frag:Cx,meshlambert_vert:Px,meshlambert_frag:Ix,meshmatcap_vert:Dx,meshmatcap_frag:Lx,meshnormal_vert:Nx,meshnormal_frag:Ux,meshphong_vert:Fx,meshphong_frag:Ox,meshphysical_vert:Bx,meshphysical_frag:kx,meshtoon_vert:zx,meshtoon_frag:Gx,points_vert:Vx,points_frag:Hx,shadow_vert:Wx,shadow_frag:$x,sprite_vert:Xx,sprite_frag:qx},Qa=class extends yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Na(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new xr(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:Rs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hn,blending:bs});r.uniforms.tEquirect.value=e;let a=new ke(s,r),o=e.minFilter;return e.minFilter===ws&&(e.minFilter=ln),new Mr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Rl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Mr(1,10,null),this._boxMesh=new ke(new xr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Ei||t.mapping===qi?(this._cubemapMaterial===null&&(this._cubemapMaterial=bp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Cl(n,t,e){return new Qa(n,{minFilter:ws,generateMipmaps:t,type:Vn,colorSpace:ba,depthBuffer:e})}function Tr(n,t,e){return new tn({name:n,uniforms:t,vertexShader:ie.cube_vert,fragmentShader:e,side:hn,blending:bs,depthTest:!1,depthWrite:!1})}function Sp(n){return Tr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function bp(n){return Tr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Yx=256,Ap=256,Jx=512,d0=class{constructor(t){this._cubeMapGenerator=new Rl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Al(6/r),16),Yx),o=Math.min(2*a,Ap),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Cl(a,!1,!1),i.texture.minFilter=ln);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Kx());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ei||t.mapping===qi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Al(s),Ap),Jx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Cl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Kx(){return Tr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Mt={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},oi={basic:{uniforms:en([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:en([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new ue(0)},envMapIntensity:{value:1}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:en([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:en([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:en([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new ue(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:en([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:en([Mt.points,Mt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:en([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:en([Mt.common,Mt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:en([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:en([Mt.sprite,Mt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distance:{uniforms:en([Mt.common,Mt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distance_vert,fragmentShader:ie.distance_frag},shadow:{uniforms:en([Mt.lights,Mt.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};oi.physical={uniforms:en([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var Tl={r:0,b:0,g:0},Zx=new ve,Wp=new Zt;Wp.set(-1,0,0,0,1,0,0,0,1);function jx(n,t,e,i,s,r){let a=new ue(0),o=s===!0?0:1,c,l,h=null,u=0,d=null,f=new WeakMap,p=null;function x(E){let A=E.isScene===!0?E.background:null;if(A&&A.isTexture){let _=A.mapping;(_===Ei||_===qi||_===Ha||_===Wa)&&E.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=m(E):A=t.get(A)}return A}function m(E){let A=E.background,_=f.get(E);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(E,_));let v=E.backgroundBlurriness;if(_.texture!==A||_.version!==A.pmremVersion||_.blurriness!==v){let I=A.image;if(!(I&&(A.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new d0(n)),_.renderTarget=p.fromTexture(A,v,_.renderTarget),_.texture!==A&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),A.addEventListener("dispose",_.onTextureDispose),_.texture=A),_.version=A.pmremVersion,_.blurriness=v}return _.renderTarget.texture}function g(E){let A=!1,_=x(E);_===null?T(a,o):_&&_.isColor&&(T(_,1),A=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(E,A){let _=x(A);_&&_.isCubeTexture?(l===void 0&&(l=new ke(new xr(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:Rs(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(v,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Zx.makeRotationFromEuler(A.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Wp),l.material.toneMapped=ce.getTransfer(_.colorSpace)!==_e,(h!==_||u!==_.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new ke(new Ti(2,2),new tn({name:"BackgroundMaterial",uniforms:Rs(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=ce.getTransfer(_.colorSpace)!==_e,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function T(E,A){E.getRGB(Tl,e0(n)),e.buffers.color.setClear(Tl.r,Tl.g,Tl.b,A,r)}function w(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(E,A=1){a.set(E),o=A,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,T(a,o)},render:g,addToRenderList:S,dispose:w}}function Qx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(N,O,L,B,W){let Z=!1,z=u(N,B,L,O);r!==z&&(r=z,l(r.object)),Z=f(N,B,L,W),Z&&p(N,B,L,W),W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,w(N,O,L,B),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function c(){return n.createVertexArray()}function l(N){return n.bindVertexArray(N)}function h(N){return n.deleteVertexArray(N)}function u(N,O,L,B){let W=B.wireframe===!0,Z=i[O.id];Z===void 0&&(Z={},i[O.id]=Z);let z=N.isInstancedMesh===!0?N.id:0,tt=Z[z];tt===void 0&&(tt={},Z[z]=tt);let X=tt[L.id];X===void 0&&(X={},tt[L.id]=X);let q=X[W];return q===void 0&&(q=d(c()),X[W]=q),q}function d(N){let O=[],L=[],B=[];for(let W=0;W<e;W++)O[W]=0,L[W]=0,B[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:L,attributeDivisors:B,object:N,attributes:{},index:null}}function f(N,O,L,B){let W=r.attributes,Z=O.attributes,z=0,tt=L.getAttributes();for(let X in tt)if(tt[X].location>=0){let lt=W[X],St=Z[X];if(St===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(St=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(St=N.instanceColor)),lt===void 0||lt.attribute!==St||St&&lt.data!==St.data)return!0;z++}return r.attributesNum!==z||r.index!==B}function p(N,O,L,B){let W={},Z=O.attributes,z=0,tt=L.getAttributes();for(let X in tt)if(tt[X].location>=0){let lt=Z[X];lt===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(lt=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(lt=N.instanceColor));let St={};St.attribute=lt,lt&&lt.data&&(St.data=lt.data),W[X]=St,z++}r.attributes=W,r.attributesNum=z,r.index=B}function x(){let N=r.newAttributes;for(let O=0,L=N.length;O<L;O++)N[O]=0}function m(N){g(N,0)}function g(N,O){let L=r.newAttributes,B=r.enabledAttributes,W=r.attributeDivisors;L[N]=1,B[N]===0&&(n.enableVertexAttribArray(N),B[N]=1),W[N]!==O&&(n.vertexAttribDivisor(N,O),W[N]=O)}function S(){let N=r.newAttributes,O=r.enabledAttributes;for(let L=0,B=O.length;L<B;L++)O[L]!==N[L]&&(n.disableVertexAttribArray(L),O[L]=0)}function T(N,O,L,B,W,Z,z){z===!0?n.vertexAttribIPointer(N,O,L,W,Z):n.vertexAttribPointer(N,O,L,B,W,Z)}function w(N,O,L,B){x();let W=B.attributes,Z=L.getAttributes(),z=O.defaultAttributeValues;for(let tt in Z){let X=Z[tt];if(X.location>=0){let q=W[tt];if(q===void 0&&(tt==="instanceMatrix"&&N.instanceMatrix&&(q=N.instanceMatrix),tt==="instanceColor"&&N.instanceColor&&(q=N.instanceColor)),q!==void 0){let lt=q.normalized,St=q.itemSize,te=t.get(q);if(te===void 0)continue;let Y=te.buffer,gt=te.type,At=te.bytesPerElement,Ft=gt===n.INT||gt===n.UNSIGNED_INT||q.gpuType===Vc;if(q.isInterleavedBufferAttribute){let _t=q.data,H=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,fe=q.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let Gt=0;Gt<X.locationSize;Gt++)g(X.location+Gt,_t.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Gt=0;Gt<X.locationSize;Gt++)m(X.location+Gt);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let Gt=0;Gt<X.locationSize;Gt++)T(X.location+Gt,St/X.locationSize,gt,lt,H*At,(fe+St/X.locationSize*Gt)*At,Ft)}else{if(q.isInstancedBufferAttribute){for(let _t=0;_t<X.locationSize;_t++)g(X.location+_t,q.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let _t=0;_t<X.locationSize;_t++)m(X.location+_t);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let _t=0;_t<X.locationSize;_t++)T(X.location+_t,St/X.locationSize,gt,lt,St*At,St/X.locationSize*_t*At,Ft)}}else if(z!==void 0){let lt=z[tt];if(lt!==void 0)switch(lt.length){case 2:n.vertexAttrib2fv(X.location,lt);break;case 3:n.vertexAttrib3fv(X.location,lt);break;case 4:n.vertexAttrib4fv(X.location,lt);break;default:n.vertexAttrib1fv(X.location,lt)}}}}S()}function E(){I();for(let N in i){let O=i[N];for(let L in O){let B=O[L];for(let W in B){let Z=B[W];for(let z in Z)h(Z[z].object),delete Z[z];delete B[W]}}delete i[N]}}function A(N){if(i[N.id]===void 0)return;let O=i[N.id];for(let L in O){let B=O[L];for(let W in B){let Z=B[W];for(let z in Z)h(Z[z].object),delete Z[z];delete B[W]}}delete i[N.id]}function _(N){for(let O in i){let L=i[O];for(let B in L){let W=L[B];if(W[N.id]===void 0)continue;let Z=W[N.id];for(let z in Z)h(Z[z].object),delete Z[z];delete W[N.id]}}}function v(N){for(let O in i){let L=i[O],B=N.isInstancedMesh===!0?N.id:0,W=L[B];if(W!==void 0){for(let Z in W){let z=W[Z];for(let tt in z)h(z[tt].object),delete z[tt];delete W[Z]}delete L[B],Object.keys(L).length===0&&delete i[O]}}}function I(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfObject:v,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function t3(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function a(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function e3(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Hn&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let v=_===Vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Mn&&_!==Pn&&!v&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(qt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:w,maxSamples:E,samples:A}}function n3(n){let t=this,e=null,i=0,s=!1,r=!1,a=new xn,o=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):l();else{let S=r?0:i,T=S*4,w=g.clippingState||null;c.value=w,w=h(p,d,T,f);for(let E=0;E!==T;++E)w[E]=e[E];g.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,p!==!0||m===null){let g=f+x*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,w=f;T!==x;++T,w+=4)a.copy(u[T]).applyMatrix4(S,o),a.normal.toArray(m,w),m[w+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var wp=256,i3=3,s3=20,$p=256,Xp=16,r3=3,a3=new V,o3=new ue,Pl=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Rl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=a3}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(o3));let m=new Mr(i,s,h);return m.position.copy(o),m.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(wp,Al(t))}_fromTexture(t,e){t.mapping===Ei||t.mapping===qi?this._setSize(t.image.length===0?wp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Cl(t,!1,!1),i=Math.log2(t)-i3;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Cl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=c3(),this._integrationMaterial=l3());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Xp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-r3)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/($p*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=h3());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function c3(){return Tr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$p}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function l3(){return Tr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function h3(){return Tr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${s3}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function u3(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ha||f===Wa)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Qa(p.height);return x.fromEquirectangularTexture(n,d),t.set(d,x),d.addEventListener("dispose",l),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Ha||f===Wa,x=f===Ei||f===qi;if(p||x){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Pl(n)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let S=d.image;return p&&S&&S.height>0||x&&S&&c(S)?(i===null&&(i=new Pl(n)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===Ha?d.mapping=Ei:f===Wa&&(d.mapping=qi),d}function c(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function l(d){let f=d.target;f.removeEventListener("dispose",l);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function d3(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Qn("WebGLRenderer: "+i+" extension not supported."),s}}}function f3(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],n.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let S=x!==null?x.count:m.count-1,T=m.count>=65535?Pa:Ca,w=new T(Math.ceil(S/3)*6,1),E=w.array;if(x!==null){let _=x.array;g=x.version;for(let v=0,I=0;v<S;v+=3){let R=_[v+0],N=_[v+1],O=_[v+2];E[I++]=R,E[I++]=N,E[I++]=N,E[I++]=O,E[I++]=O,E[I++]=R}}else{g=m.version;for(let _=0,v=0;_<S;_+=3){let I=_+0,R=_+1,N=_+2;E[v++]=I,E[v++]=R,E[v++]=R,E[v++]=N,E[v++]=N,E[v++]=I}}w.version=g;let A=r.get(p);A&&t.remove(A),r.set(p,w)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function p3(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){n.drawElements(i,d,r,u*a),e.update(d,i,1)}function l(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*a,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function m3(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Ht("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function g3(n,t,e){let i=new WeakMap,s=new we;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let I=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],T=0;f===!0&&(T=1),p===!0&&(T=2),x===!0&&(T=3);let w=o.attributes.position.count*T,E=1;w>t.maxTextureSize&&(E=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let A=new Float32Array(w*E*4*u),_=new Ea(A,w,E,u);_.type=Pn,_.needsUpdate=!0;let v=T*4;for(let R=0;R<u;R++){let N=m[R],O=g[R],L=S[R],B=w*E*4*R;for(let W=0;W<N.count;W++){let Z=W*v;f===!0&&(s.fromBufferAttribute(N,W),A[B+Z+0]=s.x,A[B+Z+1]=s.y,A[B+Z+2]=s.z,A[B+Z+3]=0),p===!0&&(s.fromBufferAttribute(O,W),A[B+Z+4]=s.x,A[B+Z+5]=s.y,A[B+Z+6]=s.z,A[B+Z+7]=0),x===!0&&(s.fromBufferAttribute(L,W),A[B+Z+8]=s.x,A[B+Z+9]=s.y,A[B+Z+10]=s.z,A[B+Z+11]=L.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new Kt(w,E)},i.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let p=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function _3(n,t,e,i,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var x3={[Lu]:"LINEAR_TONE_MAPPING",[Nu]:"REINHARD_TONE_MAPPING",[Uu]:"CINEON_TONE_MAPPING",[Fu]:"ACES_FILMIC_TONE_MAPPING",[Bu]:"AGX_TONE_MAPPING",[ku]:"NEUTRAL_TONE_MAPPING",[Ou]:"CUSTOM_TONE_MAPPING"};function y3(n,t,e,i,s,r){let a=new yn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new fn;h.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new We([0,2,0,0,2,0],2));let u=new wc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new ke(h,u),f=new Bc(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,S=null,T=[],w=!1,E=performance.now();this.setSize=function(A,_){a.setSize(A,_),o!==null&&o.setSize(A,_),c!==null&&c.setSize(A,_);for(let v=0;v<T.length;v++){let I=T[v];I.setSize&&I.setSize(A,_)}},this.setEffects=function(A){T=A,w=T.length>0&&T[0].isRenderPass===!0;let _=a.width,v=a.height;T.length>0&&o===null&&(o=new yn(_,v,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),c=new yn(_,v,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&T.some(R=>R.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&l===null&&(l=new wi(_,v),r===!0&&(l.format=ri,l.type=Ts)),a.dispose(),a.depthTexture=I?l:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let R=0;R<T.length;R++){let N=T[R];N.setSize&&N.setSize(_,v),I&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(l)}},this.begin=function(A,_){if(m||A.toneMapping===si&&T.length===0)return!1;if(S=_,_!==null){let v=_.width,I=_.height;(a.width!==v||a.height!==I)&&this.setSize(v,I)}return w===!1&&A.setRenderTarget(a),g=A.toneMapping,A.toneMapping=si,!0},this.hasRenderPass=function(){return w},this.end=function(A){A.toneMapping=g,m=!0;let _=performance.now(),v=(_-E)/1e3;E=_;let I=a,R=o;for(let N=0;N<T.length;N++){let O=T[N];O.enabled!==!1&&(O.render(A,R,I,v),O.needsSwap!==!1&&(I=R,R=R===o?c:o))}if(p!==A.outputColorSpace||x!==A.toneMapping){p=A.outputColorSpace,x=A.toneMapping,u.defines={},ce.getTransfer(p)===_e&&(u.defines.SRGB_TRANSFER="");let N=x3[x];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,A.setRenderTarget(S),A.render(d,f),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var qp=new Qe,Yp=new wi(1,1),Jp=new Fa(1),Kp=new Ea,Zp=new Mc,jp=new Na,Tp=[],Ep=[],Rp=new Float32Array(16),Cp=new Float32Array(9),Pp=new Float32Array(4);function Er(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Tp[s];if(r===void 0&&(r=new Float32Array(s),Tp[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ge(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Dl(n,t){let e=Ep[t];e===void 0&&(e=new Int32Array(t),Ep[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function v3(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function M3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2fv(this.addr,t),Ge(e,t)}}function S3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;n.uniform3fv(this.addr,t),Ge(e,t)}}function b3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4fv(this.addr,t),Ge(e,t)}}function A3(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(ze(e,i))return;Pp.set(i),n.uniformMatrix2fv(this.addr,!1,Pp),Ge(e,i)}}function w3(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(ze(e,i))return;Cp.set(i),n.uniformMatrix3fv(this.addr,!1,Cp),Ge(e,i)}}function T3(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(ze(e,i))return;Rp.set(i),n.uniformMatrix4fv(this.addr,!1,Rp),Ge(e,i)}}function E3(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function R3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2iv(this.addr,t),Ge(e,t)}}function C3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;n.uniform3iv(this.addr,t),Ge(e,t)}}function P3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4iv(this.addr,t),Ge(e,t)}}function I3(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function D3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2uiv(this.addr,t),Ge(e,t)}}function L3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;n.uniform3uiv(this.addr,t),Ge(e,t)}}function N3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4uiv(this.addr,t),Ge(e,t)}}function Ll(n){return n.version===0&&(n.compareFunction=ju,n.needsUpdate=!0),n}function U3(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ll(Yp):r=qp,e.setTexture2D(t||r,s)}function F3(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Zp,s)}function O3(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ll(Jp):r=jp,e.setTextureCube(t||r,s)}function B3(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Kp,s)}function k3(n){switch(n){case 5126:return v3;case 35664:return M3;case 35665:return S3;case 35666:return b3;case 35674:return A3;case 35675:return w3;case 35676:return T3;case 5124:case 35670:return E3;case 35667:case 35671:return R3;case 35668:case 35672:return C3;case 35669:case 35673:return P3;case 5125:return I3;case 36294:return D3;case 36295:return L3;case 36296:return N3;case 35678:case 36198:case 36298:case 36306:case 35682:return U3;case 35679:case 36299:case 36307:return F3;case 35680:case 36300:case 36308:case 36293:return O3;case 36289:case 36303:case 36311:case 36292:return B3}}function z3(n,t){n.uniform1fv(this.addr,t)}function G3(n,t){let e=Er(t,this.size,2);n.uniform2fv(this.addr,e)}function V3(n,t){let e=Er(t,this.size,3);n.uniform3fv(this.addr,e)}function H3(n,t){let e=Er(t,this.size,4);n.uniform4fv(this.addr,e)}function W3(n,t){let e=Er(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function $3(n,t){let e=Er(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function X3(n,t){let e=Er(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function q3(n,t){n.uniform1iv(this.addr,t)}function Y3(n,t){n.uniform2iv(this.addr,t)}function J3(n,t){n.uniform3iv(this.addr,t)}function K3(n,t){n.uniform4iv(this.addr,t)}function Z3(n,t){n.uniform1uiv(this.addr,t)}function j3(n,t){n.uniform2uiv(this.addr,t)}function Q3(n,t){n.uniform3uiv(this.addr,t)}function ty(n,t){n.uniform4uiv(this.addr,t)}function ey(n,t,e){let i=this.cache,s=t.length,r=Dl(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),Ge(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Ll(Yp):a=qp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function ny(n,t,e){let i=this.cache,s=t.length,r=Dl(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),Ge(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Zp,r[a])}function iy(n,t,e){let i=this.cache,s=t.length,r=Dl(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),Ge(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Ll(Jp):a=jp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function sy(n,t,e){let i=this.cache,s=t.length,r=Dl(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),Ge(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Kp,r[a])}function ry(n){switch(n){case 5126:return z3;case 35664:return G3;case 35665:return V3;case 35666:return H3;case 35674:return W3;case 35675:return $3;case 35676:return X3;case 5124:case 35670:return q3;case 35667:case 35671:return Y3;case 35668:case 35672:return J3;case 35669:case 35673:return K3;case 5125:return Z3;case 36294:return j3;case 36295:return Q3;case 36296:return ty;case 35678:case 36198:case 36298:case 36306:case 35682:return ey;case 35679:case 36299:case 36307:return ny;case 35680:case 36300:case 36308:case 36293:return iy;case 36289:case 36303:case 36311:case 36292:return sy}}var f0=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=k3(e.type)}},p0=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ry(e.type)}},m0=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},h0=/(\w+)(\])?(\[|\.)?/g;function Ip(n,t){n.seq.push(t),n.map[t.id]=t}function ay(n,t,e){let i=n.name,s=i.length;for(h0.lastIndex=0;;){let r=h0.exec(i),a=h0.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Ip(e,l===void 0?new f0(o,n,t):new p0(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new m0(o),Ip(e,u)),e=u}}}var wr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);ay(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Dp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var oy=37297,cy=0;function ly(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Lp=new Zt;function hy(n){ce._getMatrix(Lp,ce.workingColorSpace,n);let t=`mat3( ${Lp.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(n)){case Aa:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Np(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ly(n.getShaderSource(t),o)}else return r}function uy(n,t){let e=hy(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var dy={[Lu]:"Linear",[Nu]:"Reinhard",[Uu]:"Cineon",[Fu]:"ACESFilmic",[Bu]:"AgX",[ku]:"Neutral",[Ou]:"Custom"};function fy(n,t){let e=dy[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var El=new V;function py(){ce.getLuminanceCoefficients(El);let n=El.x.toFixed(4),t=El.y.toFixed(4),e=El.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function my(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ja).join(`
`)}function gy(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function _y(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function ja(n){return n!==""}function Up(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Fp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xy=/^[ \t]*#include +<([\w\d./]+)>/gm;function g0(n){return n.replace(xy,yy)}function yy(n,t){let e=ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return g0(e)}var vy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Op(n){return n.replace(vy,My)}function My(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bp(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Sy={[Va]:"SHADOWMAP_TYPE_PCF",[Sr]:"SHADOWMAP_TYPE_VSM"};function by(n){return Sy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ay={[qi]:"ENVMAP_MODE_REFRACTION"};function wy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Ay[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ty={[Du]:"ENVMAP_BLENDING_MULTIPLY",[tp]:"ENVMAP_BLENDING_MIX",[ep]:"ENVMAP_BLENDING_ADD"};function Ey(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Ty[n.combine]||"ENVMAP_BLENDING_NONE"}function Ry(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=by(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=wy(e),u=Ey(e),d=my(e),f=gy(r),p=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ja).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ja).join(`
`),m.length>0&&(m+=`
`)):(x=[Bp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ja).join(`
`),m=[Bp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==si?"#define TONE_MAPPING":"",e.toneMapping!==si?ie.tonemapping_pars_fragment:"",e.toneMapping!==si?fy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,uy("linearToOutputTexel",e.outputColorSpace),py(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ja).join(`
`)),a=g0(a),a=Up(a,e),a=Fp(a,e),o=g0(o),o=Up(o,e),o=Fp(o,e),a=Op(a),o=Op(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===t0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===t0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=g+x+a,T=g+m+o,w=Dp(s,s.VERTEX_SHADER,S),E=Dp(s,s.FRAGMENT_SHADER,T);s.attachShader(p,w),s.attachShader(p,E),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function A(R){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(w)||"",L=s.getShaderInfoLog(E)||"",B=N.trim(),W=O.trim(),Z=L.trim(),z=!0,tt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,w,E);else{let X=Np(s,w,"vertex"),q=Np(s,E,"fragment");Ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+X+`
`+q)}else B!==""?qt("WebGLProgram: Program Info Log:",B):(W===""||Z==="")&&(tt=!1);tt&&(R.diagnostics={runnable:z,programLog:B,vertexShader:{log:W,prefix:x},fragmentShader:{log:Z,prefix:m}})}s.deleteShader(w),s.deleteShader(E),_=new wr(s,p),v=_y(s,p)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let v;this.getAttributes=function(){return v===void 0&&A(this),v};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,oy)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=cy++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=E,this}var Cy=0,_0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new x0(t),e.set(t,i)),i}},x0=class{constructor(t){this.id=Cy++,this.code=t,this.usedTimes=0}};function Py(n){return n===Yi||n===Ja||n===Ka}function Iy(n,t,e,i,s,r){let a=new dr,o=new _0,c=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return c.add(_),_===0?"uv":`uv${_}`}function p(_,v,I,R,N,O){let L=R.fog,B=N.geometry,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,Z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=t.get(_.envMap||W,Z),tt=d[_.type],X=i.precision;_.precision!==null&&(X=i.getMaxPrecision(_.precision),X!==_.precision&&qt("WebGLProgram.getParameters:",_.precision,"not supported, using",X,"instead."));let q=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,lt=q!==void 0?q.length:0,St=0;B.morphAttributes.position!==void 0&&(St=1),B.morphAttributes.normal!==void 0&&(St=2),B.morphAttributes.color!==void 0&&(St=3);let te,Y,gt,At;if(tt){let vt=oi[tt];te=vt.vertexShader,Y=vt.fragmentShader}else{te=_.vertexShader,Y=_.fragmentShader;let vt=o.getVertexShaderStage(_),ne=o.getFragmentShaderStage(_);o.update(_,vt,ne),gt=vt.id,At=ne.id}let Ft=n.getRenderTarget(),_t=n.state.buffers.depth.getReversed(),H=N.isInstancedMesh===!0,fe=N.isBatchedMesh===!0,Gt=!!_.map,Et=!!_.matcap,kt=!!z,Dt=kt&&z.isPMREMTexture===!0,Yt=!!_.aoMap,Qt=!!_.lightMap,Pe=!!_.bumpMap&&_.wireframe===!1,he=!!_.normalMap,at=!!_.displacementMap,K=!!_.emissiveMap,Tt=!!_.metalnessMap,Ot=!!_.roughnessMap,Vt=_.anisotropy>0,P=_.clearcoat>0,ae=_.diffuseRoughness>0,Jt=_.dispersion>0,$t=_.retroreflectivity>0,it=_.iridescence>0,re=_.sheen>0,wt=_.transmission>0,Ut=Vt&&!!_.anisotropyMap,b=P&&!!_.clearcoatMap,y=P&&!!_.clearcoatNormalMap,U=P&&!!_.clearcoatRoughnessMap,nt=ae&&!!_.diffuseRoughnessMap,et=it&&!!_.iridescenceMap,ht=it&&!!_.iridescenceThicknessMap,ut=re&&!!_.sheenColorMap,j=re&&!!_.sheenRoughnessMap,Q=!!_.specularMap,dt=!!_.specularColorMap,Rt=!!_.specularIntensityMap,C=wt&&!!_.transmissionMap,J=wt&&!!_.thicknessMap,st=!!_.gradientMap,ct=!!_.alphaMap,xt=_.alphaTest>0,yt=!!_.alphaHash,Wt=!!_.extensions,rt=si;_.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(rt=n.toneMapping);let ee=Dt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Nt={shaderID:tt,shaderType:_.type,shaderName:_.name,vertexShader:te,fragmentShader:Y,defines:_.defines,customVertexShaderID:gt,customFragmentShaderID:At,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:X,batching:fe,batchingColor:fe&&N._colorsTexture!==null,instancing:H,instancingColor:H&&N.instanceColor!==null,instancingMorph:H&&N.morphTexture!==null,outputColorSpace:Ft===null?n.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Gt,matcap:Et,envMap:kt,envMapMode:kt&&z.mapping,envMapPMREM:Dt,envMapMaxLod:Dt?ee.length-1:null,envMapSize:Dt?ee[0].width:null,aoMap:Yt,lightMap:Qt,bumpMap:Pe,normalMap:he,displacementMap:at,emissiveMap:K,normalMapObjectSpace:he&&_.normalMapType===sp,normalMapTangentSpace:he&&_.normalMapType===Ju,packedNormalMap:he&&_.normalMapType===Ju&&Py(_.normalMap.format),metalnessMap:Tt,roughnessMap:Ot,anisotropy:Vt,anisotropyMap:Ut,clearcoat:P,clearcoatMap:b,clearcoatNormalMap:y,clearcoatRoughnessMap:U,diffuseRoughness:ae,diffuseRoughnessMap:nt,dispersion:Jt,retroreflection:$t,iridescence:it,iridescenceMap:et,iridescenceThicknessMap:ht,sheen:re,sheenColorMap:ut,sheenRoughnessMap:j,specularMap:Q,specularColorMap:dt,specularIntensityMap:Rt,transmission:wt,transmissionMap:C,thicknessMap:J,gradientMap:st,opaque:_.transparent===!1&&_.blending===br&&_.alphaToCoverage===!1,alphaMap:ct,alphaTest:xt,alphaHash:yt,combine:_.combine,mapUv:Gt&&f(_.map.channel),aoMapUv:Yt&&f(_.aoMap.channel),lightMapUv:Qt&&f(_.lightMap.channel),bumpMapUv:Pe&&f(_.bumpMap.channel),normalMapUv:he&&f(_.normalMap.channel),displacementMapUv:at&&f(_.displacementMap.channel),emissiveMapUv:K&&f(_.emissiveMap.channel),metalnessMapUv:Tt&&f(_.metalnessMap.channel),roughnessMapUv:Ot&&f(_.roughnessMap.channel),anisotropyMapUv:Ut&&f(_.anisotropyMap.channel),clearcoatMapUv:b&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:et&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(_.sheenRoughnessMap.channel),specularMapUv:Q&&f(_.specularMap.channel),specularColorMapUv:dt&&f(_.specularColorMap.channel),specularIntensityMapUv:Rt&&f(_.specularIntensityMap.channel),transmissionMapUv:C&&f(_.transmissionMap.channel),thicknessMapUv:J&&f(_.thicknessMap.channel),alphaMapUv:ct&&f(_.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(he||Vt),vertexNormals:!!B.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!B.attributes.uv&&(Gt||ct),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||B.attributes.normal===void 0&&he===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_t,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:St,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:rt,decodeVideoTexture:Gt&&_.map.isVideoTexture===!0&&ce.getTransfer(_.map.colorSpace)===_e,decodeVideoTextureEmissive:K&&_.emissiveMap.isVideoTexture===!0&&ce.getTransfer(_.emissiveMap.colorSpace)===_e,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ii,flipSided:_.side===hn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Wt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&_.extensions.multiDraw===!0||fe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Nt.vertexUv1s=c.has(1),Nt.vertexUv2s=c.has(2),Nt.vertexUv3s=c.has(3),c.clear(),Nt}function x(_){let v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)v.push(I),v.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(m(v,_),g(v,_)),v.push(_.customProgramCacheKey),v.join()}function m(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapPMREM),_.push(v.envMapMaxLod),_.push(v.envMapSize),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.diffuseRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.numSunLights),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numSunLightShadows),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbeGrids),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function g(_,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function S(_){let v=d[_.type],I;if(v){let R=oi[v];I=yp.clone(R.uniforms)}else I=_.uniforms;return I}function T(_,v){let I=h.get(v);return I!==void 0?++I.usedTimes:(I=new Ry(n,v,_,s),l.push(I),h.set(v,I)),I}function w(_){if(--_.usedTimes===0){let v=l.indexOf(_);l[v]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function A(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:S,acquireProgram:T,releaseProgram:w,releaseShaderCache:E,programs:l,dispose:A}}function Dy(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Ly(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function kp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function zp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,m,g){let S=n[t];return S===void 0?(S={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},n[t]=S):(S.id=d.id,S.object=d,S.geometry=f,S.material=p,S.materialVariant=a(d),S.groupOrder=x,S.renderOrder=d.renderOrder,S.z=m,S.group=g),t++,S}function c(d,f,p,x,m,g,S){S.reversedDepth===!0&&(m=-m);let T=o(d,f,p,x,m,g);p.transmission>0?i.push(T):p.transparent===!0?s.push(T):e.push(T)}function l(d,f,p,x,m,g){let S=o(d,f,p,x,m,g);p.transmission>0?i.unshift(S):p.transparent===!0?s.unshift(S):e.unshift(S)}function h(d,f){e.length>1&&e.sort(d||Ly),i.length>1&&i.sort(f||kp),s.length>1&&s.sort(f||kp)}function u(){for(let d=t,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function Ny(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new zp,n.set(i,[a])):s>=r.length?(a=new zp,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Uy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new ue};break;case"SpotLight":e={position:new V,direction:new V,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new ue,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":e={color:new ue,position:new V,halfWidth:new V,halfHeight:new V};break}return n[t.id]=e,e}}}function Fy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Oy=0;function By(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function ky(n){let t=new Uy,e=Fy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new ve,a=new ve;function o(l){let h=0,u=0,d=0,f=0,p=0,x=0,m=0,g=0,S=0,T=0,w=0,E=0,A=0,_=0,v=0,I=0;l.sort(By);for(let N=0,O=l.length;N<O;N++){let L=l[N],B=L.color,W=L.intensity,Z=L.distance,z=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Yi?z=L.shadow.map.texture:z=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=B.r*W,u+=B.g*W,d+=B.b*W;else if(L.isSunLight){let tt=t.get(L);if(tt.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,q=e.get(L);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[p]=q,i.sunShadowMap[p]=z;let lt=X.getViewportCount();for(let St=0;St<lt;St++)i.sunShadowMatrix[x+St]=X.getMatrix(St),i.sunShadowCascade[x+St]=X._cascadeData[St];x+=lt,p++}i.sun[f]=tt,f++}else if(L.isDirectionalLight){let tt=t.get(L);if(tt.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,q=e.get(L);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,i.directionalShadow[m]=q,i.directionalShadowMap[m]=z,i.directionalShadowMatrix[m]=L.shadow.matrix,E++}i.directional[m]=tt,m++}else if(L.isSpotLight){let tt=t.get(L);tt.position.setFromMatrixPosition(L.matrixWorld),tt.color.copy(B).multiplyScalar(W),tt.distance=Z,tt.coneCos=Math.cos(L.angle),tt.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),tt.decay=L.decay,i.spot[S]=tt;let X=L.shadow;if(L.map&&(i.spotLightMap[v]=L.map,v++,X.updateMatrices(L),L.castShadow&&I++),i.spotLightMatrix[S]=X.matrix,L.castShadow){let q=e.get(L);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,i.spotShadow[S]=q,i.spotShadowMap[S]=z,_++}S++}else if(L.isRectAreaLight){let tt=t.get(L);tt.color.copy(B).multiplyScalar(W),tt.halfWidth.set(L.width*.5,0,0),tt.halfHeight.set(0,L.height*.5,0),i.rectArea[T]=tt,T++}else if(L.isPointLight){let tt=t.get(L);if(tt.color.copy(L.color).multiplyScalar(L.intensity),tt.distance=L.distance,tt.decay=L.decay,L.castShadow){let X=L.shadow,q=e.get(L);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,q.shadowCameraNear=X.camera.near,q.shadowCameraFar=X.camera.far,i.pointShadow[g]=q,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=L.shadow.matrix,A++}i.point[g]=tt,g++}else if(L.isHemisphereLight){let tt=t.get(L);tt.skyColor.copy(L.color).multiplyScalar(W),tt.groundColor.copy(L.groundColor).multiplyScalar(W),i.hemi[w]=tt,w++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Mt.LTC_FLOAT_1,i.rectAreaLTC2=Mt.LTC_FLOAT_2):(i.rectAreaLTC1=Mt.LTC_HALF_1,i.rectAreaLTC2=Mt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==S||R.rectAreaLength!==T||R.hemiLength!==w||R.numSunShadows!==p||R.numDirectionalShadows!==E||R.numPointShadows!==A||R.numSpotShadows!==_||R.numSpotMaps!==v)&&(i.sun.length=f,i.directional.length=m,i.spot.length=S,i.rectArea.length=T,i.point.length=g,i.hemi.length=w,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+v-I,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=I,R.sunLength=f,R.directionalLength=m,R.pointLength=g,R.spotLength=S,R.rectAreaLength=T,R.hemiLength=w,R.numSunShadows=p,R.numDirectionalShadows=E,R.numPointShadows=A,R.numSpotShadows=_,R.numSpotMaps=v,i.version=Oy++)}function c(l,h){let u=0,d=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let S=0,T=l.length;S<T;S++){let w=l[S];if(w.isSunLight){let E=i.sun[u];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(g),u++}else if(w.isDirectionalLight){let E=i.directional[d];E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),d++}else if(w.isSpotLight){let E=i.spot[p];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(w.isRectAreaLight){let E=i.rectArea[x];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(w.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(w.width*.5,0,0),E.halfHeight.set(0,w.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(w.isPointLight){let E=i.point[f];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(g),f++}else if(w.isHemisphereLight){let E=i.hemi[m];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:i}}function Gp(n){let t=new ky(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function c(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function zy(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Gp(n),t.set(s,[o])):r>=a.length?(o=new Gp(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Gy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Hy=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Wy=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Vp=new ve,Za=new V,u0=new V;function $y(n,t,e){let i=new Ms,s=new Kt,r=new Kt,a=new we,o=new Tc,c=new Ec,l={},h=e.maxTextureSize,u={[Xi]:hn,[hn]:Xi,[ii]:ii},d=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:Gy,fragmentShader:Vy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new fn;p.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ke(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Va;let g=this.type;this.render=function(A,_,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===Uf&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Va);let I=n.getRenderTarget(),R=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),O=n.state;O.setBlending(bs),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let L=g!==this.type;L&&_.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(W=>W.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,W=A.length;B<W;B++){let Z=A[B],z=Z.shadow;if(z===void 0){qt("WebGLShadowMap:",Z,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let tt=z.getFrameExtents();s.multiply(tt),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,z.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||L===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Sr){if(Z.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new yn(s.x,s.y,{format:Yi,type:Vn,minFilter:ln,magFilter:ln,generateMipmaps:!1}),z.map.texture.name=Z.name+".shadowMap",z.map.depthTexture=new wi(s.x,s.y,Pn),z.map.depthTexture.name=Z.name+".shadowMapDepth",z.map.depthTexture.format=ei,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ie,z.map.depthTexture.magFilter=Ie}else Z.isPointLight?(z.map=new Qa(s.x),z.map.depthTexture=new Fa(s.x,Gn)):(z.map=new yn(s.x,s.y),z.map.depthTexture=new wi(s.x,s.y,Gn)),z.map.depthTexture.name=Z.name+".shadowMap",z.map.depthTexture.format=ei,this.type===Va?(z.map.depthTexture.compareFunction=X?Zu:Ku,z.map.depthTexture.minFilter=ln,z.map.depthTexture.magFilter=ln):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ie,z.map.depthTexture.magFilter=Ie);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let q=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();Z.isPointLight!==!0&&z.updateMatrices(Z,v);let lt=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:v.layers;for(let St=0;St<q;St++){let te=z.getCamera(St);if(Z.isPointLight){let Y=z.camera,gt=z.matrix,At=Z.distance||Y.far;At!==Y.far&&(Y.far=At,Y.updateProjectionMatrix()),Za.setFromMatrixPosition(Z.matrixWorld),Y.position.copy(Za),u0.copy(Y.position),u0.add(Hy[St]),Y.up.copy(Wy[St]),Y.lookAt(u0),Y.updateMatrixWorld(),gt.makeTranslation(-Za.x,-Za.y,-Za.z),Vp.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Vp,Y.coordinateSystem,Y.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,St),n.clear();else{St===0&&(n.setRenderTarget(z.map),n.clear());let Y=z.getViewport(St);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),O.viewport(a)}i=z.getFrustum(St),w(_,v,te,Z,lt,this.type)}z.isPointLightShadow!==!0&&this.type===Sr&&S(z,v),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(I,R,N)};function S(A,_){let v=t.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new yn(s.x,s.y,{format:Yi,type:Vn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(_,null,v,d,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(_,null,v,f,x,null)}function T(A,_,v,I){let R=null,N=v.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(N!==void 0)R=N;else if(R=v.isPointLight===!0?c:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let O=R.uuid,L=_.uuid,B=l[O];B===void 0&&(B={},l[O]=B);let W=B[L];W===void 0&&(W=R.clone(),B[L]=W,_.addEventListener("dispose",E)),R=W}if(R.visible=_.visible,R.wireframe=_.wireframe,I===Sr?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:u[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,v.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=n.properties.get(R);O.light=v}return R}function w(A,_,v,I,R,N){if(A.visible===!1)return;if(A.layers.test(R)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&N===Sr)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,A.matrixWorld);let B=t.update(A),W=A.material;if(Array.isArray(W)){let Z=B.groups;for(let z=0,tt=Z.length;z<tt;z++){let X=Z[z],q=W[X.materialIndex];if(q&&q.visible){let lt=T(A,q,I,N);A.onBeforeShadow(n,A,_,v,B,lt,X),n.renderBufferDirect(v,null,B,lt,A,X),A.onAfterShadow(n,A,_,v,B,lt,X)}}}else if(W.visible){let Z=T(A,W,I,N);A.onBeforeShadow(n,A,_,v,B,Z,null),n.renderBufferDirect(v,null,B,Z,A,null),A.onAfterShadow(n,A,_,v,B,Z,null)}}let L=A.children;for(let B=0,W=L.length;B<W;B++)w(L[B],_,v,I,R,N)}function E(A){A.target.removeEventListener("dispose",E);for(let v in l){let I=l[v],R=A.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function Xy(n,t){function e(){let C=!1,J=new we,st=null,ct=new we(0,0,0,0);return{setMask:function(xt){st!==xt&&!C&&(n.colorMask(xt,xt,xt,xt),st=xt)},setLocked:function(xt){C=xt},setClear:function(xt,yt,Wt,rt,ee){ee===!0&&(xt*=rt,yt*=rt,Wt*=rt),J.set(xt,yt,Wt,rt),ct.equals(J)===!1&&(n.clearColor(xt,yt,Wt,rt),ct.copy(J))},reset:function(){C=!1,st=null,ct.set(-1,0,0,0)}}}function i(){let C=!1,J=!1,st=null,ct=null,xt=null;return{setReversed:function(yt){if(J!==yt){let Wt=t.get("EXT_clip_control");yt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),J=yt;let rt=xt;xt=null,this.setClear(rt)}},getReversed:function(){return J},setTest:function(yt){yt?_t(n.DEPTH_TEST):H(n.DEPTH_TEST)},setMask:function(yt){st!==yt&&!C&&(n.depthMask(yt),st=yt)},setFunc:function(yt){if(J&&(yt=pp[yt]),ct!==yt){switch(yt){case lc:n.depthFunc(n.NEVER);break;case hc:n.depthFunc(n.ALWAYS);break;case uc:n.depthFunc(n.LESS);break;case or:n.depthFunc(n.LEQUAL);break;case dc:n.depthFunc(n.EQUAL);break;case fc:n.depthFunc(n.GEQUAL);break;case pc:n.depthFunc(n.GREATER);break;case mc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ct=yt}},setLocked:function(yt){C=yt},setClear:function(yt){xt!==yt&&(xt=yt,J&&(yt=1-yt),n.clearDepth(yt))},reset:function(){C=!1,st=null,ct=null,xt=null,J=!1}}}function s(){let C=!1,J=null,st=null,ct=null,xt=null,yt=null,Wt=null,rt=null,ee=null;return{setTest:function(Nt){C||(Nt?_t(n.STENCIL_TEST):H(n.STENCIL_TEST))},setMask:function(Nt){J!==Nt&&!C&&(n.stencilMask(Nt),J=Nt)},setFunc:function(Nt,vt,ne){(st!==Nt||ct!==vt||xt!==ne)&&(n.stencilFunc(Nt,vt,ne),st=Nt,ct=vt,xt=ne)},setOp:function(Nt,vt,ne){(yt!==Nt||Wt!==vt||rt!==ne)&&(n.stencilOp(Nt,vt,ne),yt=Nt,Wt=vt,rt=ne)},setLocked:function(Nt){C=Nt},setClear:function(Nt){ee!==Nt&&(n.clearStencil(Nt),ee=Nt)},reset:function(){C=!1,J=null,st=null,ct=null,xt=null,yt=null,Wt=null,rt=null,ee=null}}}let r=new e,a=new i,o=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,S=null,T=null,w=null,E=null,A=null,_=null,v=new ue(0,0,0),I=0,R=!1,N=null,O=null,L=null,B=null,W=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,tt=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=tt>=1):X.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=tt>=2);let q=null,lt={},St=n.getParameter(n.SCISSOR_BOX),te=n.getParameter(n.VIEWPORT),Y=new we().fromArray(St),gt=new we().fromArray(te);function At(C,J,st,ct){let xt=new Uint8Array(4),yt=n.createTexture();n.bindTexture(C,yt),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Wt=0;Wt<st;Wt++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(J,0,n.RGBA,1,1,ct,0,n.RGBA,n.UNSIGNED_BYTE,xt):n.texImage2D(J+Wt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xt);return yt}let Ft={};Ft[n.TEXTURE_2D]=At(n.TEXTURE_2D,n.TEXTURE_2D,1),Ft[n.TEXTURE_CUBE_MAP]=At(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[n.TEXTURE_2D_ARRAY]=At(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ft[n.TEXTURE_3D]=At(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_t(n.DEPTH_TEST),a.setFunc(or),he(!1),at(Tu),_t(n.CULL_FACE),Qt(bs);function _t(C){h[C]!==!0&&(n.enable(C),h[C]=!0)}function H(C){h[C]!==!1&&(n.disable(C),h[C]=!1)}function fe(C,J){return C===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===J&&d[n.READ_FRAMEBUFFER]===J?!1:(n.bindFramebuffer(n.FRAMEBUFFER,J),d[n.DRAW_FRAMEBUFFER]=J,d[n.READ_FRAMEBUFFER]=J,!0):d[C]===J?!1:(n.bindFramebuffer(C,J),d[C]=J,!0)}function Gt(C){return C===n.FRAMEBUFFER&&(C=n.DRAW_FRAMEBUFFER),d[C]||null}function Et(C,J){let st=p,ct=!1;if(C){st=f.get(J),st===void 0&&(st=[],f.set(J,st));let xt=C.textures;if(st.length!==xt.length||st[0]!==n.COLOR_ATTACHMENT0){for(let yt=0,Wt=xt.length;yt<Wt;yt++)st[yt]=n.COLOR_ATTACHMENT0+yt;st.length=xt.length,ct=!0}}else st[0]!==n.BACK&&(st[0]=n.BACK,ct=!0);ct&&n.drawBuffers(st)}function kt(C){return x!==C?(n.useProgram(C),x=C,!0):!1}let Dt={[As]:n.FUNC_ADD,[Of]:n.FUNC_SUBTRACT,[Bf]:n.FUNC_REVERSE_SUBTRACT};Dt[kf]=n.MIN,Dt[zf]=n.MAX;let Yt={[Gf]:n.ZERO,[Vf]:n.ONE,[Hf]:n.SRC_COLOR,[Pu]:n.SRC_ALPHA,[Jf]:n.SRC_ALPHA_SATURATE,[qf]:n.DST_COLOR,[$f]:n.DST_ALPHA,[Wf]:n.ONE_MINUS_SRC_COLOR,[Iu]:n.ONE_MINUS_SRC_ALPHA,[Yf]:n.ONE_MINUS_DST_COLOR,[Xf]:n.ONE_MINUS_DST_ALPHA,[Kf]:n.CONSTANT_COLOR,[Zf]:n.ONE_MINUS_CONSTANT_COLOR,[jf]:n.CONSTANT_ALPHA,[Qf]:n.ONE_MINUS_CONSTANT_ALPHA};function Qt(C,J,st,ct,xt,yt,Wt,rt,ee,Nt){if(C===bs){m===!0&&(H(n.BLEND),m=!1);return}if(m===!1&&(_t(n.BLEND),m=!0),C!==Ff){if(C!==g||Nt!==R){if((S!==As||E!==As)&&(n.blendEquation(n.FUNC_ADD),S=As,E=As),Nt)switch(C){case br:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Eu:n.blendFunc(n.ONE,n.ONE);break;case Ru:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Cu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ht("WebGLState: Invalid blending: ",C);break}else switch(C){case br:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Eu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ru:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cu:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",C);break}T=null,w=null,A=null,_=null,v.set(0,0,0),I=0,g=C,R=Nt}return}xt=xt||J,yt=yt||st,Wt=Wt||ct,(J!==S||xt!==E)&&(n.blendEquationSeparate(Dt[J],Dt[xt]),S=J,E=xt),(st!==T||ct!==w||yt!==A||Wt!==_)&&(n.blendFuncSeparate(Yt[st],Yt[ct],Yt[yt],Yt[Wt]),T=st,w=ct,A=yt,_=Wt),(rt.equals(v)===!1||ee!==I)&&(n.blendColor(rt.r,rt.g,rt.b,ee),v.copy(rt),I=ee),g=C,R=!1}function Pe(C,J){C.side===ii?H(n.CULL_FACE):_t(n.CULL_FACE);let st=C.side===hn;J&&(st=!st),he(st),C.blending===br&&C.transparent===!1?Qt(bs):Qt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let ct=C.stencilWrite;o.setTest(ct),ct&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Tt(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?_t(n.SAMPLE_ALPHA_TO_COVERAGE):H(n.SAMPLE_ALPHA_TO_COVERAGE)}function he(C){N!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),N=C)}function at(C){C!==Lf?(_t(n.CULL_FACE),C!==O&&(C===Tu?n.cullFace(n.BACK):C===Nf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):H(n.CULL_FACE),O=C}function K(C){C!==L&&(z&&n.lineWidth(C),L=C)}function Tt(C,J,st){C?(_t(n.POLYGON_OFFSET_FILL),(B!==J||W!==st)&&(B=J,W=st,a.getReversed()&&(J=-J,st=-st),n.polygonOffset(J,st))):H(n.POLYGON_OFFSET_FILL)}function Ot(C){C?_t(n.SCISSOR_TEST):H(n.SCISSOR_TEST)}function Vt(C){C===void 0&&(C=n.TEXTURE0+Z-1),q!==C&&(n.activeTexture(C),q=C)}function P(C,J,st){st===void 0&&(q===null?st=n.TEXTURE0+Z-1:st=q);let ct=lt[st];ct===void 0&&(ct={type:void 0,texture:void 0},lt[st]=ct),(ct.type!==C||ct.texture!==J)&&(q!==st&&(n.activeTexture(st),q=st),n.bindTexture(C,J||Ft[C]),ct.type=C,ct.texture=J)}function ae(){let C=lt[q];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Jt(){try{n.compressedTexImage2D(...arguments)}catch(C){Ht("WebGLState:",C)}}function $t(){try{n.compressedTexImage3D(...arguments)}catch(C){Ht("WebGLState:",C)}}function it(){try{n.texSubImage2D(...arguments)}catch(C){Ht("WebGLState:",C)}}function re(){try{n.texSubImage3D(...arguments)}catch(C){Ht("WebGLState:",C)}}function wt(){try{n.compressedTexSubImage2D(...arguments)}catch(C){Ht("WebGLState:",C)}}function Ut(){try{n.compressedTexSubImage3D(...arguments)}catch(C){Ht("WebGLState:",C)}}function b(){try{n.texStorage2D(...arguments)}catch(C){Ht("WebGLState:",C)}}function y(){try{n.texStorage3D(...arguments)}catch(C){Ht("WebGLState:",C)}}function U(){try{n.texImage2D(...arguments)}catch(C){Ht("WebGLState:",C)}}function nt(){try{n.texImage3D(...arguments)}catch(C){Ht("WebGLState:",C)}}function et(C){return u[C]!==void 0?u[C]:n.getParameter(C)}function ht(C,J){u[C]!==J&&(n.pixelStorei(C,J),u[C]=J)}function ut(C){Y.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),Y.copy(C))}function j(C){gt.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),gt.copy(C))}function Q(C,J){let st=l.get(J);st===void 0&&(st=new WeakMap,l.set(J,st));let ct=st.get(C);ct===void 0&&(ct=n.getUniformBlockIndex(J,C.name),n.uniformBlockBinding(J,ct,ct),st.set(C,ct))}function dt(C,J,st){let xt=l.get(J).get(C);c[xt]!==st&&(n.bindBufferBase(n.UNIFORM_BUFFER,xt,st),c[xt]=st)}function Rt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},q=null,lt={},d={},c={},f=new WeakMap,p=[],x=null,m=!1,g=null,S=null,T=null,w=null,E=null,A=null,_=null,v=new ue(0,0,0),I=0,R=!1,N=null,O=null,L=null,B=null,W=null,Y.set(0,0,n.canvas.width,n.canvas.height),gt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_t,disable:H,bindFramebuffer:fe,getBoundFramebuffer:Gt,drawBuffers:Et,useProgram:kt,setBlending:Qt,setMaterial:Pe,setFlipSided:he,setCullFace:at,setLineWidth:K,setPolygonOffset:Tt,setScissorTest:Ot,activeTexture:Vt,bindTexture:P,unbindTexture:ae,compressedTexImage2D:Jt,compressedTexImage3D:$t,texImage2D:U,texImage3D:nt,pixelStorei:ht,getParameter:et,updateUBOMapping:Q,uniformBlockBinding:dt,texStorage2D:b,texStorage3D:y,texSubImage2D:it,texSubImage3D:re,compressedTexSubImage2D:wt,compressedTexSubImage3D:Ut,scissor:ut,viewport:j,reset:Rt}}function qy(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Kt,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(b=>p.delete(b)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,y){return m?new OffscreenCanvas(b,y):lr("canvas")}function S(b,y,U){let nt=1,et=Ut(b);if((et.width>U||et.height>U)&&(nt=U/Math.max(et.width,et.height)),nt<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let ht=Math.floor(nt*et.width),ut=Math.floor(nt*et.height);d===void 0&&(d=g(ht,ut));let j=y?g(ht,ut):d;return j.width=ht,j.height=ut,j.getContext("2d").drawImage(b,0,0,ht,ut),qt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ht+"x"+ut+")."),j}else return"data"in b&&qt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),b;return b}function T(b){return b.type===Pn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:b.generateMipmaps}function w(b){n.generateMipmap(b)}function E(b){return b.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?n.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(b,y,U,nt,et,ht=!1){if(b!==null){if(n[b]!==void 0)return n[b];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let ut;nt&&(ut=t.get("EXT_texture_norm16"),ut||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=y;if(y===n.RED&&(U===n.FLOAT&&(j=n.R32F),U===n.HALF_FLOAT&&(j=n.R16F),U===n.UNSIGNED_BYTE&&(j=n.R8),U===n.UNSIGNED_SHORT&&ut&&(j=ut.R16_EXT),U===n.SHORT&&ut&&(j=ut.R16_SNORM_EXT)),y===n.RED_INTEGER&&(U===n.UNSIGNED_BYTE&&(j=n.R8UI),U===n.UNSIGNED_SHORT&&(j=n.R16UI),U===n.UNSIGNED_INT&&(j=n.R32UI),U===n.BYTE&&(j=n.R8I),U===n.SHORT&&(j=n.R16I),U===n.INT&&(j=n.R32I)),y===n.RG&&(U===n.FLOAT&&(j=n.RG32F),U===n.HALF_FLOAT&&(j=n.RG16F),U===n.UNSIGNED_BYTE&&(j=n.RG8),U===n.UNSIGNED_SHORT&&ut&&(j=ut.RG16_EXT),U===n.SHORT&&ut&&(j=ut.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(U===n.UNSIGNED_BYTE&&(j=n.RG8UI),U===n.UNSIGNED_SHORT&&(j=n.RG16UI),U===n.UNSIGNED_INT&&(j=n.RG32UI),U===n.BYTE&&(j=n.RG8I),U===n.SHORT&&(j=n.RG16I),U===n.INT&&(j=n.RG32I)),y===n.RGB_INTEGER&&(U===n.UNSIGNED_BYTE&&(j=n.RGB8UI),U===n.UNSIGNED_SHORT&&(j=n.RGB16UI),U===n.UNSIGNED_INT&&(j=n.RGB32UI),U===n.BYTE&&(j=n.RGB8I),U===n.SHORT&&(j=n.RGB16I),U===n.INT&&(j=n.RGB32I)),y===n.RGBA_INTEGER&&(U===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),U===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),U===n.UNSIGNED_INT&&(j=n.RGBA32UI),U===n.BYTE&&(j=n.RGBA8I),U===n.SHORT&&(j=n.RGBA16I),U===n.INT&&(j=n.RGBA32I)),y===n.RGB&&(U===n.UNSIGNED_SHORT&&ut&&(j=ut.RGB16_EXT),U===n.SHORT&&ut&&(j=ut.RGB16_SNORM_EXT),U===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),U===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),y===n.RGBA){let Q=ht?Aa:ce.getTransfer(et);U===n.FLOAT&&(j=n.RGBA32F),U===n.HALF_FLOAT&&(j=n.RGBA16F),U===n.UNSIGNED_BYTE&&(j=Q===_e?n.SRGB8_ALPHA8:n.RGBA8),U===n.UNSIGNED_SHORT&&ut&&(j=ut.RGBA16_EXT),U===n.SHORT&&ut&&(j=ut.RGBA16_SNORM_EXT),U===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),U===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function _(b,y){let U;return b?y===null||y===Gn||y===Ts?U=n.DEPTH24_STENCIL8:y===Pn?U=n.DEPTH32F_STENCIL8:y===Ar&&(U=n.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Gn||y===Ts?U=n.DEPTH_COMPONENT24:y===Pn?U=n.DEPTH_COMPONENT32F:y===Ar&&(U=n.DEPTH_COMPONENT16),U}function v(b,y){return T(b)===!0||b.isFramebufferTexture&&b.minFilter!==Ie&&b.minFilter!==ln?Math.log2(Math.max(y.width,y.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?y.mipmaps.length:1}function I(b){let y=new WeakRef(b);i.get(b).__ref=y,p.add(y),x.register(b,y,y)}function R(b){let y=i.get(b).__ref;y!==void 0&&(p.delete(y),x.unregister(y))}function N(b){L(b.target)}function O(b){B(b.target)}function L(b){b.removeEventListener("dispose",N),R(b),Z(b),b.isVideoTexture&&h.delete(b),b.isHTMLTexture&&u.delete(b)}function B(b){b.removeEventListener("dispose",O),R(b),tt(b)}function W(){for(let b of p){let y=b.deref();y!==void 0&&(y.isRenderTarget===!0?B(y):L(y))}p.clear(),u.clear()}function Z(b){let y=i.get(b);if(y.__webglInit===void 0)return;let U=b.source,nt=f.get(U);if(nt){let et=nt[y.__cacheKey];et.usedTimes--,et.usedTimes===0&&z(b),Object.keys(nt).length===0&&f.delete(U)}i.remove(b)}function z(b){let y=i.get(b);n.deleteTexture(y.__webglTexture);let U=b.source,nt=f.get(U);delete nt[y.__cacheKey],a.memory.textures--}function tt(b){let y=i.get(b);y.__depthDisposeCallback&&y.__depthDisposeCallback();let U=b.depthTexture;if(U&&U.renderTarget===b&&L(U),b.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(y.__webglFramebuffer[et]))for(let ht=0;ht<y.__webglFramebuffer[et].length;ht++)n.deleteFramebuffer(y.__webglFramebuffer[et][ht]);else n.deleteFramebuffer(y.__webglFramebuffer[et]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[et])}else{if(Array.isArray(y.__webglFramebuffer))for(let et=0;et<y.__webglFramebuffer.length;et++)n.deleteFramebuffer(y.__webglFramebuffer[et]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let et=0;et<y.__webglColorRenderbuffer.length;et++)y.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[et]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let nt=b.textures;for(let et=0,ht=nt.length;et<ht;et++){let ut=i.get(nt[et]);ut.__webglTexture&&(n.deleteTexture(ut.__webglTexture),a.memory.textures--),i.remove(nt[et])}i.remove(b)}let X=0;function q(){X=0}function lt(){return X}function St(b){X=b}function te(){let b=X;return b>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,b}function Y(b){let y=[];return y.push(b.wrapS),y.push(b.wrapT),y.push(b.wrapR||0),y.push(b.magFilter),y.push(b.minFilter),y.push(b.anisotropy),y.push(b.internalFormat),y.push(b.format),y.push(b.type),y.push(b.generateMipmaps),y.push(b.mipmapsAutoUpdate),y.push(b.premultiplyAlpha),y.push(b.flipY),y.push(b.unpackAlignment),y.push(b.colorSpace),y.join()}function gt(b,y){let U=i.get(b);if(b.isVideoTexture&&re(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&U.__version!==b.version){let nt=b.image;if(nt===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{Qt(U,b,y);return}}else b.isExternalTexture&&(U.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,U.__webglTexture,n.TEXTURE0+y)}function At(b,y){let U=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&U.__version!==b.version){Qt(U,b,y);return}else b.isExternalTexture&&(U.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,U.__webglTexture,n.TEXTURE0+y)}function Ft(b,y){let U=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&U.__version!==b.version){Qt(U,b,y);return}e.bindTexture(n.TEXTURE_3D,U.__webglTexture,n.TEXTURE0+y)}function _t(b,y){let U=i.get(b);if(b.version>0&&U.__version!==b.version){Pe(U,b,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+y)}let H={[cr]:n.REPEAT,[jn]:n.CLAMP_TO_EDGE,[gc]:n.MIRRORED_REPEAT},fe={[Ie]:n.NEAREST,[Gc]:n.NEAREST_MIPMAP_NEAREST,[Gu]:n.NEAREST_MIPMAP_LINEAR,[ln]:n.LINEAR,[np]:n.LINEAR_MIPMAP_NEAREST,[ws]:n.LINEAR_MIPMAP_LINEAR},Gt={[ap]:n.NEVER,[ju]:n.ALWAYS,[op]:n.LESS,[Ku]:n.LEQUAL,[cp]:n.EQUAL,[Zu]:n.GEQUAL,[lp]:n.GREATER,[hp]:n.NOTEQUAL};function Et(b,y){let U=y.magFilter,nt=y.minFilter;if(y.type===Pn&&y.format!==ei&&y.format!==ri&&t.has("OES_texture_float_linear")===!1&&((U!==Ie||nt!==Ie&&nt!==Gc)&&Qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),U=Ie,nt=nt!==Ie&&nt!==ln&&y.mipmaps.length>0?Gc:Ie),n.texParameteri(b,n.TEXTURE_WRAP_S,H[y.wrapS]),n.texParameteri(b,n.TEXTURE_WRAP_T,H[y.wrapT]),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,H[y.wrapR]),n.texParameteri(b,n.TEXTURE_MAG_FILTER,fe[U]),n.texParameteri(b,n.TEXTURE_MIN_FILTER,fe[nt]),y.compareFunction&&(n.texParameteri(b,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(b,n.TEXTURE_COMPARE_FUNC,Gt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ie||y.minFilter!==Gu&&y.minFilter!==ws||y.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");n.texParameterf(b,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function kt(b,y){let U=!1;b.__webglInit===void 0&&(b.__webglInit=!0,y.addEventListener("dispose",N),I(y));let nt=y.source,et=f.get(nt);et===void 0&&(et={},f.set(nt,et));let ht=Y(y);if(ht!==b.__cacheKey){et[ht]===void 0&&(et[ht]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,U=!0),et[ht].usedTimes++;let ut=et[b.__cacheKey];ut!==void 0&&(et[b.__cacheKey].usedTimes--,ut.usedTimes===0&&z(y)),b.__cacheKey=ht,b.__webglTexture=et[ht].texture}return U}function Dt(b,y,U){return Math.floor(Math.floor(b/U)/y)}function Yt(b,y,U,nt){let ht=b.updateRanges;if(ht.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,U,nt,y.data);else{ht.sort((Rt,C)=>Rt.start-C.start);let ut=0;for(let Rt=1;Rt<ht.length;Rt++){let C=ht[ut],J=ht[Rt],st=C.start+C.count,ct=Dt(J.start,y.width,4),xt=Dt(C.start,y.width,4);J.start<=st+1&&ct===xt&&Dt(J.start+J.count-1,y.width,4)===ct?C.count=Math.max(C.count,J.start+J.count-C.start):(++ut,ht[ut]=J)}ht.length=ut+1;let j=e.getParameter(n.UNPACK_ROW_LENGTH),Q=e.getParameter(n.UNPACK_SKIP_PIXELS),dt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let Rt=0,C=ht.length;Rt<C;Rt++){let J=ht[Rt],st=Math.floor(J.start/4),ct=Math.ceil(J.count/4),xt=st%y.width,yt=Math.floor(st/y.width),Wt=ct,rt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(n.UNPACK_SKIP_ROWS,yt),e.texSubImage2D(n.TEXTURE_2D,0,xt,yt,Wt,rt,U,nt,y.data)}b.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,j),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(n.UNPACK_SKIP_ROWS,dt)}}function Qt(b,y,U){let nt=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(nt=n.TEXTURE_3D);let et=kt(b,y),ht=y.source;e.bindTexture(nt,b.__webglTexture,n.TEXTURE0+U);let ut=i.get(ht);if(ht.version!==ut.__version||et===!0){if(e.activeTexture(n.TEXTURE0+U),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let rt=ce.getPrimaries(ce.workingColorSpace),ee=y.colorSpace===Ri?null:ce.getPrimaries(y.colorSpace),Nt=y.colorSpace===Ri||rt===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let Q=S(y.image,!1,s.maxTextureSize);Q=wt(y,Q);let dt=r.convert(y.format,y.colorSpace),Rt=r.convert(y.type),C=A(y.internalFormat,dt,Rt,y.normalized,y.colorSpace,y.isVideoTexture);Et(nt,y);let J,st=y.mipmaps,ct=y.isVideoTexture!==!0,xt=ut.__version===void 0||et===!0,yt=ht.dataReady,Wt=v(y,Q);if(y.isDepthTexture)C=_(y.format===ri,y.type),xt&&(ct?e.texStorage2D(n.TEXTURE_2D,1,C,Q.width,Q.height):e.texImage2D(n.TEXTURE_2D,0,C,Q.width,Q.height,0,dt,Rt,null));else if(y.isDataTexture)if(st.length>0){ct&&xt&&e.texStorage2D(n.TEXTURE_2D,Wt,C,st[0].width,st[0].height);for(let rt=0,ee=st.length;rt<ee;rt++)J=st[rt],ct?yt&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,J.width,J.height,dt,Rt,J.data):e.texImage2D(n.TEXTURE_2D,rt,C,J.width,J.height,0,dt,Rt,J.data);y.generateMipmaps=!1}else ct?(xt&&e.texStorage2D(n.TEXTURE_2D,Wt,C,Q.width,Q.height),yt&&Yt(y,Q,dt,Rt)):e.texImage2D(n.TEXTURE_2D,0,C,Q.width,Q.height,0,dt,Rt,Q.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ct&&xt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Wt,C,st[0].width,st[0].height,Q.depth);for(let rt=0,ee=st.length;rt<ee;rt++)if(J=st[rt],y.format!==Hn)if(dt!==null)if(ct){if(yt)if(y.layerUpdates.size>0){let Nt=s0(J.width,J.height,y.format,y.type);for(let vt of y.layerUpdates){let ne=J.data.subarray(vt*Nt/J.data.BYTES_PER_ELEMENT,(vt+1)*Nt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,vt,J.width,J.height,1,dt,ne)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,J.width,J.height,Q.depth,dt,J.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,rt,C,J.width,J.height,Q.depth,0,J.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?yt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,J.width,J.height,Q.depth,dt,Rt,J.data):e.texImage3D(n.TEXTURE_2D_ARRAY,rt,C,J.width,J.height,Q.depth,0,dt,Rt,J.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ct&&xt&&e.texStorage2D(n.TEXTURE_2D,Wt,C,st[0].width,st[0].height);for(let rt=0,ee=st.length;rt<ee;rt++)J=st[rt],y.format!==Hn?dt!==null?ct?yt&&e.compressedTexSubImage2D(n.TEXTURE_2D,rt,0,0,J.width,J.height,dt,J.data):e.compressedTexImage2D(n.TEXTURE_2D,rt,C,J.width,J.height,0,J.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?yt&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,J.width,J.height,dt,Rt,J.data):e.texImage2D(n.TEXTURE_2D,rt,C,J.width,J.height,0,dt,Rt,J.data)}else if(y.isDataArrayTexture)if(ct){if(xt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Wt,C,Q.width,Q.height,Q.depth),yt)if(y.layerUpdates.size>0){let rt=s0(Q.width,Q.height,y.format,y.type);for(let ee of y.layerUpdates){let Nt=Q.data.subarray(ee*rt/Q.data.BYTES_PER_ELEMENT,(ee+1)*rt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,Q.width,Q.height,1,dt,Rt,Nt)}y.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,dt,Rt,Q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,C,Q.width,Q.height,Q.depth,0,dt,Rt,Q.data);else if(y.isData3DTexture)ct?(xt&&e.texStorage3D(n.TEXTURE_3D,Wt,C,Q.width,Q.height,Q.depth),yt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,dt,Rt,Q.data)):e.texImage3D(n.TEXTURE_3D,0,C,Q.width,Q.height,Q.depth,0,dt,Rt,Q.data);else if(y.isFramebufferTexture){if(xt)if(ct)e.texStorage2D(n.TEXTURE_2D,Wt,C,Q.width,Q.height);else{let rt=Q.width,ee=Q.height;for(let Nt=0;Nt<Wt;Nt++)e.texImage2D(n.TEXTURE_2D,Nt,C,rt,ee,0,dt,Rt,null),rt>>=1,ee>>=1}}else if(y.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let rt=n.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==rt){rt.appendChild(Q),u.add(y),rt.onpaint=ne=>{let Ue=ne.changedElements;for(let Un of u)Ue.includes(Un.image)&&(Un.needsUpdate=!0)},rt.requestPaint();return}let ee;try{ee=rt.getElementImageDefaultSize(Q)}catch(ne){if(ne.name!=="InvalidStateError")throw ne;rt.requestPaint();return}let Nt=Math.ceil(ee.width),vt=Math.ceil(ee.height);if(Nt===0||vt===0)return;(xt||b.__width!==Nt||b.__height!==vt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Nt,vt,0,n.RGBA,n.UNSIGNED_BYTE,null),b.__width=Nt,b.__height=vt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Q,{width:Nt,height:vt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(st.length>0){if(ct&&xt){let rt=Ut(st[0]);e.texStorage2D(n.TEXTURE_2D,Wt,C,rt.width,rt.height)}for(let rt=0,ee=st.length;rt<ee;rt++)J=st[rt],ct?yt&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,dt,Rt,J):e.texImage2D(n.TEXTURE_2D,rt,C,dt,Rt,J);y.generateMipmaps=!1}else if(ct){if(xt){let rt=Ut(Q);e.texStorage2D(n.TEXTURE_2D,Wt,C,rt.width,rt.height)}yt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt,Rt,Q)}else e.texImage2D(n.TEXTURE_2D,0,C,dt,Rt,Q);T(y)&&y.mipmapsAutoUpdate===!0&&w(nt),ut.__version=ht.version,y.onUpdate&&y.onUpdate(y)}b.__version=y.version}function Pe(b,y,U){if(y.image.length!==6)return;let nt=kt(b,y),et=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+U);let ht=i.get(et);if(et.version!==ht.__version||nt===!0){e.activeTexture(n.TEXTURE0+U);let ut=ce.getPrimaries(ce.workingColorSpace),j=y.colorSpace===Ri?null:ce.getPrimaries(y.colorSpace),Q=y.colorSpace===Ri||ut===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let dt=y.isCompressedTexture||y.image[0].isCompressedTexture,Rt=y.image[0]&&y.image[0].isDataTexture,C=[];for(let vt=0;vt<6;vt++)!dt&&!Rt?C[vt]=S(y.image[vt],!0,s.maxCubemapSize):C[vt]=Rt?y.image[vt].image:y.image[vt],C[vt]=wt(y,C[vt]);let J=C[0],st=r.convert(y.format,y.colorSpace),ct=r.convert(y.type),xt=A(y.internalFormat,st,ct,y.normalized,y.colorSpace),yt=y.isVideoTexture!==!0,Wt=ht.__version===void 0||nt===!0,rt=et.dataReady,ee=v(y,J);Et(n.TEXTURE_CUBE_MAP,y);let Nt;if(y.isDepthTexture){if(xt=_(y.format===ri,y.type),Wt)if(yt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,xt,J.width,J.height);else for(let vt=0;vt<6;vt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,xt,J.width,J.height,0,st,ct,null)}else if(dt){yt&&Wt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ee,xt,J.width,J.height);for(let vt=0;vt<6;vt++){Nt=C[vt].mipmaps;for(let ne=0;ne<Nt.length;ne++){let Ue=Nt[ne];y.format!==Hn?st!==null?yt?rt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ne,0,0,Ue.width,Ue.height,st,Ue.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ne,xt,Ue.width,Ue.height,0,Ue.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ne,0,0,Ue.width,Ue.height,st,ct,Ue.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ne,xt,Ue.width,Ue.height,0,st,ct,Ue.data)}}}else{if(Nt=y.mipmaps,yt&&Wt){Nt.length>0&&ee++;let vt=Ut(C[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ee,xt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(Rt){yt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,C[vt].width,C[vt].height,st,ct,C[vt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,xt,C[vt].width,C[vt].height,0,st,ct,C[vt].data);for(let ne=0;ne<Nt.length;ne++){let Un=Nt[ne].image[vt].image;yt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ne+1,0,0,Un.width,Un.height,st,ct,Un.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ne+1,xt,Un.width,Un.height,0,st,ct,Un.data)}}else{yt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,st,ct,C[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,xt,st,ct,C[vt]);for(let ne=0;ne<Nt.length;ne++){let Ue=Nt[ne];yt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ne+1,0,0,st,ct,Ue.image[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ne+1,xt,st,ct,Ue.image[vt])}}}T(y)&&y.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),ht.__version=et.version,y.onUpdate&&y.onUpdate(y)}b.__version=y.version}function he(b,y,U,nt,et,ht){let ut=r.convert(U.format,U.colorSpace),j=r.convert(U.type),Q=A(U.internalFormat,ut,j,U.normalized,U.colorSpace),dt=i.get(y),Rt=i.get(U);if(Rt.__renderTarget=y,!dt.__hasExternalTextures){let C=Math.max(1,y.width>>ht),J=Math.max(1,y.height>>ht);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,ht,Q,C,J,y.depth,0,ut,j,null):e.texImage2D(et,ht,Q,C,J,0,ut,j,null)}e.bindFramebuffer(n.FRAMEBUFFER,b),it(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,et,Rt.__webglTexture,0,$t(y)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,et,Rt.__webglTexture,ht),e.bindFramebuffer(n.FRAMEBUFFER,null)}function at(b,y,U){if(n.bindRenderbuffer(n.RENDERBUFFER,b),y.depthBuffer){let nt=y.depthTexture,et=nt&&nt.isDepthTexture?nt.type:null,ht=_(y.stencilBuffer,et),ut=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;it(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$t(y),ht,y.width,y.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,$t(y),ht,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,ht,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,b)}else{let nt=y.textures;for(let et=0;et<nt.length;et++){let ht=nt[et],ut=r.convert(ht.format,ht.colorSpace),j=r.convert(ht.type),Q=A(ht.internalFormat,ut,j,ht.normalized,ht.colorSpace);it(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$t(y),Q,y.width,y.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,$t(y),Q,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Q,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function K(b,y,U){let nt=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,b),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=i.get(y.depthTexture);et.__renderTarget=y;let ht=nt?y.depthTexture.image[0]:y.depthTexture.image;(!et.__webglTexture||ht.width!==y.width||ht.height!==y.height)&&(ht.width=y.width,ht.height=y.height,y.depthTexture.needsUpdate=!0),nt?_t(y.depthTexture,0):gt(y.depthTexture,0);let ut=et.__webglTexture,j=$t(y),Q=nt?n.TEXTURE_CUBE_MAP_POSITIVE_X+U:n.TEXTURE_2D,dt=y.depthTexture.format===ri?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===ei)it(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,dt,Q,ut,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,dt,Q,ut,0);else if(y.depthTexture.format===ri)it(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,dt,Q,ut,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,dt,Q,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Tt(b){let y=i.get(b),U=b.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==b.depthTexture){let nt=b.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),nt){let et=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,nt.removeEventListener("dispose",et)};nt.addEventListener("dispose",et),y.__depthDisposeCallback=et}y.__boundDepthTexture=nt}if(b.depthTexture&&!y.__autoAllocateDepthBuffer)if(U)for(let nt=0;nt<6;nt++)K(y.__webglFramebuffer[nt],b,nt);else b.texture.mipmaps.length>0?K(y.__webglFramebuffer[0],b,0):K(y.__webglFramebuffer,b,0);else if(U){y.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[nt]),y.__webglDepthbuffer[nt]===void 0)y.__webglDepthbuffer[nt]=n.createRenderbuffer(),at(y.__webglDepthbuffer[nt],b,!1);else{let et=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=y.__webglDepthbuffer[nt];n.bindRenderbuffer(n.RENDERBUFFER,ht),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,ht)}}else if(b.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),at(y.__webglDepthbuffer,b,!1);else{let et=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ht),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,ht)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ot(b,y,U){let nt=i.get(b);y!==void 0&&he(nt.__webglFramebuffer,b,b.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),U!==void 0&&Tt(b)}function Vt(b){let y=b.texture,U=i.get(b),nt=i.get(y);b.addEventListener("dispose",O),I(b);let et=b.textures,ht=b.isWebGLCubeRenderTarget===!0,ut=et.length>1;if(ut||(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=y.version,a.memory.textures++),ht){U.__webglFramebuffer=[];for(let j=0;j<6;j++)if(y.mipmaps.length>0){U.__webglFramebuffer[j]=[];for(let Q=0;Q<y.mipmaps.length;Q++)U.__webglFramebuffer[j][Q]=n.createFramebuffer()}else U.__webglFramebuffer[j]=n.createFramebuffer()}else{if(y.mipmaps.length>0){U.__webglFramebuffer=[];for(let j=0;j<y.mipmaps.length;j++)U.__webglFramebuffer[j]=n.createFramebuffer()}else U.__webglFramebuffer=n.createFramebuffer();if(ut)for(let j=0,Q=et.length;j<Q;j++){let dt=i.get(et[j]);dt.__webglTexture===void 0&&(dt.__webglTexture=n.createTexture(),a.memory.textures++)}if(b.samples>0&&it(b)===!1){U.__webglMultisampledFramebuffer=n.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let j=0;j<et.length;j++){let Q=et[j];U.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,U.__webglColorRenderbuffer[j]);let dt=r.convert(Q.format,Q.colorSpace),Rt=r.convert(Q.type),C=A(Q.internalFormat,dt,Rt,Q.normalized,Q.colorSpace,b.isXRRenderTarget===!0),J=$t(b);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,C,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,U.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),b.depthBuffer&&(U.__webglDepthRenderbuffer=n.createRenderbuffer(),at(U.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ht){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),Et(n.TEXTURE_CUBE_MAP,y);for(let j=0;j<6;j++)if(y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)he(U.__webglFramebuffer[j][Q],b,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else he(U.__webglFramebuffer[j],b,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);T(y)?w(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let j=0,Q=et.length;j<Q;j++){let dt=et[j],Rt=i.get(dt),C=n.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(C=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(C,Rt.__webglTexture),Et(C,dt),he(U.__webglFramebuffer,b,dt,n.COLOR_ATTACHMENT0+j,C,0),T(dt)&&w(C)}e.unbindTexture()}else{let j=n.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(j=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(j,nt.__webglTexture),Et(j,y),y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)he(U.__webglFramebuffer[Q],b,y,n.COLOR_ATTACHMENT0,j,Q);else he(U.__webglFramebuffer,b,y,n.COLOR_ATTACHMENT0,j,0);T(y)?w(j):y.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}b.depthBuffer&&Tt(b)}function P(b){let y=b.textures;for(let U=0,nt=y.length;U<nt;U++){let et=y[U];if(T(et)&&et.mipmapsAutoUpdate===!0){let ht=E(b),ut=i.get(et).__webglTexture;e.bindTexture(ht,ut),w(ht),e.unbindTexture()}}}let ae=[];function Jt(b){if(b.samples>0){if(it(b)===!1){let y=b.textures,U=b.width,nt=b.height,et=n.COLOR_BUFFER_BIT,ht=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=i.get(b),j=y.length>1;if(j)for(let dt=0;dt<y.length;dt++)e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let dt=0;dt<y.length;dt++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ut.__webglColorRenderbuffer[dt]);let Rt=i.get(y[dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Rt,0)}n.blitFramebuffer(0,0,U,nt,0,0,U,nt,et,n.NEAREST),c===!0&&(ae.length=0,ae.push(n.COLOR_ATTACHMENT0+dt),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&ae.push(ht),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ae))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let dt=0;dt<y.length;dt++){e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,ut.__webglColorRenderbuffer[dt]);let Rt=i.get(y[dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,Rt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&c){let y=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function $t(b){return Math.min(s.maxSamples,b.samples)}function it(b){let y=i.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function re(b){let y=a.render.frame;h.get(b)!==y&&(h.set(b,y),b.update())}function wt(b,y){let U=b.colorSpace,nt=b.format,et=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||U!==ba&&U!==Ri&&(ce.getTransfer(U)===_e?(nt!==Hn||et!==Mn)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",U)),y}function Ut(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=te,this.resetTextureUnits=q,this.getTextureUnits=lt,this.setTextureUnits=St,this.setTexture2D=gt,this.setTexture2DArray=At,this.setTexture3D=Ft,this.setTextureCube=_t,this.rebindTextures=Ot,this.setupRenderTarget=Vt,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=he,this.useMultisampledRTT=it,this.dispose=W}function Yy(n,t){function e(i,s=Ri){let r,a=ce.getTransfer(s);if(i===Mn)return n.UNSIGNED_BYTE;if(i===Hc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Wc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Wu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===$u)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Vu)return n.BYTE;if(i===Hu)return n.SHORT;if(i===Ar)return n.UNSIGNED_SHORT;if(i===Vc)return n.INT;if(i===Gn)return n.UNSIGNED_INT;if(i===Pn)return n.FLOAT;if(i===Vn)return n.HALF_FLOAT;if(i===Xu)return n.ALPHA;if(i===qu)return n.RGB;if(i===Hn)return n.RGBA;if(i===ei)return n.DEPTH_COMPONENT;if(i===ri)return n.DEPTH_STENCIL;if(i===Yu)return n.RED;if(i===$c)return n.RED_INTEGER;if(i===Yi)return n.RG;if(i===Xc)return n.RG_INTEGER;if(i===qc)return n.RGBA_INTEGER;if(i===$a||i===Xa||i===qa||i===Ya)if(a===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===$a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===$a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Yc||i===Jc||i===Kc||i===Zc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Yc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Jc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Kc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Zc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===jc||i===Qc||i===tl||i===el||i===nl||i===Ja||i===il)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===jc||i===Qc)return a===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===tl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===el)return r.COMPRESSED_R11_EAC;if(i===nl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ja)return r.COMPRESSED_RG11_EAC;if(i===il)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===sl||i===rl||i===al||i===ol||i===cl||i===ll||i===hl||i===ul||i===dl||i===fl||i===pl||i===ml||i===gl||i===_l)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===sl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===rl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===al)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ol)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===cl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ll)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===hl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ul)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===dl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===fl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===pl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ml)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===gl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_l)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===xl||i===yl||i===vl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===xl)return a===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ml||i===Sl||i===Ka||i===bl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ml)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Sl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ka)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ts?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Jy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ky=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,y0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Oa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new tn({vertexShader:Jy,fragmentShader:Ky,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ke(new Ti(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},v0=class extends ni{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new y0,g={},S=e.getContextAttributes(),T=null,w=null,E=[],A=[],_=new Kt,v=null,I=null,R=new je;R.viewport=new we;let N=new je;N.viewport=new we;let O=[R,N],L=new kc,B=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let gt=E[Y];return gt===void 0&&(gt=new fr,E[Y]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(Y){let gt=E[Y];return gt===void 0&&(gt=new fr,E[Y]=gt),gt.getGripSpace()},this.getHand=function(Y){let gt=E[Y];return gt===void 0&&(gt=new fr,E[Y]=gt),gt.getHandSpace()};function Z(Y){let gt=A.indexOf(Y.inputSource);if(gt===-1)return;let At=E[gt];At!==void 0&&(At.update(Y.inputSource,Y.frame,l||a),At.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",tt);for(let Y=0;Y<E.length;Y++){let gt=A[Y];gt!==null&&(A[Y]=null,E[Y].disconnect(gt))}B=null,W=null,m.reset();for(let Y in g)delete g[Y];if(t.setRenderTarget(T),f=null,d=null,u=null,s=null,w=null,te.stop(),i.isPresenting=!1,t.setPixelRatio(v),t.setSize(_.width,_.height,!1),I!==null){let Y=I.camera;Y.fov=I.fov,Y.zoom=I.zoom,Y.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",z),s.addEventListener("inputsourceschange",tt),S.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Ft=null,_t=null;S.depth&&(_t=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=S.stencil?ri:ei,Ft=S.stencil?Ts:Gn);let H={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(H),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new yn(d.textureWidth,d.textureHeight,{format:Hn,type:Mn,depthTexture:new wi(d.textureWidth,d.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let At={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new yn(f.framebufferWidth,f.framebufferHeight,{format:Hn,type:Mn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),te.setContext(s),te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function tt(Y){for(let gt=0;gt<Y.removed.length;gt++){let At=Y.removed[gt],Ft=A.indexOf(At);Ft>=0&&(A[Ft]=null,E[Ft].disconnect(At))}for(let gt=0;gt<Y.added.length;gt++){let At=Y.added[gt],Ft=A.indexOf(At);if(Ft===-1){for(let H=0;H<E.length;H++)if(H>=A.length){A.push(At),Ft=H;break}else if(A[H]===null){A[H]=At,Ft=H;break}if(Ft===-1)break}let _t=E[Ft];_t&&_t.connect(At)}}function X(Y,gt){gt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(gt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let gt=Y.near,At=Y.far;m.texture!==null&&(m.depthNear>0&&(gt=m.depthNear),m.depthFar>0&&(At=m.depthFar)),L.near=N.near=R.near=gt,L.far=N.far=R.far=At,(B!==L.near||W!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),B=L.near,W=L.far),L.layers.mask=Y.layers.mask|6,R.layers.mask=L.layers.mask&-5,N.layers.mask=L.layers.mask&-3;let Ft=Y.parent,_t=L.cameras;X(L,Ft);for(let H=0;H<_t.length;H++)X(_t[H],Ft);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&Y.isPerspectiveCamera&&(I={camera:Y,fov:Y.fov,zoom:Y.zoom}),q(Y,L,Ft)};function q(Y,gt,At){At===null?Y.matrix.copy(gt.matrixWorld):(Y.matrix.copy(At.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(gt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(gt.projectionMatrix),Y.projectionMatrixInverse.copy(gt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=xc*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(Y){return g[Y]};let lt=null;function St(Y,gt){if(h=gt.getViewerPose(l||a),p=gt,h!==null){let At=h.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let Ft=!1;At.length!==L.cameras.length&&(L.cameras.length=0,Ft=!0);for(let Gt=0;Gt<At.length;Gt++){let Et=At[Gt],kt=null;if(f!==null)kt=f.getViewport(Et);else{let Yt=u.getViewSubImage(d,Et);kt=Yt.viewport,Gt===0&&(t.setRenderTargetTextures(w,Yt.colorTexture,Yt.depthStencilTexture),t.setRenderTarget(w))}let Dt=O[Gt];Dt===void 0&&(Dt=new je,Dt.layers.enable(Gt),Dt.viewport=new we,O[Gt]=Dt),Dt.matrix.fromArray(Et.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(Et.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(kt.x,kt.y,kt.width,kt.height),Gt===0&&(L.matrix.copy(Dt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ft===!0&&L.cameras.push(Dt)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let Gt=u.getDepthInformation(At[0]);Gt&&Gt.isValid&&Gt.texture&&m.init(Gt,s.renderState)}if(_t&&_t.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let Gt=0;Gt<At.length;Gt++){let Et=At[Gt].camera;if(Et){let kt=g[Et];kt||(kt=new Oa,g[Et]=kt);let Dt=u.getCameraImage(Et);kt.sourceTexture=Dt}}}}for(let At=0;At<E.length;At++){let Ft=A[At],_t=E[At];Ft!==null&&_t!==void 0&&_t.update(Ft,gt,l||a)}lt&&lt(Y,gt),gt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:gt}),p=null}let te=new Hp;te.setAnimationLoop(St),this.setAnimationLoop=function(Y){lt=Y},this.dispose=function(){}}},Zy=new ve,Qp=new Zt;Qp.set(-1,0,0,0,1,0,0,0,1);function jy(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,e0(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,S,T,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,w)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,S,T):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===hn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===hn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let S=t.get(g),T=S.envMap,w=S.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(Zy.makeRotationFromEuler(w)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Qp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,S,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*S,m.scale.value=T*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,S){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===hn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let S=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Qy(n,t,e,i){let s={},r={};function a(S,T){let w=T.program;i.uniformBlockBinding(S,w,s[S.id])}function o(S,T){let w=s[S.id];w===void 0&&(p(S),w=c(S),s[S.id]=w,S.addEventListener("dispose",m));let E=T.program;i.updateUBOMapping(S,E);let A=t.render.frame;r[S.id]!==A&&(l(S),r[S.id]=A)}function c(S){let T=n.createBuffer(),w=S.__size,E=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,w,E),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function l(S){let T=s[S.id],w=S.uniforms,E=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let A=0,_=w.length;A<_;A++){let v=w[A];if(Array.isArray(v))for(let I=0,R=v.length;I<R;I++)h(v[I],A,I,E);else h(v,A,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(S,T,w,E){if(d(S,T,w,E)===!0){let A=S.__offset,_=S.value;if(Array.isArray(_)){let v=0;for(let I=0;I<_.length;I++){let R=_[I],N=x(R,!0);u(R,S.__data,v),v+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,S.__data)}}function u(S,T,w){typeof S=="number"||typeof S=="boolean"?T[w]=S:S.isMatrix3?(T[w]=S.elements[0],T[w+1]=S.elements[1],T[w+2]=S.elements[2],T[w+3]=0,T[w+4]=S.elements[3],T[w+5]=S.elements[4],T[w+6]=S.elements[5],T[w+7]=0,T[w+8]=S.elements[6],T[w+9]=S.elements[7],T[w+10]=S.elements[8],T[w+11]=0):ArrayBuffer.isView(S)?T.set(S.subarray(0,T.length-w),w):S.toArray(T,w)}function d(S,T,w,E){let A=S.value,_=T+"_"+w;if(Array.isArray(A)){E[_]===void 0&&(E[_]=[]);let v=E[_],I=!1;for(let R=0;R<A.length;R++)f(A[R],v,R)===!0&&(I=!0);return I}return f(A,E,_)}function f(S,T,w){if(T[w]===void 0)return typeof S=="number"||typeof S=="boolean"?T[w]=S:ArrayBuffer.isView(S)?T[w]=S.slice():T[w]=S.clone(),!0;{let E=T[w];if(typeof S=="number"||typeof S=="boolean"){if(E!==S)return T[w]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(E.equals(S)===!1)return E.copy(S),!0}}return!1}function p(S){let T=S.uniforms,w=0,E=16;for(let _=0,v=T.length;_<v;_++){let I=Array.isArray(T[_])?T[_]:[T[_]];for(let R=0,N=I.length;R<N;R++){let O=I[R],L=Array.isArray(O.value)?O.value:[O.value],B=Array.isArray(T[_])||Array.isArray(O.value),W=w;for(let z=0,tt=L.length;z<tt;z++){let X=L[z],q=x(X,B),lt=w%E,St=lt%q.boundary,te=lt+St;w+=St,te!==0&&E-te<q.storage&&(w+=E-te),z===0&&(W=w),w+=q.storage}let Z=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new Z((w-W)/Float32Array.BYTES_PER_ELEMENT),O.__offset=W}}let A=w%E;return A>0&&(w+=E-A),S.__size=w,S.__cache={},this}function x(S,T){let w={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(w.boundary=4,w.storage=4):S.isVector2?(w.boundary=8,w.storage=8):S.isVector3||S.isColor?(w.boundary=16,w.storage=12):S.isVector4?(w.boundary=16,w.storage=16):S.isMatrix3?(w.boundary=16,w.storage=48):S.isMatrix4?(w.boundary=16,w.storage=64):S.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(w.boundary=16,w.storage=S.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",S),T===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(S){let T=S.target;T.removeEventListener("dispose",m),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:g}}var tv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ai=null;function ev(){return ai===null&&(ai=new vs(tv,16,16,Yi,Vn),ai.name="DFG_LUT",ai.minFilter=ln,ai.magFilter=ln,ai.wrapS=jn,ai.wrapT=jn,ai.generateMipmaps=!1,ai.needsUpdate=!0),ai}var Il=class{constructor(t={}){let{canvas:e=up(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Mn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=f,m=new Set([qc,Xc,$c]),g=new Set([Mn,Gn,Ar,Ts,Hc,Wc]),S=new Uint32Array(4),T=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,A=null,_=[],v=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,O=null,L=null,B=null,W=null;this._outputColorSpace=cn;let Z=0,z=0,tt=null,X=-1,q=null,lt=new we,St=new we,te=null,Y=new ue(0),gt=0,At=e.width,Ft=e.height,_t=1,H=null,fe=null,Gt=new we(0,0,At,Ft),Et=new we(0,0,At,Ft),kt=!1,Dt=new Ms,Yt=new bc,Qt=!1,Pe=!1,he=new ve,at=new V,K=new we,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ot=!1;function Vt(){return tt===null?_t:1}let P=i;function ae(M,D){return e.getContext(M,D)}let Jt,$t,it,re,wt,Ut,b,y,U,nt,et,ht,ut,j,Q,dt,Rt,C,J,st,ct,xt,yt;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ee,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),P===null){let D="webgl2";if(P=ae(D,M),P===null)throw ae(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(M){throw e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Ht("WebGLRenderer: "+M.message),M}function Wt(){Jt=new d3(P),Jt.init(),ct=new Yy(P,Jt),$t=new e3(P,Jt,t,ct),it=new Xy(P,Jt),$t.reversedDepthBuffer&&d&&it.buffers.depth.setReversed(!0),L=P.createFramebuffer(),B=P.createFramebuffer(),W=P.createFramebuffer(),re=new m3(P),wt=new Dy,Ut=new qy(P,Jt,it,wt,$t,ct,re),b=new u3(R),y=new p2(P),xt=new Qx(P,y),U=new f3(P,y,re,xt),nt=new _3(P,U,y,xt,re),C=new g3(P,$t,Ut),Q=new n3(wt),et=new Iy(R,b,Jt,$t,xt,Q),ht=new jy(R,wt),ut=new Ny,j=new zy(Jt),Rt=new jx(R,b,it,nt,p,c),dt=new $y(R,nt,$t),yt=new Qy(P,re,$t,it),J=new t3(P,Jt,re),st=new p3(P,Jt,re),re.programs=et.programs,R.capabilities=$t,R.extensions=Jt,R.properties=wt,R.renderLists=ut,R.shadowMap=dt,R.state=it,R.info=re}x!==Mn&&(I=new y3(x,e.width,e.height,o,s,r));let rt=new v0(R,P);this.xr=rt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let M=Jt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Jt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(M){M===void 0||M===_t||(_t=M,this.setSize(At,Ft,!1))},this.getSize=function(M){return M.set(At,Ft)},this.setSize=function(M,D,$=!0){if(rt.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}At=M,Ft=D,e.width=Math.floor(M*_t),e.height=Math.floor(D*_t),$===!0&&(e.style.width=M+"px",e.style.height=D+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,M,D)},this.getDrawingBufferSize=function(M){return M.set(At*_t,Ft*_t).floor()},this.setDrawingBufferSize=function(M,D,$){At=M,Ft=D,_t=$,e.width=Math.floor(M*$),e.height=Math.floor(D*$),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,M,D)},this.setEffects=function(M){if(x===Mn){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let D=0;D<M.length;D++)if(M[D].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(lt)},this.getViewport=function(M){return M.copy(Gt)},this.setViewport=function(M,D,$,k){M.isVector4?Gt.set(M.x,M.y,M.z,M.w):Gt.set(M,D,$,k),it.viewport(lt.copy(Gt).multiplyScalar(Vt()).round())},this.getScissor=function(M){return M.copy(Et)},this.setScissor=function(M,D,$,k){M.isVector4?Et.set(M.x,M.y,M.z,M.w):Et.set(M,D,$,k),it.scissor(St.copy(Et).multiplyScalar(Vt()).round())},this.getScissorTest=function(){return kt},this.setScissorTest=function(M){it.setScissorTest(kt=M)},this.setOpaqueSort=function(M){H=M},this.setTransparentSort=function(M){fe=M},this.getClearColor=function(M){return M.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(M=!0,D=!0,$=!0){let k=0;if(M){let G=!1;if(tt!==null){let pt=tt.texture.format;G=m.has(pt)}if(G){let pt=tt.texture.type,Ct=g.has(pt),mt=Rt.getClearColor(),bt=Rt.getClearAlpha(),zt=mt.r,Xt=mt.g,oe=mt.b;Ct?(S[0]=zt,S[1]=Xt,S[2]=oe,S[3]=bt,P.clearBufferuiv(P.COLOR,0,S)):(T[0]=zt,T[1]=Xt,T[2]=oe,T[3]=bt,P.clearBufferiv(P.COLOR,0,T))}else k|=P.COLOR_BUFFER_BIT}D&&(k|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(k|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&P.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),O=M},this.dispose=function(){e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),I!==null&&I.dispose(),Rt.dispose(),ut.dispose(),j.dispose(),Ut.dispose(),wt.dispose(),b.dispose(),nt.dispose(),U.dispose(),xt.dispose(),yt.dispose(),et.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Vd),rt.removeEventListener("sessionend",Hd),us.stop()};function ee(M){M.preventDefault(),Ta("WebGLRenderer: Context Lost."),N=!0}function Nt(){Ta("WebGLRenderer: Context Restored."),N=!1;let M=re.autoReset,D=dt.enabled,$=dt.autoUpdate,k=dt.needsUpdate,G=dt.type;Wt(),re.autoReset=M,dt.enabled=D,dt.autoUpdate=$,dt.needsUpdate=k,dt.type=G}function vt(M){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ne(M){let D=M.target;D.removeEventListener("dispose",ne),Ue(D)}function Ue(M){Un(M),wt.remove(M)}function Un(M){let D=wt.get(M).programs;D!==void 0&&(D.forEach(function($){et.releaseProgram($)}),(M.isShaderMaterial||M.isNodeMaterial)&&et.releaseShaderCache(M))}this.renderBufferDirect=function(M,D,$,k,G,pt){D===null&&(D=Tt);let Ct=G.isMesh&&G.matrixWorld.determinantAffine()<0,mt=xg(M,D,$,k,G);it.setMaterial(k,Ct);let bt=$.index,zt=1;if(k.wireframe===!0){if(bt=U.getWireframeAttribute($),bt===void 0)return;zt=2}let Xt=$.drawRange,oe=$.attributes.position,Lt=Xt.start*zt,se=(Xt.start+Xt.count)*zt;pt!==null&&(Lt=Math.max(Lt,pt.start*zt),se=Math.min(se,(pt.start+pt.count)*zt)),bt!==null?(Lt=Math.max(Lt,0),se=Math.min(se,bt.count)):oe!=null&&(Lt=Math.max(Lt,0),se=Math.min(se,oe.count));let Le=se-Lt;if(Le<0||Le===1/0)return;xt.setup(G,k,mt,$,bt);let Me,ye=J;if(bt!==null&&(Me=y.get(bt),ye=st,ye.setIndex(Me)),G.isMesh)k.wireframe===!0?(it.setLineWidth(k.wireframeLinewidth*Vt()),ye.setMode(P.LINES)):ye.setMode(P.TRIANGLES);else if(G.isLine){let Ye=k.linewidth;Ye===void 0&&(Ye=1),it.setLineWidth(Ye*Vt()),G.isLineSegments?ye.setMode(P.LINES):G.isLineLoop?ye.setMode(P.LINE_LOOP):ye.setMode(P.LINE_STRIP)}else G.isPoints?ye.setMode(P.POINTS):G.isSprite&&ye.setMode(P.TRIANGLES);if(G.isBatchedMesh)if(Jt.get("WEBGL_multi_draw"))ye.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Ye=G._multiDrawStarts,Pt=G._multiDrawCounts,an=G._multiDrawCount,ge=bt?y.get(bt).bytesPerElement:1,ds=wt.get(k).currentProgram.getUniforms();for(let Je=0;Je<an;Je++)ds.setValue(P,"_gl_DrawID",Je),ye.render(Ye[Je]/ge,Pt[Je])}else if(G.isInstancedMesh)ye.renderInstances(Lt,Le,G.count);else if($.isInstancedBufferGeometry){let Ye=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Pt=Math.min($.instanceCount,Ye);ye.renderInstances(Lt,Le,Pt)}else ye.render(Lt,Le)};function Gd(M,D,$,k){O!==null&&M.isNodeMaterial&&O.setObject(k,M),Qt===!0&&Q.setState(M,$,!1),M.transparent===!0&&M.side===ii&&M.forceSinglePass===!1?(M.side=hn,M.needsUpdate=!0,pa(M,D,k),M.side=Xi,M.needsUpdate=!0,pa(M,D,k),M.side=ii):pa(M,D,k)}this.compile=function(M,D,$=null){$===null&&($=M),O!==null&&O.renderStart(M,D,$),A=j.get($),A.init(D),v.push(A),$.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(A.pushLight(G),G.castShadow&&A.pushShadow(G))}),M!==$&&M.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(A.pushLight(G),G.castShadow&&A.pushShadow(G))}),A.setupLights(),O!==null&&O.updateLights(A.state.lightsArray),Pe=this.localClippingEnabled,Qt=Q.init(this.clippingPlanes,Pe),Qt===!0&&Q.setGlobalState(this.clippingPlanes,D),O!==null&&dt.render(A.state.shadowsArray,$,D);let k=new Set;return M.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let pt=G.material;if(pt)if(Array.isArray(pt))for(let Ct=0;Ct<pt.length;Ct++){let mt=pt[Ct];Gd(mt,$,D,G),k.add(mt)}else Gd(pt,$,D,G),k.add(pt)}),A=v.pop(),O!==null&&O.renderEnd(),k},this.compileAsync=function(M,D,$=null){let k=this.compile(M,D,$);return new Promise(G=>{function pt(){if(k.forEach(function(Ct){let bt=wt.get(Ct).currentProgram;(bt===void 0||bt.isReady())&&k.delete(Ct)}),k.size===0){G(M);return}setTimeout(pt,10)}Jt.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Xh=null;function gg(M){Xh&&Xh(M)}function Vd(){us.stop()}function Hd(){us.start()}let us=new Hp;us.setAnimationLoop(gg),typeof self<"u"&&us.setContext(self),this.setAnimationLoop=function(M){Xh=M,rt.setAnimationLoop(M),M===null?us.stop():us.start()},rt.addEventListener("sessionstart",Vd),rt.addEventListener("sessionend",Hd),this.render=function(M,D){if(D!==void 0&&D.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;O!==null&&O.renderStart(M,D);let $=rt.enabled===!0&&rt.isPresenting===!0,k=I!==null&&(tt===null||$)&&I.begin(R,tt);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(D),D=rt.getCamera()),M.isScene===!0&&M.onBeforeRender(R,M,D,tt),A=j.get(M,v.length),A.init(D),A.state.textureUnits=Ut.getTextureUnits(),v.push(A),he.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Yt.setFromArrayCamera(D):Dt.setFromProjectionMatrix(he,En,D.reversedDepth),Pe=this.localClippingEnabled,Qt=Q.init(this.clippingPlanes,Pe),E=ut.get(M,_.length),E.init(),_.push(E),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let Ct=R.xr.getDepthSensingMesh();Ct!==null&&qh(Ct,D,-1/0,R.sortObjects)}qh(M,D,0,R.sortObjects),E.finish(),O!==null&&O.updateLights(A.state.lightsArray),R.sortObjects===!0&&E.sort(H,fe),Ot=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Ot&&Rt.addToRenderList(E,M),this.info.autoReset===!0&&this.info.reset(),Qt===!0&&Q.beginShadows();let G=A.state.shadowsArray;if(dt.render(G,M,D),Qt===!0&&Q.endShadows(),(k&&I.hasRenderPass())===!1){let Ct=E.opaque,mt=E.transmissive;if(A.setupLights(),D.isArrayCamera){let bt=D.cameras;if(mt.length>0)for(let zt=0,Xt=bt.length;zt<Xt;zt++){let oe=bt[zt];$d(Ct,mt,M,oe)}Ot&&Rt.render(M);for(let zt=0,Xt=bt.length;zt<Xt;zt++){let oe=bt[zt];Wd(E,M,oe,oe.viewport)}}else mt.length>0&&$d(Ct,mt,M,D),Ot&&Rt.render(M),Wd(E,M,D)}tt!==null&&z===0&&(Ut.updateMultisampleRenderTarget(tt),Ut.updateRenderTargetMipmap(tt)),k&&I.end(R),M.isScene===!0&&M.onAfterRender(R,M,D),xt.resetDefaultState(),X=-1,q=null,v.pop(),v.length>0?(A=v[v.length-1],Ut.setTextureUnits(A.state.textureUnits),Qt===!0&&Q.setGlobalState(R.clippingPlanes,A.state.camera)):A=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,O!==null&&O.renderEnd()};function qh(M,D,$,k){if(M.visible===!1)return;if(M.layers.test(D.layers)){if(M.isGroup)$=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(D);else if(M.isLight)A.pushLight(M),M.castShadow&&A.pushShadow(M);else if(M.isSprite){let Ct=D.isArrayCamera?Yt:Dt;if(!M.frustumCulled||M.intersectsFrustum(Ct)){k&&K.setFromMatrixPosition(M.matrixWorld).applyMatrix4(he);let mt=nt.update(M),bt=M.material;bt.visible&&E.push(M,mt,bt,$,K.z,null,D)}}else if(M.isMesh||M.isLine||M.isPoints){let Ct=D.isArrayCamera?Yt:Dt;if(!M.frustumCulled||M.intersectsFrustum(Ct)){let mt=nt.update(M),bt=M.material;if(k&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),K.copy(M.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),K.copy(mt.boundingSphere.center)),K.applyMatrix4(M.matrixWorld).applyMatrix4(he)),Array.isArray(bt)){let zt=mt.groups;for(let Xt=0,oe=zt.length;Xt<oe;Xt++){let Lt=zt[Xt],se=bt[Lt.materialIndex];se&&se.visible&&E.push(M,mt,se,$,K.z,Lt,D)}}else bt.visible&&E.push(M,mt,bt,$,K.z,null,D)}}}let pt=M.children;for(let Ct=0,mt=pt.length;Ct<mt;Ct++)qh(pt[Ct],D,$,k)}function Wd(M,D,$,k){let{opaque:G,transmissive:pt,transparent:Ct}=M;A.setupLightsView($),Qt===!0&&Q.setGlobalState(R.clippingPlanes,$),k&&it.viewport(lt.copy(k)),G.length>0&&Eo(G,D,$),pt.length>0&&Eo(pt,D,$),Ct.length>0&&Eo(Ct,D,$),it.buffers.depth.setTest(!0),it.buffers.depth.setMask(!0),it.buffers.color.setMask(!0),it.setPolygonOffset(!1)}function $d(M,D,$,k){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[k.id]===void 0){let Lt=Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[k.id]=new yn(1,1,{generateMipmaps:!0,type:Lt?Vn:Mn,minFilter:ws,samples:Math.max(4,$t.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let pt=A.state.transmissionRenderTarget[k.id],Ct=k.viewport||lt;pt.setSize(Ct.z*R.transmissionResolutionScale,Ct.w*R.transmissionResolutionScale);let mt=R.getRenderTarget(),bt=R.getActiveCubeFace(),zt=R.getActiveMipmapLevel();R.setRenderTarget(pt),R.getClearColor(Y),gt=R.getClearAlpha(),gt<1&&R.setClearColor(16777215,.5),R.clear(),Ot&&Rt.render($);let Xt=R.toneMapping;R.toneMapping=si;let oe=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),A.setupLightsView(k),Qt===!0&&Q.setGlobalState(R.clippingPlanes,k),Eo(M,$,k),Ut.updateMultisampleRenderTarget(pt),Ut.updateRenderTargetMipmap(pt),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let se=0,Le=D.length;se<Le;se++){let Me=D[se],{object:ye,geometry:Ye,material:Pt,group:an}=Me;if(Pt.side===ii&&ye.layers.test(k.layers)){let ge=Pt.side;Pt.side=hn,Pt.needsUpdate=!0,Xd(ye,$,k,Ye,Pt,an),Pt.side=ge,Pt.needsUpdate=!0,Lt=!0}}Lt===!0&&(Ut.updateMultisampleRenderTarget(pt),Ut.updateRenderTargetMipmap(pt))}R.setRenderTarget(mt,bt,zt),R.setClearColor(Y,gt),oe!==void 0&&(k.viewport=oe),R.toneMapping=Xt}function Eo(M,D,$){let k=D.isScene===!0?D.overrideMaterial:null;for(let G=0,pt=M.length;G<pt;G++){let Ct=M[G],{object:mt,geometry:bt,group:zt}=Ct,Xt=Ct.material;Xt.allowOverride===!0&&k!==null&&(Xt=k),mt.layers.test($.layers)&&Xd(mt,D,$,bt,Xt,zt)}}function Xd(M,D,$,k,G,pt){O!==null&&G.isNodeMaterial&&O.setObject(M,G),M.onBeforeRender(R,D,$,k,G,pt),M.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),G.onBeforeRender(R,D,$,k,M,pt),G.transparent===!0&&G.side===ii&&G.forceSinglePass===!1?(G.side=hn,G.needsUpdate=!0,R.renderBufferDirect($,D,k,G,M,pt),G.side=Xi,G.needsUpdate=!0,R.renderBufferDirect($,D,k,G,M,pt),G.side=ii):R.renderBufferDirect($,D,k,G,M,pt),M.onAfterRender(R,D,$,k,G,pt)}function qd(M){let D=0;for(let $ of M)$.texture!==null&&D++;return D}function pa(M,D,$){D.isScene!==!0&&(D=Tt);let k=wt.get(M),G=A.state.lights,pt=A.state.shadowsArray,Ct=G.state.version,mt=et.getParameters(M,G.state,pt,D,$,A.state.lightProbeGridArray),bt=et.getProgramCacheKey(mt),zt=k.programs;k.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?D.environment:null,k.fog=D.fog;let Xt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;k.envMap=b.get(M.envMap||k.environment,Xt),k.envMapRotation=k.environment!==null&&M.envMap===null?D.environmentRotation:M.envMapRotation,zt===void 0&&(M.addEventListener("dispose",ne),zt=new Map,k.programs=zt,k.programVariants=new Map);let oe=zt.get(bt);if(oe!==void 0){if(k.currentProgram===oe&&k.lightsStateVersion===Ct)return Jd(M,mt),oe}else mt.uniforms=et.getUniforms(M),O!==null&&M.isNodeMaterial&&O.build(M,$,mt),M.onBeforeCompile(mt,R),oe=et.acquireProgram(mt,bt),zt.set(bt,oe),k.uniforms=mt.uniforms;let Lt=k.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Lt.clippingPlanes=Q.uniform),Jd(M,mt),k.needsLights=vg(M),k.lightsStateVersion=Ct,k.needsLights&&(Lt.ambientLightColor.value=G.state.ambient,Lt.sunLights.value=G.state.sun,Lt.sunLightShadows.value=G.state.sunShadow,Lt.directionalLights.value=G.state.directional,Lt.directionalLightShadows.value=G.state.directionalShadow,Lt.spotLights.value=G.state.spot,Lt.spotLightShadows.value=G.state.spotShadow,Lt.rectAreaLights.value=G.state.rectArea,Lt.ltc_1.value=G.state.rectAreaLTC1,Lt.ltc_2.value=G.state.rectAreaLTC2,Lt.pointLights.value=G.state.point,Lt.pointLightShadows.value=G.state.pointShadow,Lt.hemisphereLights.value=G.state.hemi,Lt.sunShadowMatrix.value=G.state.sunShadowMatrix,Lt.sunShadowCascade.value=G.state.sunShadowCascade,Lt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Lt.spotLightMatrix.value=G.state.spotLightMatrix,Lt.spotLightMap.value=G.state.spotLightMap,Lt.pointShadowMatrix.value=G.state.pointShadowMatrix),k.numLightProbeGrids=qd(A.state.lightProbeGridArray),k.currentProgram=oe,k.uniformsList=null,oe}function _g(M,D,$,k,G){let pt=wt.get(M),Ct=pt.currentProgram.id+","+k+","+G,mt=pt.programVariants.get(Ct);return mt===void 0?(mt=pa(M,D,$),pt.programVariants.set(Ct,mt)):(pt.currentProgram=mt,pt.uniformsList=null,pt.outputColorSpace=k,pt.toneMapping=G),mt}function Yd(M){if(M.uniformsList===null){let D=M.currentProgram.getUniforms();M.uniformsList=wr.seqWithValue(D.seq,M.uniforms)}return M.uniformsList}function Jd(M,D){let $=wt.get(M);$.outputColorSpace=D.outputColorSpace,$.batching=D.batching,$.batchingColor=D.batchingColor,$.instancing=D.instancing,$.instancingColor=D.instancingColor,$.instancingMorph=D.instancingMorph,$.skinning=D.skinning,$.morphTargets=D.morphTargets,$.morphNormals=D.morphNormals,$.morphColors=D.morphColors,$.morphTargetsCount=D.morphTargetsCount,$.numClippingPlanes=D.numClippingPlanes,$.numIntersection=D.numClipIntersection,$.vertexAlphas=D.vertexAlphas,$.vertexTangents=D.vertexTangents,$.toneMapping=D.toneMapping}function xg(M,D,$,k,G){D.isScene!==!0&&(D=Tt),Ut.resetTextureUnits();let pt=D.fog,Ct=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?D.environment:null,mt=tt===null?R.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:ce.workingColorSpace,bt=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,zt=b.get(k.envMap||Ct,bt),Xt=k.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,oe=!!$.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Lt=!!$.morphAttributes.position,se=!!$.morphAttributes.normal,Le=!!$.morphAttributes.color,Me=si;k.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Me=R.toneMapping);let ye=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ye=ye!==void 0?ye.length:0,Pt=wt.get(k),an=A.state.lights;if(Qt===!0&&(Pe===!0||M!==q)){let be=M===q&&k.id===X;Q.setState(k,M,be)}let ge=!1,ds=!1;k.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==an.state.version||G.isBatchedMesh&&Pt.batching===!1||!G.isBatchedMesh&&Pt.batching===!0||G.isBatchedMesh&&Pt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Pt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Pt.instancing===!1||!G.isInstancedMesh&&Pt.instancing===!0||G.isSkinnedMesh&&Pt.skinning===!1||!G.isSkinnedMesh&&Pt.skinning===!0||G.isInstancedMesh&&Pt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Pt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Pt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Pt.instancingMorph===!1&&G.morphTexture!==null||Pt.envMap!==zt||k.fog===!0&&Pt.fog!==pt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==Q.numPlanes||Pt.numIntersection!==Q.numIntersection)||Pt.vertexAlphas!==Xt||Pt.vertexTangents!==oe||Pt.morphTargets!==Lt||Pt.morphNormals!==se||Pt.morphColors!==Le||Pt.morphTargetsCount!==Ye||Pt.numLightProbeGrids!==qd(A.state.lightProbeGridArray)?ge=!0:(Pt.outputColorSpace!==mt||Pt.toneMapping!==Me)&&(ds=!0):(ge=!0,Pt.__version=k.version);let Je=Pt.currentProgram;(ge===!0||ds===!0)&&(Je=ds===!0?_g(k,D,G,mt,Me):pa(k,D,G),O&&k.isNodeMaterial&&O.onUpdateProgram(k,Je,Pt));let Ro=!1,Fi=!1,fs=!1,me=Je.getUniforms(),He=Pt.uniforms;if(it.useProgram(Je.program)&&(Ro=!0,Fi=!0,fs=!0),k.id!==X&&(X=k.id,Fi=!0),Ro||q!==M){it.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),me.setValue(P,"projectionMatrix",M.projectionMatrix),me.setValue(P,"viewMatrix",M.matrixWorldInverse);let Be=me.map.cameraPosition;Be!==void 0&&Be.setValue(P,at.setFromMatrixPosition(M.matrixWorld)),$t.logarithmicDepthBuffer&&me.setValue(P,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&me.setValue(P,"isOrthographic",M.isOrthographicCamera===!0),q!==M&&(q=M,Fi=!0,fs=!0)}if(Pt.needsLights&&(an.state.sunShadowMap.length>0&&me.setValue(P,"sunShadowMap",an.state.sunShadowMap,Ut),an.state.directionalShadowMap.length>0&&me.setValue(P,"directionalShadowMap",an.state.directionalShadowMap,Ut),an.state.spotShadowMap.length>0&&me.setValue(P,"spotShadowMap",an.state.spotShadowMap,Ut),an.state.pointShadowMap.length>0&&me.setValue(P,"pointShadowMap",an.state.pointShadowMap,Ut)),G.isSkinnedMesh){me.setOptional(P,G,"bindMatrix"),me.setOptional(P,G,"bindMatrixInverse");let be=G.skeleton;be&&(be.boneTexture===null&&be.computeBoneTexture(),me.setValue(P,"boneTexture",be.boneTexture,Ut))}G.isBatchedMesh&&(me.setOptional(P,G,"batchingTexture"),me.setValue(P,"batchingTexture",G._matricesTexture,Ut),me.setOptional(P,G,"batchingIdTexture"),me.setValue(P,"batchingIdTexture",G._indirectTexture,Ut),me.setOptional(P,G,"batchingColorTexture"),G._colorsTexture!==null&&me.setValue(P,"batchingColorTexture",G._colorsTexture,Ut));let Fn=$.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&C.update(G,$,Je),(Fi||Pt.receiveShadow!==G.receiveShadow)&&(Pt.receiveShadow=G.receiveShadow,me.setValue(P,"receiveShadow",G.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&D.environment!==null&&(He.envMapIntensity.value=D.environmentIntensity),He.dfgLUT!==void 0&&(He.dfgLUT.value=ev()),Fi){if(me.setValue(P,"toneMappingExposure",R.toneMappingExposure),Pt.needsLights&&yg(He,fs),pt&&k.fog===!0&&ht.refreshFogUniforms(He,pt),ht.refreshMaterialUniforms(He,k,_t,Ft,A.state.transmissionRenderTarget[M.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let be=w,Be=0;for(let Jn of A.state.lightProbeGridArray)Jn.texture!==null&&(be.textures[Be]=Jn.texture,be.min[Be]=Jn.boundingBox.min,be.max[Be]=Jn.boundingBox.max,be.resolution[Be]=Jn.resolution,be.intensity[Be]=Jn.intensity,Be++);for(let Jn in be)be[Jn].length=Be;He.probesSH.value=be.textures,He.probesMin.value=be.min,He.probesMax.value=be.max,He.probesResolution.value=be.resolution,He.probesIntensity.value=be.intensity}wr.upload(P,Yd(Pt),He,Ut)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(wr.upload(P,Yd(Pt),He,Ut),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&me.setValue(P,"center",G.center),me.setValue(P,"modelViewMatrix",G.modelViewMatrix),me.setValue(P,"normalMatrix",G.normalMatrix),me.setValue(P,"modelMatrix",G.matrixWorld),k.uniformsGroups!==void 0){let be=k.uniformsGroups;for(let Be=0,Jn=be.length;Be<Jn;Be++){let Zd=be[Be];yt.update(Zd,Je),yt.bind(Zd,Je)}}return Je}function yg(M,D){M.ambientLightColor.needsUpdate=D,M.sunLights.needsUpdate=D,M.sunLightShadows.needsUpdate=D,M.directionalLights.needsUpdate=D,M.directionalLightShadows.needsUpdate=D,M.pointLights.needsUpdate=D,M.pointLightShadows.needsUpdate=D,M.spotLights.needsUpdate=D,M.spotLightShadows.needsUpdate=D,M.rectAreaLights.needsUpdate=D,M.hemisphereLights.needsUpdate=D}function vg(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(M,D,$){let k=wt.get(M);k.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),wt.get(M.texture).__webglTexture=D,wt.get(M.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:$,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,D){let $=wt.get(M);$.__webglFramebuffer=D,$.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(M,D=0,$=0){tt=M,Z=D,z=$;let k=null,G=!1,pt=!1;if(M){let mt=wt.get(M);if(mt.__useDefaultFramebuffer!==void 0){it.bindFramebuffer(P.FRAMEBUFFER,mt.__webglFramebuffer),lt.copy(M.viewport),St.copy(M.scissor),te=M.scissorTest,it.viewport(lt),it.scissor(St),it.setScissorTest(te),X=-1;return}else if(mt.__webglFramebuffer===void 0)Ut.setupRenderTarget(M);else if(mt.__hasExternalTextures)Ut.rebindTextures(M,wt.get(M.texture).__webglTexture,wt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Xt=M.depthTexture;if(mt.__boundDepthTexture!==Xt){if(Xt!==null&&wt.has(Xt)&&(M.width!==Xt.image.width||M.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ut.setupDepthRenderbuffer(M)}}let bt=M.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(pt=!0);let zt=wt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(zt[D])?k=zt[D][$]:k=zt[D],G=!0):M.samples>0&&Ut.useMultisampledRTT(M)===!1?k=wt.get(M).__webglMultisampledFramebuffer:Array.isArray(zt)?k=zt[$]:k=zt,lt.copy(M.viewport),St.copy(M.scissor),te=M.scissorTest}else lt.copy(Gt).multiplyScalar(_t).round(),St.copy(Et).multiplyScalar(_t).round(),te=kt;if($!==0&&(k=L),it.bindFramebuffer(P.FRAMEBUFFER,k)&&it.drawBuffers(M,k),it.viewport(lt),it.scissor(St),it.setScissorTest(te),G){let mt=wt.get(M.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+D,mt.__webglTexture,$)}else if(pt){let mt=D;for(let bt=0;bt<M.textures.length;bt++){let zt=wt.get(M.textures[bt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+bt,zt.__webglTexture,$,mt)}}else if(M!==null&&$!==0){let mt=wt.get(M.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,mt.__webglTexture,$)}X=-1};function Kd(M){let D=wt.get(M);return(D.__readFormat!==M.format||D.__readType!==M.type)&&(D.__readFormat=M.format,D.__readType=M.type,D.__formatReadable=$t.textureFormatReadable(M.format),D.__typeReadable=$t.textureTypeReadable(M.type)),D}this.readRenderTargetPixels=function(M,D,$,k,G,pt,Ct,mt=0){if(!(M&&M.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=wt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ct!==void 0&&(bt=bt[Ct]),Array.isArray(bt)&&(bt=bt[0]),bt){let zt=it.getBoundFramebuffer(P.READ_FRAMEBUFFER);it.bindFramebuffer(P.READ_FRAMEBUFFER,bt);try{let Xt=M.textures[mt],oe=Xt.format,Lt=Xt.type;M.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+mt);let se=Kd(Xt);if(se.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(se.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=M.width-k&&$>=0&&$<=M.height-G&&P.readPixels(D,$,k,G,ct.convert(oe),ct.convert(Lt),pt)}finally{it.bindFramebuffer(P.READ_FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(M,D,$,k,G,pt,Ct,mt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=wt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ct!==void 0&&(bt=bt[Ct]),Array.isArray(bt)&&(bt=bt[0]),bt)if(D>=0&&D<=M.width-k&&$>=0&&$<=M.height-G){let zt=it.getBoundFramebuffer(P.READ_FRAMEBUFFER);it.bindFramebuffer(P.READ_FRAMEBUFFER,bt);let Xt=M.textures[mt],oe=Xt.format,Lt=Xt.type;M.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+mt);let se=Kd(Xt);if(se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Le=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Le),P.bufferData(P.PIXEL_PACK_BUFFER,pt.byteLength,P.STREAM_READ),P.readPixels(D,$,k,G,ct.convert(oe),ct.convert(Lt),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),it.bindFramebuffer(P.READ_FRAMEBUFFER,zt);let Me=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await fp(P,Me,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Le),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,pt),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(Le),P.deleteSync(Me),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,D=null,$=0){let k=Math.pow(2,-$),G=Math.floor(M.image.width*k),pt=Math.floor(M.image.height*k),Ct=D!==null?D.x:0,mt=D!==null?D.y:0;Ut.setTexture2D(M,0),it.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,$,0,0,Ct,mt,G,pt),it.unbindTexture()},this.copyTextureToTexture=function(M,D,$=null,k=null,G=0,pt=0){let Ct,mt,bt,zt,Xt,oe,Lt,se,Le,Me=M.isCompressedTexture?M.mipmaps[pt]:M.image;if($!==null)Ct=$.max.x-$.min.x,mt=$.max.y-$.min.y,bt=$.isBox3?$.max.z-$.min.z:1,zt=$.min.x,Xt=$.min.y,oe=$.isBox3?$.min.z:0;else{let me=Math.pow(2,-G);Ct=Math.floor(M.width*me),mt=Math.floor(M.height*me),M.isDataArrayTexture?bt=Me.depth:M.isData3DTexture?bt=Math.floor(Me.depth*me):bt=1,zt=0,Xt=0,oe=0}k!==null?(Lt=k.x,se=k.y,Le=k.z):(Lt=0,se=0,Le=0);let ye=ct.convert(D.format),Ye=ct.convert(D.type),Pt;D.isData3DTexture?(Ut.setTexture3D(D,0),Pt=P.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Ut.setTexture2DArray(D,0),Pt=P.TEXTURE_2D_ARRAY):(Ut.setTexture2D(D,0),Pt=P.TEXTURE_2D),it.activeTexture(P.TEXTURE0),it.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,D.flipY),it.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),it.pixelStorei(P.UNPACK_ALIGNMENT,D.unpackAlignment);let an=it.getParameter(P.UNPACK_ROW_LENGTH),ge=it.getParameter(P.UNPACK_IMAGE_HEIGHT),ds=it.getParameter(P.UNPACK_SKIP_PIXELS),Je=it.getParameter(P.UNPACK_SKIP_ROWS),Ro=it.getParameter(P.UNPACK_SKIP_IMAGES);it.pixelStorei(P.UNPACK_ROW_LENGTH,Me.width),it.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Me.height),it.pixelStorei(P.UNPACK_SKIP_PIXELS,zt),it.pixelStorei(P.UNPACK_SKIP_ROWS,Xt),it.pixelStorei(P.UNPACK_SKIP_IMAGES,oe);let Fi=M.isDataArrayTexture||M.isData3DTexture,fs=D.isDataArrayTexture||D.isData3DTexture;if(M.isDepthTexture){let me=wt.get(M),He=wt.get(D),Fn=wt.get(me.__renderTarget),be=wt.get(He.__renderTarget);it.bindFramebuffer(P.READ_FRAMEBUFFER,Fn.__webglFramebuffer),it.bindFramebuffer(P.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Be=0;Be<bt;Be++)Fi&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,wt.get(M).__webglTexture,G,oe+Be),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,wt.get(D).__webglTexture,pt,Le+Be)),P.blitFramebuffer(zt,Xt,zt+Ct,Xt+mt,Lt,se,Lt+Ct,se+mt,P.DEPTH_BUFFER_BIT,P.NEAREST);it.bindFramebuffer(P.READ_FRAMEBUFFER,null),it.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(G!==0||M.isRenderTargetTexture||wt.has(M)){let me=wt.get(M),He=wt.get(D);it.bindFramebuffer(P.READ_FRAMEBUFFER,B),it.bindFramebuffer(P.DRAW_FRAMEBUFFER,W);for(let Fn=0;Fn<bt;Fn++)Fi?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,me.__webglTexture,G,oe+Fn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,me.__webglTexture,G),fs?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,He.__webglTexture,pt,Le+Fn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,He.__webglTexture,pt),G!==0?P.blitFramebuffer(zt,Xt,zt+Ct,Xt+mt,Lt,se,Lt+Ct,se+mt,P.COLOR_BUFFER_BIT,P.NEAREST):fs?P.copyTexSubImage3D(Pt,pt,Lt,se,Le+Fn,zt,Xt,Ct,mt):P.copyTexSubImage2D(Pt,pt,Lt,se,zt,Xt,Ct,mt);it.bindFramebuffer(P.READ_FRAMEBUFFER,null),it.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else fs?M.isDataTexture||M.isData3DTexture?P.texSubImage3D(Pt,pt,Lt,se,Le,Ct,mt,bt,ye,Ye,Me.data):D.isCompressedArrayTexture?P.compressedTexSubImage3D(Pt,pt,Lt,se,Le,Me.width,Me.height,bt,ye,Me.data):P.texSubImage3D(Pt,pt,Lt,se,Le,Ct,mt,bt,ye,Ye,Me):M.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,pt,Lt,se,Ct,mt,ye,Ye,Me.data):M.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,pt,Lt,se,Me.width,Me.height,ye,Me.data):P.texSubImage2D(P.TEXTURE_2D,pt,Lt,se,Ct,mt,ye,Ye,Me);it.pixelStorei(P.UNPACK_ROW_LENGTH,an),it.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ge),it.pixelStorei(P.UNPACK_SKIP_PIXELS,ds),it.pixelStorei(P.UNPACK_SKIP_ROWS,Je),it.pixelStorei(P.UNPACK_SKIP_IMAGES,Ro),pt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&P.generateMipmap(Pt),it.unbindTexture()},this.initRenderTarget=function(M){wt.get(M).__webglFramebuffer===void 0&&Ut.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ut.setTextureCube(M,0):M.isData3DTexture?Ut.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ut.setTexture2DArray(M,0):Ut.setTexture2D(M,0),it.unbindTexture()},this.resetState=function(){Z=0,z=0,tt=null,it.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};po();var a1=["Pratipada","Dwitiya","Tritiya","Chaturthi","Panchami","Shashthi","Saptami","Ashtami","Navami","Dashami","Ekadashi","Dwadashi","Trayodashi","Chaturdashi"],o1=["\u092A\u094D\u0930\u0924\u093F\u092A\u0926\u093E","\u0926\u094D\u0935\u093F\u0924\u0940\u092F\u093E","\u0924\u0943\u0924\u0940\u092F\u093E","\u091A\u0924\u0941\u0930\u094D\u0925\u0940","\u092A\u0902\u091A\u092E\u0940","\u0937\u0937\u094D\u0920\u0940","\u0938\u092A\u094D\u0924\u092E\u0940","\u0905\u0937\u094D\u091F\u092E\u0940","\u0928\u0935\u092E\u0940","\u0926\u0936\u092E\u0940","\u090F\u0915\u093E\u0926\u0936\u0940","\u0926\u094D\u0935\u093E\u0926\u0936\u0940","\u0924\u094D\u0930\u092F\u094B\u0926\u0936\u0940","\u091A\u0924\u0941\u0930\u094D\u0926\u0936\u0940"],Jr=[...a1,"Purnima",...a1,"Amavasya"],Ni=[...o1,"\u092A\u0942\u0930\u094D\u0923\u093F\u092E\u093E",...o1,"\u0905\u092E\u093E\u0935\u0938\u094D\u092F\u093E"],Kr=["Ashwini","Bharani","Krittika","Rohini","Mrigashira","Ardra","Punarvasu","Pushya","Ashlesha","Magha","Purva Phalguni","Uttara Phalguni","Hasta","Chitra","Swati","Vishakha","Anuradha","Jyeshtha","Mula","Purva Ashadha","Uttara Ashadha","Shravana","Dhanishta","Shatabhisha","Purva Bhadrapada","Uttara Bhadrapada","Revati"],c1=["Sheratan in the Ram","three stars in the Ram","the Pleiades","Aldebaran","the head of Orion","Betelgeuse","Castor and Pollux","the middle of the Crab","the head of the Water Snake","Regulus","the back of the Lion","Denebola","the Crow","Spica","Arcturus","the Scales","the head of the Scorpion","Antares","the tail of the Scorpion","the bow of the Archer","the Archer","Altair","the Dolphin","the Water Bearer","the Square of Pegasus","the Square of Pegasus","the Fishes"],Eh=["Chaitra","Vaishakha","Jyeshtha","Ashadha","Shravana","Bhadrapada","Ashwin","Kartik","Margashirsha","Pausha","Magha","Phalguna"],WM=n=>n+(n>10&&n<14?"th":["th","st","nd","rd"][n%10]||"th"),rd=n=>n===14?"Full Moon day":n===29?"New Moon day":`The ${WM(n%15+1)} day after the ${n<15?"new":"full"} Moon`,ad=[[/^Sankashti|^Sakat/,"Sankashti Chaturthi",n=>`A monthly fast for Ganesha. People eat after they see the Moon${n.moonrise?`, which rises at ${n.moonrise}`:""}.`,1],[/^Karwa Chauth$/,"Karwa Chauth",n=>`Married women fast from sunrise until they see the Moon${n.moonrise?`, which rises at ${n.moonrise}`:""}.`,2],[/^Vinayaka Chaturthi/,"Vinayaka Chaturthi","A monthly day of prayer to Ganesha.",1],[/^Pradosham/,"Pradosh","Prayers to Shiva in the hours after sunset.",1],[/^Masik Shivaratri/,"Masik Shivaratri","The monthly night of Shiva, with a fast and an evening prayer.",1],[/^Nirjala Ekadashi/,"Nirjala Ekadashi","A fast for Vishnu.",1],[/^Devshayani/,"Devshayani Ekadashi","A fast for Vishnu, who goes to sleep for four months in the old story.",1],[/^Devutthana/,"Devutthana Ekadashi","A fast for Vishnu, who wakes from his long sleep in the old story. The wedding season starts.",1],[/^(?!Gauna|Ekadashi).*Ekadashi/,n=>n.replace(/ \(.*/,""),"A fast for Vishnu on the 11th day of the Moon.",1],[/^Lohri/,"Lohri","A bonfire festival from Punjab with songs, sesame sweets and popcorn.",2],[/^Makar Sankranti/,"Makar Sankranti and Pongal","A harvest festival. It follows the Sun and not the Moon, so the date hardly moves.",2],[/^Mauni Amavasya/,"Mauni Amavasya","A day of silence and of bathing in holy rivers.",1],[/^Vasant Panchami/,"Vasant Panchami","Spring arrives. People wear yellow and pray to Saraswati.",2],[/^Thai Pusam/,"Thai Pusam","A festival for Murugan.",2],[/^Maha Shivaratri/,"Maha Shivaratri","The great night of Shiva. People fast and stay awake all night.",2],[/^Holika Dahan/,"Holika Dahan","Bonfires on the evening before Holi.",2],[/^Holi \(/,"Holi","The festival of colours.",2],[/^Ugadi/,"Ugadi and Gudi Padwa","New Year in several parts of India.",2],[/^Chaitra Navratri Ghata/,"Chaitra Navratri begins","Nine nights for the goddess Durga in spring.",2],[/^Tamil Puthandu/,"Puthandu","The Tamil New Year.",2],[/^Vaisakhi/,"Vaisakhi","New Year and harvest festival in Punjab.",2],[/^Vishu/,"Vishu","New Year in Kerala.",2],[/^Rama Navami/,"Rama Navami","The birthday of Rama.",2],[/^Hanuman Jayanti/,"Hanuman Jayanti","The birthday of Hanuman.",2],[/^Akshaya Tritiya/,"Akshaya Tritiya","A day for new beginnings, giving and buying gold.",2],[/^Buddha Purnima/,"Buddha Purnima","The birth and the enlightenment of the Buddha.",2],[/^Vat Savitri/,"Vat Savitri","Married women fast and walk around a banyan tree.",1],[/^Jagannath/,"Rath Yatra","The chariot festival of Jagannath.",2],[/^Guru Purnima/,"Guru Purnima","A day to thank your teachers.",2],[/^Nag Panchami/,"Nag Panchami","Prayers to snakes, with milk and flowers.",1],[/^Hariyali Teej/,"Hariyali Teej","A festival of the rains with swings and songs.",1],[/^Raksha Bandhan/,"Raksha Bandhan","Sisters tie a rakhi on the wrist of their brothers.",2],[/^Krishna Janmashtami/,"Janmashtami","The birthday of Krishna, celebrated at midnight.",2],[/^Hartalika Teej/,"Hartalika Teej","A fast for Shiva and Parvati.",1],[/^Ganesh Chaturthi$/,"Ganesh Chaturthi","The birthday of Ganesha. Ten days of celebration begin.",2],[/^Onam \(Thiru/,"Onam","The harvest festival of Kerala, with flower carpets and a big feast.",2],[/^Anant Chaturdashi$/,"Anant Chaturdashi","The statues of Ganesha are taken to the water.",2],[/^Sarva Pitru/,"Mahalaya","The most important day to remember ancestors.",2],[/^Navaratri Ghata/,"Navratri begins","Nine nights for the goddess Durga.",2],[/^Durga Ashtami \(Maha/,"Durga Ashtami","The 8th day of Navratri.",2],[/^Maha Navami$/,"Maha Navami","The 9th day of Navratri.",2],[/^Vijaya Dashami/,"Dussehra","Good wins over evil. Figures of Ravana are burned.",2],[/^Sharad Purnima/,"Sharad Purnima","The harvest full Moon. Sweet rice is left out in the moonlight.",2],[/^Ahoi Ashtami/,"Ahoi Ashtami","Mothers fast until the first stars come out.",1],[/^Dhanteras/,"Dhanteras","Prayers for wealth and health. Many people buy gold, silver or something for the kitchen.",2],[/^Naraka Chaturdashi/,"Choti Diwali","The day before Diwali. The first lamps are lit.",2],[/^Diwali/,"Diwali","The festival of lights, on the night of the new Moon.",2],[/^Govardhan Puja/,"Govardhan Puja","Krishna lifted a hill to protect the people of Braj. A mountain of food is offered.",2],[/^Bhai Dooj/,"Bhai Dooj","A day for brothers and sisters.",2],[/^Chhath.*Sandhya/,"Chhath","People stand in the water and pray to the setting Sun.",2],[/^Dev Diwali/,"Dev Diwali","Lamps light up the steps to the river in Varanasi.",2],[/^Guru Nanak/,"Guru Nanak Jayanti","The birthday of Guru Nanak, who founded Sikhism.",2],[/^Gita Jayanti/,"Gita Jayanti","The day Krishna taught the Bhagavad Gita to Arjuna.",1],[/^Karthigai Deepam/,"Karthigai Deepam","Lamps are lit in homes and temples across Tamil Nadu.",2],[/^Purnima$/,"Purnima","Full Moon, a day for giving and for prayer.",1],[/^Amavasya$/,"Amavasya","New Moon, a day to remember ancestors.",1]];function Ui(n,t={}){let e=[];for(let[i,s,r,a]of ad){let o=n.find(l=>i.test(l));if(!o)continue;let c=typeof s=="function"?s(o):s;e.some(l=>l.name===c)||e.push({name:c,say:typeof r=="function"?r(t):r,big:a===2})}return e.some(i=>i.big)?e.sort((i,s)=>s.big-i.big):e}var l1={ekadashi:{name:"Ekadashi",test:/Ekadashi/,icon:[126,306],line:"A fast for Vishnu.",what:"The 11th day after every new Moon and every full Moon, so it comes twice a month. It belongs to Vishnu.",make:["Many people fast. Some take no food or water, some only water, and some only fruit.","Those who eat one meal leave out grains, rice and beans.","They pray to Vishnu and sing.","They break the fast the next day, inside a set time."]},pradosh:{name:"Pradosh",test:/^Pradosh$/,icon:[150,330],line:"Evening prayers to Shiva.",what:"The 13th day after every new Moon and every full Moon. The name means the first part of the night.",make:["Many people fast during the day.","They pray to Shiva in the hours after sunset."]},purnima:{name:"Purnima",test:/Purnima$/,icon:[180],line:"Full Moon.",what:"The day of the full Moon.",make:["Many people fast, and some do so the day before, when the full Moon begins early.","Families hold a Satyanarayan Puja on this day or the day before.","Some bathe in a river or a temple tank."]},sankashti:{name:"Sankashti Chaturthi",test:/^Sankashti|^Karwa/,icon:[222],line:"A fast for Ganesha, until the Moon is up.",what:"The 4th day after every full Moon. It belongs to Ganesha, who removes obstacles.",make:["People fast through the day.","In the evening they pray to Ganesha and wait for the Moon.","They eat after they have seen it."]},amavasya:{name:"Amavasya",test:/Amavasya$|^Diwali$|^Mahalaya$/,icon:[0],line:"New Moon, for ancestors.",what:"The day of the new Moon, when the Moon cannot be seen.",make:["Families remember their ancestors and offer water, rice and black sesame.","Some people fast."]},festival:{name:"Next festival",icon:null}},$M={"Holi 2027":"In India the calendars do not agree on Holi in 2027. Many say March 22. The central government and many states have the holiday on March 23.","Holika Dahan 2027":"In India the calendars do not agree on this day in 2027. Many say March 21. The central government and many states follow March 22.","Govardhan Puja 2026":"In India the calendars do not agree on this day in 2026. The government lists November 9 and others November 10.","Maha Navami 2026":"In India the calendars do not agree on this day in 2026. The government lists October 20 and others October 19."};Ui.all=()=>ad.map(([,n])=>n).filter(n=>typeof n=="string");Ui.split=(n,t)=>$M[`${n} ${t}`]||"";Ui.say=n=>{let t=ad.find(([,e])=>e===n);return t?typeof t[2]=="function"?t[2]({}):t[2]:""};var Zr={d:"\u0930\u0935\u093F\u0935\u093E\u0930 \u0938\u094B\u092E\u0935\u093E\u0930 \u092E\u0902\u0917\u0932\u0935\u093E\u0930 \u092C\u0941\u0927\u0935\u093E\u0930 \u0917\u0941\u0930\u0941\u0935\u093E\u0930 \u0936\u0941\u0915\u094D\u0930\u0935\u093E\u0930 \u0936\u0928\u093F\u0935\u093E\u0930".split(" "),m:"\u091C\u0928\u0935\u0930\u0940 \u092B\u0930\u0935\u0930\u0940 \u092E\u093E\u0930\u094D\u091A \u0905\u092A\u094D\u0930\u0948\u0932 \u092E\u0908 \u091C\u0942\u0928 \u091C\u0941\u0932\u093E\u0908 \u0905\u0917\u0938\u094D\u0924 \u0938\u093F\u0924\u0902\u092C\u0930 \u0905\u0915\u094D\u091F\u0942\u092C\u0930 \u0928\u0935\u0902\u092C\u0930 \u0926\u093F\u0938\u0902\u092C\u0930".split(" ")},Qr="\u0905\u0936\u094D\u0935\u093F\u0928\u0940|\u092D\u0930\u0923\u0940|\u0915\u0943\u0924\u094D\u0924\u093F\u0915\u093E|\u0930\u094B\u0939\u093F\u0923\u0940|\u092E\u0943\u0917\u0936\u093F\u0930\u093E|\u0906\u0930\u094D\u0926\u094D\u0930\u093E|\u092A\u0941\u0928\u0930\u094D\u0935\u0938\u0941|\u092A\u0941\u0937\u094D\u092F|\u0906\u0936\u094D\u0932\u0947\u0937\u093E|\u092E\u0918\u093E|\u092A\u0942\u0930\u094D\u0935\u093E \u092B\u093E\u0932\u094D\u0917\u0941\u0928\u0940|\u0909\u0924\u094D\u0924\u0930\u093E \u092B\u093E\u0932\u094D\u0917\u0941\u0928\u0940|\u0939\u0938\u094D\u0924|\u091A\u093F\u0924\u094D\u0930\u093E|\u0938\u094D\u0935\u093E\u0924\u093F|\u0935\u093F\u0936\u093E\u0916\u093E|\u0905\u0928\u0941\u0930\u093E\u0927\u093E|\u091C\u094D\u092F\u0947\u0937\u094D\u0920\u093E|\u092E\u0942\u0932|\u092A\u0942\u0930\u094D\u0935\u093E\u0937\u093E\u0922\u093C\u093E|\u0909\u0924\u094D\u0924\u0930\u093E\u0937\u093E\u0922\u093C\u093E|\u0936\u094D\u0930\u0935\u0923|\u0927\u0928\u093F\u0937\u094D\u0920\u093E|\u0936\u0924\u092D\u093F\u0937\u093E|\u092A\u0942\u0930\u094D\u0935\u093E \u092D\u093E\u0926\u094D\u0930\u092A\u0926|\u0909\u0924\u094D\u0924\u0930\u093E \u092D\u093E\u0926\u094D\u0930\u092A\u0926|\u0930\u0947\u0935\u0924\u0940".split("|"),cd="\u091A\u0948\u0924\u094D\u0930 \u0935\u0948\u0936\u093E\u0916 \u091C\u094D\u092F\u0947\u0937\u094D\u0920 \u0906\u0937\u093E\u0922\u093C \u0936\u094D\u0930\u093E\u0935\u0923 \u092D\u093E\u0926\u094D\u0930\u092A\u0926 \u0906\u0936\u094D\u0935\u093F\u0928 \u0915\u093E\u0930\u094D\u0924\u093F\u0915 \u092E\u093E\u0930\u094D\u0917\u0936\u0940\u0930\u094D\u0937 \u092A\u094C\u0937 \u092E\u093E\u0918 \u092B\u093E\u0932\u094D\u0917\u0941\u0928".split(" "),h1="\u092A\u0939\u0932\u093E \u0926\u0942\u0938\u0930\u093E \u0924\u0940\u0938\u0930\u093E \u091A\u094C\u0925\u093E \u092A\u093E\u0901\u091A\u0935\u093E\u0901 \u091B\u0920\u093E \u0938\u093E\u0924\u0935\u093E\u0901 \u0906\u0920\u0935\u093E\u0901 \u0928\u094C\u0935\u093E\u0901 \u0926\u0938\u0935\u093E\u0901 \u0917\u094D\u092F\u093E\u0930\u0939\u0935\u093E\u0901 \u092C\u093E\u0930\u0939\u0935\u093E\u0901 \u0924\u0947\u0930\u0939\u0935\u093E\u0901 \u091A\u094C\u0926\u0939\u0935\u093E\u0901".split(" "),u1={"Sankashti Chaturthi":"\u0938\u0902\u0915\u0937\u094D\u091F\u0940 \u091A\u0924\u0941\u0930\u094D\u0925\u0940","Karwa Chauth":"\u0915\u0930\u0935\u093E \u091A\u094C\u0925","Vinayaka Chaturthi":"\u0935\u093F\u0928\u093E\u092F\u0915 \u091A\u0924\u0941\u0930\u094D\u0925\u0940",Pradosh:"\u092A\u094D\u0930\u0926\u094B\u0937 \u0935\u094D\u0930\u0924","Masik Shivaratri":"\u092E\u093E\u0938\u093F\u0915 \u0936\u093F\u0935\u0930\u093E\u0924\u094D\u0930\u093F",Lohri:"\u0932\u094B\u0939\u0921\u093C\u0940","Makar Sankranti and Pongal":"\u092E\u0915\u0930 \u0938\u0902\u0915\u094D\u0930\u093E\u0902\u0924\u093F \u0914\u0930 \u092A\u094B\u0902\u0917\u0932","Mauni Amavasya":"\u092E\u094C\u0928\u0940 \u0905\u092E\u093E\u0935\u0938\u094D\u092F\u093E","Vasant Panchami":"\u0935\u0938\u0902\u0924 \u092A\u0902\u091A\u092E\u0940","Thai Pusam":"\u0925\u093E\u0908 \u092A\u0942\u0938\u092E","Maha Shivaratri":"\u092E\u0939\u093E\u0936\u093F\u0935\u0930\u093E\u0924\u094D\u0930\u093F","Holika Dahan":"\u0939\u094B\u0932\u093F\u0915\u093E \u0926\u0939\u0928",Holi:"\u0939\u094B\u0932\u0940","Ugadi and Gudi Padwa":"\u0909\u0917\u093E\u0926\u0940 \u0914\u0930 \u0917\u0941\u0921\u093C\u0940 \u092A\u0921\u093C\u0935\u093E","Chaitra Navratri begins":"\u091A\u0948\u0924\u094D\u0930 \u0928\u0935\u0930\u093E\u0924\u094D\u0930\u093F \u092A\u094D\u0930\u093E\u0930\u0902\u092D",Puthandu:"\u092A\u0941\u0925\u093E\u0902\u0921\u0941",Vaisakhi:"\u092C\u0948\u0938\u093E\u0916\u0940",Vishu:"\u0935\u093F\u0937\u0941","Rama Navami":"\u0930\u093E\u092E \u0928\u0935\u092E\u0940","Hanuman Jayanti":"\u0939\u0928\u0941\u092E\u093E\u0928 \u091C\u092F\u0902\u0924\u0940","Akshaya Tritiya":"\u0905\u0915\u094D\u0937\u092F \u0924\u0943\u0924\u0940\u092F\u093E","Buddha Purnima":"\u092C\u0941\u0926\u094D\u0927 \u092A\u0942\u0930\u094D\u0923\u093F\u092E\u093E","Vat Savitri":"\u0935\u091F \u0938\u093E\u0935\u093F\u0924\u094D\u0930\u0940 \u0935\u094D\u0930\u0924","Rath Yatra":"\u0930\u0925 \u092F\u093E\u0924\u094D\u0930\u093E","Guru Purnima":"\u0917\u0941\u0930\u0941 \u092A\u0942\u0930\u094D\u0923\u093F\u092E\u093E","Nag Panchami":"\u0928\u093E\u0917 \u092A\u0902\u091A\u092E\u0940","Hariyali Teej":"\u0939\u0930\u093F\u092F\u093E\u0932\u0940 \u0924\u0940\u091C","Raksha Bandhan":"\u0930\u0915\u094D\u0937\u093E\u092C\u0902\u0927\u0928",Janmashtami:"\u091C\u0928\u094D\u092E\u093E\u0937\u094D\u091F\u092E\u0940","Hartalika Teej":"\u0939\u0930\u0924\u093E\u0932\u093F\u0915\u093E \u0924\u0940\u091C","Ganesh Chaturthi":"\u0917\u0923\u0947\u0936 \u091A\u0924\u0941\u0930\u094D\u0925\u0940",Onam:"\u0913\u0923\u092E","Anant Chaturdashi":"\u0905\u0928\u0902\u0924 \u091A\u0924\u0941\u0930\u094D\u0926\u0936\u0940",Mahalaya:"\u0938\u0930\u094D\u0935\u092A\u093F\u0924\u0943 \u0905\u092E\u093E\u0935\u0938\u094D\u092F\u093E","Navratri begins":"\u0928\u0935\u0930\u093E\u0924\u094D\u0930\u093F \u092A\u094D\u0930\u093E\u0930\u0902\u092D","Durga Ashtami":"\u0926\u0941\u0930\u094D\u0917\u093E \u0905\u0937\u094D\u091F\u092E\u0940","Maha Navami":"\u092E\u0939\u093E\u0928\u0935\u092E\u0940",Dussehra:"\u0926\u0936\u0939\u0930\u093E","Sharad Purnima":"\u0936\u0930\u0926 \u092A\u0942\u0930\u094D\u0923\u093F\u092E\u093E","Ahoi Ashtami":"\u0905\u0939\u094B\u0908 \u0905\u0937\u094D\u091F\u092E\u0940",Dhanteras:"\u0927\u0928\u0924\u0947\u0930\u0938","Choti Diwali":"\u091B\u094B\u091F\u0940 \u0926\u093F\u0935\u093E\u0932\u0940",Diwali:"\u0926\u093F\u0935\u093E\u0932\u0940","Govardhan Puja":"\u0917\u094B\u0935\u0930\u094D\u0927\u0928 \u092A\u0942\u091C\u093E","Bhai Dooj":"\u092D\u093E\u0908 \u0926\u0942\u091C",Chhath:"\u091B\u0920 \u092A\u0942\u091C\u093E","Dev Diwali":"\u0926\u0947\u0935 \u0926\u093F\u0935\u093E\u0932\u0940","Guru Nanak Jayanti":"\u0917\u0941\u0930\u0941 \u0928\u093E\u0928\u0915 \u091C\u092F\u0902\u0924\u0940","Gita Jayanti":"\u0917\u0940\u0924\u093E \u091C\u092F\u0902\u0924\u0940","Karthigai Deepam":"\u0915\u093E\u0930\u094D\u0924\u093F\u0917\u0908 \u0926\u0940\u092A\u092E",Purnima:"\u092A\u0942\u0930\u094D\u0923\u093F\u092E\u093E",Amavasya:"\u0905\u092E\u093E\u0935\u0938\u094D\u092F\u093E","Mokshada Ekadashi":"\u092E\u094B\u0915\u094D\u0937\u0926\u093E \u090F\u0915\u093E\u0926\u0936\u0940","Saphala Ekadashi":"\u0938\u092B\u0932\u093E \u090F\u0915\u093E\u0926\u0936\u0940","Pausha Putrada Ekadashi":"\u092A\u094C\u0937 \u092A\u0941\u0924\u094D\u0930\u0926\u093E \u090F\u0915\u093E\u0926\u0936\u0940","Shattila Ekadashi":"\u0937\u091F\u0924\u093F\u0932\u093E \u090F\u0915\u093E\u0926\u0936\u0940","Jaya Ekadashi":"\u091C\u092F\u093E \u090F\u0915\u093E\u0926\u0936\u0940","Vijaya Ekadashi":"\u0935\u093F\u091C\u092F\u093E \u090F\u0915\u093E\u0926\u0936\u0940","Amalaki Ekadashi":"\u0906\u092E\u0932\u0915\u0940 \u090F\u0915\u093E\u0926\u0936\u0940","Papmochani Ekadashi":"\u092A\u093E\u092A\u092E\u094B\u091A\u0928\u0940 \u090F\u0915\u093E\u0926\u0936\u0940","Kamada Ekadashi":"\u0915\u093E\u092E\u0926\u093E \u090F\u0915\u093E\u0926\u0936\u0940","Varuthini Ekadashi":"\u0935\u0930\u0941\u0925\u093F\u0928\u0940 \u090F\u0915\u093E\u0926\u0936\u0940","Mohini Ekadashi":"\u092E\u094B\u0939\u093F\u0928\u0940 \u090F\u0915\u093E\u0926\u0936\u0940","Apara Ekadashi":"\u0905\u092A\u0930\u093E \u090F\u0915\u093E\u0926\u0936\u0940","Nirjala Ekadashi":"\u0928\u093F\u0930\u094D\u091C\u0932\u093E \u090F\u0915\u093E\u0926\u0936\u0940","Yogini Ekadashi":"\u092F\u094B\u0917\u093F\u0928\u0940 \u090F\u0915\u093E\u0926\u0936\u0940","Devshayani Ekadashi":"\u0926\u0947\u0935\u0936\u092F\u0928\u0940 \u090F\u0915\u093E\u0926\u0936\u0940","Kamika Ekadashi":"\u0915\u093E\u092E\u093F\u0915\u093E \u090F\u0915\u093E\u0926\u0936\u0940","Shravana Putrada Ekadashi":"\u0936\u094D\u0930\u093E\u0935\u0923 \u092A\u0941\u0924\u094D\u0930\u0926\u093E \u090F\u0915\u093E\u0926\u0936\u0940","Aja Ekadashi":"\u0905\u091C\u093E \u090F\u0915\u093E\u0926\u0936\u0940","Parsva Ekadashi":"\u092A\u0930\u093F\u0935\u0930\u094D\u0924\u093F\u0928\u0940 \u090F\u0915\u093E\u0926\u0936\u0940","Indira Ekadashi":"\u0907\u0902\u0926\u093F\u0930\u093E \u090F\u0915\u093E\u0926\u0936\u0940","Papankusha Ekadashi":"\u092A\u093E\u092A\u093E\u0902\u0915\u0941\u0936\u093E \u090F\u0915\u093E\u0926\u0936\u0940","Rama Ekadashi":"\u0930\u092E\u093E \u090F\u0915\u093E\u0926\u0936\u0940","Devutthana Ekadashi":"\u0926\u0947\u0935\u0909\u0920\u0928\u0940 \u090F\u0915\u093E\u0926\u0936\u0940","Utpanna Ekadashi":"\u0909\u0924\u094D\u092A\u0928\u094D\u0928\u093E \u090F\u0915\u093E\u0926\u0936\u0940","Padmini Ekadashi":"\u092A\u0926\u094D\u092E\u093F\u0928\u0940 \u090F\u0915\u093E\u0926\u0936\u0940","Parama Ekadashi":"\u092A\u0930\u092E\u093E \u090F\u0915\u093E\u0926\u0936\u0940"},ld={"New Delhi":"\u0928\u0908 \u0926\u093F\u0932\u094D\u0932\u0940",Delhi:"\u0926\u093F\u0932\u094D\u0932\u0940",Mumbai:"\u092E\u0941\u0902\u092C\u0908",Kolkata:"\u0915\u094B\u0932\u0915\u093E\u0924\u093E",Chennai:"\u091A\u0947\u0928\u094D\u0928\u0908",Bengaluru:"\u092C\u0947\u0902\u0917\u0932\u0941\u0930\u0941",Bangalore:"\u092C\u0947\u0902\u0917\u0932\u0941\u0930\u0941",Hyderabad:"\u0939\u0948\u0926\u0930\u093E\u092C\u093E\u0926",Ahmedabad:"\u0905\u0939\u092E\u0926\u093E\u092C\u093E\u0926",Pune:"\u092A\u0941\u0923\u0947",Surat:"\u0938\u0942\u0930\u0924",Jaipur:"\u091C\u092F\u092A\u0941\u0930",Lucknow:"\u0932\u0916\u0928\u090A",Kanpur:"\u0915\u093E\u0928\u092A\u0941\u0930",Nagpur:"\u0928\u093E\u0917\u092A\u0941\u0930",Indore:"\u0907\u0902\u0926\u094C\u0930",Bhopal:"\u092D\u094B\u092A\u093E\u0932",Patna:"\u092A\u091F\u0928\u093E",Vadodara:"\u0935\u0921\u094B\u0926\u0930\u093E",Ghaziabad:"\u0917\u093E\u091C\u093F\u092F\u093E\u092C\u093E\u0926",Ludhiana:"\u0932\u0941\u0927\u093F\u092F\u093E\u0928\u093E",Agra:"\u0906\u0917\u0930\u093E",Nashik:"\u0928\u093E\u0938\u093F\u0915",Faridabad:"\u092B\u0930\u0940\u0926\u093E\u092C\u093E\u0926",Meerut:"\u092E\u0947\u0930\u0920",Rajkot:"\u0930\u093E\u091C\u0915\u094B\u091F",Varanasi:"\u0935\u093E\u0930\u093E\u0923\u0938\u0940",Prayagraj:"\u092A\u094D\u0930\u092F\u093E\u0917\u0930\u093E\u091C",Ranchi:"\u0930\u093E\u0902\u091A\u0940",Jabalpur:"\u091C\u092C\u0932\u092A\u0941\u0930",Gwalior:"\u0917\u094D\u0935\u093E\u0932\u093F\u092F\u0930",Jodhpur:"\u091C\u094B\u0927\u092A\u0941\u0930",Raipur:"\u0930\u093E\u092F\u092A\u0941\u0930",Kota:"\u0915\u094B\u091F\u093E",Guwahati:"\u0917\u0941\u0935\u093E\u0939\u093E\u091F\u0940",Chandigarh:"\u091A\u0902\u0921\u0940\u0917\u0922\u093C",Dehradun:"\u0926\u0947\u0939\u0930\u093E\u0926\u0942\u0928",Noida:"\u0928\u094B\u090F\u0921\u093E",Gurugram:"\u0917\u0941\u0930\u0941\u0917\u094D\u0930\u093E\u092E",Gurgaon:"\u0917\u0941\u0930\u0941\u0917\u094D\u0930\u093E\u092E",Udaipur:"\u0909\u0926\u092F\u092A\u0941\u0930",Ujjain:"\u0909\u091C\u094D\u091C\u0948\u0928",Haridwar:"\u0939\u0930\u093F\u0926\u094D\u0935\u093E\u0930",Ayodhya:"\u0905\u092F\u094B\u0927\u094D\u092F\u093E",Mathura:"\u092E\u0925\u0941\u0930\u093E",Gorakhpur:"\u0917\u094B\u0930\u0916\u092A\u0941\u0930",Bareilly:"\u092C\u0930\u0947\u0932\u0940",Aligarh:"\u0905\u0932\u0940\u0917\u0922\u093C",Amritsar:"\u0905\u092E\u0943\u0924\u0938\u0930",Srinagar:"\u0936\u094D\u0930\u0940\u0928\u0917\u0930",Jammu:"\u091C\u092E\u094D\u092E\u0942",Shimla:"\u0936\u093F\u092E\u0932\u093E",Kathmandu:"\u0915\u093E\u0920\u092E\u093E\u0902\u0921\u0942",Dubai:"\u0926\u0941\u092C\u0908",London:"\u0932\u0902\u0926\u0928"},XM={},jr=(n,t)=>{let e=XM[t]||=new Intl.DateTimeFormat("en-US",{timeZone:t,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric"}),i=Object.fromEntries(e.formatToParts(new Date(Math.round(n/6e4)*6e4)).map(s=>[s.type,+s.value]));return{n:Date.UTC(i.year,i.month-1,i.day)/864e5,h:i.hour,m:i.minute}},go=n=>{let t=new Date(n*864e5);return{y:t.getUTCFullYear(),m:t.getUTCMonth(),d:t.getUTCDate(),w:t.getUTCDay()}},qM=n=>String(n).padStart(2,"0"),YM=n=>n.replace(/ /g,"\xA0"),od=n=>n<4?"\u0930\u093E\u0924":n<12?"\u0938\u0941\u092C\u0939":n<16?"\u0926\u094B\u092A\u0939\u0930":n<20?"\u0936\u093E\u092E":"\u0930\u093E\u0924",di=(n,t)=>{let{h:e,m:i}=jr(n,t.z);return YM(`${od(e)} ${e%12||12}:${qM(i)}`)},ta=n=>{let t=go(n);return`${t.d} ${Zr.m[t.m]}`},hd=n=>Zr.d[go(n).w],d1=n=>{let t=go(n);return`${Zr.d[t.w]}, ${t.d} ${Zr.m[t.m]} ${t.y}`},f1=(n,t,e)=>t?`${di(n,e)} \u0938\u0947 ${od(jr(n,e.z).h)===od(jr(t,e.z).h)?di(t,e).split("\xA0")[1]:di(t,e)} \u0924\u0915`:`${di(n,e)} \u0915\u0947 \u092C\u093E\u0926`,p1=n=>n===0?"\u0906\u091C":n===1?"\u0915\u0932":`${n} \u0926\u093F\u0928 \u092C\u093E\u0926`,mo=n=>ld[n.n]||n.n,m1=(n,t)=>n.cc==="IN"?mo(n):`${mo(n)}, ${t}`,g1=n=>n<15?"\u0936\u0941\u0915\u094D\u0932 \u092A\u0915\u094D\u0937":"\u0915\u0943\u0937\u094D\u0923 \u092A\u0915\u094D\u0937",ud=(n,t)=>(t?"\u0905\u0927\u093F\u0915 ":"")+cd[n],Rh=n=>u1[n]||n,_1=n=>Ni[n];po();var A1=Rg(b1()),nn=(n,t)=>(n%t+t)%t,hS=n=>nn(n+180,360)-180,Ve=n=>nn(Is(n).lon-Mh(n).elon,360),mn=n=>nn(Is(n).lon-(0,A1.getAyanamsa)(n),360);var Xn=n=>Math.floor(Ve(n)/12)%30,ks=n=>Math.floor(mn(n)/(360/27))%27;function Nn(n,t,e,i=12.19){let s=+e;for(let r=0;r<9;r++){let a=hS(t-n(new Date(s)));if(s+=a/i*864e5,Math.abs(a)<2e-6)break}return new Date(s)}var na=n=>{let t=Ve(n);return Nn(Ve,(Math.floor(t/12)+1)*12,new Date(+n+(12-t%12)/12.19*864e5))},w1=n=>{let t=13.333333333333334,e=mn(n);return Nn(mn,(Math.floor(e/t)+1)*t,new Date(+n+(t-e%t)/13.18*864e5),13.18)},T1=n=>{let t=ts(0,new Date(+n-26784e5),40).date;for(;;){let e=ts(0,new Date(+t+864e5),40).date;if(e>n)return[t,e];t=e}},E1=n=>{try{return new Intl.DateTimeFormat("en",{timeZone:n}),n}catch{return{"America/Coyhaique":"Etc/GMT+3"}[n]||"UTC"}},uS={},dS=n=>uS[n]||=new Intl.DateTimeFormat("en-US",{timeZone:n,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric"}),R1=(n,t)=>Object.fromEntries(dS(t).formatToParts(n).map(e=>[e.type,+e.value])),Ce=(n,t)=>{let e=R1(n,t);return Date.UTC(e.year,e.month-1,e.day)/864e5},Ee=(n,t,e)=>{let i=n*864e5+t*36e5,s=i;for(let r=0;r<3;r++){let a=R1(new Date(s),e);s+=i-Date.UTC(a.year,a.month-1,a.day,a.hour,a.minute,a.second)}return new Date(s)};var fS={at:0},P1=n=>Ce(new Date(fS.at||Date.now()),n.z),pS={},ia=(n,t,e)=>(pS[t.z+JSON.stringify(e)]||=new Intl.DateTimeFormat("en-US",{timeZone:t.z,...e})).format(n),sn={lang:"en",size:1,clock:(n,t)=>ia(new Date(Math.round(n/6e4)*6e4),t,{hour:"numeric",minute:"2-digit",hour12:!0}).replace(/\s(?=[AP]M)/i,"\xA0"),long:(n,t)=>ia(n,t,{weekday:"long",month:"long",day:"numeric"}),full:(n,t)=>ia(n,t,{weekday:"long",month:"long",day:"numeric",year:"numeric"}),short:(n,t)=>ia(n,t,{weekday:"short",month:"short",day:"numeric"}),month:(n,t)=>ia(n,t,{month:"long"}),mon:(n,t)=>ia(n,t,{month:"short"}),months:(n,t,e)=>`${sn.mon(n,e)} to ${sn.mon(t,e)}`,slot:(n,t)=>sn.clock(n[0],t)+(n[1]?` to ${sn.clock(n[1],t)}`:""),till:(n,t)=>`to ${sn.clock(n,t)}`,moment(n,t,e,i="at "){let s=Ce(t,e.z),r=Ce(n,e.z)-s,a=s===P1(e),o=sn.clock(n,e);return r===0?`${i}${o}${a&&i?" today":""}`:r===1?`${i}${o} ${a?"tomorrow":"the next day"}`:`${i?"on ":""}${sn.long(n,e)} at ${o}`},span:n=>{let t=Math.round(n/6e4);return`${Math.floor(t/60)} hours${t%60?` and ${t%60} minute${t%60>1?"s":""}`:""}`},days:n=>n===0?"today":n===1?"tomorrow":n<0?"":`in ${n} days`,place:(n,t)=>`${n.n}, ${t}`,city:n=>n.n,keys:()=>null,seen:n=>`Seen from ${n.n}`,tithi:n=>Jr[n],under:n=>Ni[n],plain:rd,nak:n=>Kr[n],name:n=>n,ends:(n,t,e,i)=>`${rd(n)}. `+(n===14?`It ends ${sn.moment(t,e,i)}, when the Moon is exactly full.`:n===29?`It ends ${sn.moment(t,e,i)}, at the exact new Moon.`:`It ends ${sn.moment(t,e,i)}, then ${Jr[(n+1)%30]} begins.`),sky:(n,t,e,i)=>[`The Moon is ${Math.floor(n)}\xB0 ahead of the Sun. Every 12\xB0 is one tithi, so this is number ${t+1} of 30.`,`Behind it are the stars of ${Kr[e]}, one of 27 groups along its path. In the old story they are 27 sisters, all married to the Moon.`,`This tithi lasts ${sn.span(i)}. Others take from 20 to 27 hours, because the Moon moves faster when it is closer to us.`],play:"Play one month",stop:"Stop",fest:n=>n.say,split:Ui.split,say:Ui.say,breakIt:(n,t)=>`Break it ${n?"tomorrow":"the next day"} from ${t}.`,thatIs:n=>`That is ${n}.`,puja:(n,t)=>`${n.name} from ${t}.`,breakFast:["Break the Ekadashi fast",n=>`From ${n}.`],facts:{none:"Not today",rise:"Sunrise",set:"Sunset",moon:"Moonrise",weather:"Weather",now:"Weather now",no:"No answer",from:(n,t)=>`${n} to ${t}`},sky_:n=>n,pray:{title:n=>`Good and bad times ${n?"on "+n:"today"}`,no:"The Sun does not rise or set here on this day, so there are no prayer times to work out.",lead:"By tradition some hours are good for prayer, and in others people do not start anything new. The hours follow the Sun, so they change every day and in every city. A choghadiya is one of eight equal parts of the day or of the night.",chog:n=>({2:["Good time, Labh choghadiya","Good for anything new, above all for work and learning."],3:["Good time, Amrit choghadiya","Good for anything new."],5:["Good time, Shubh choghadiya","Good for anything new, above all for ceremonies."]})[n],best:(n,t)=>`The best part is ${n&&t?`${n} to ${t}`:n?"from "+n:"until "+t}, Abhijit Muhurta.`,dawn:["Morning prayer",n=>`It ends at sunrise. If you are up early, ${n} is Brahma Muhurta, the best time for meditation.`],fast:["Break the Ekadashi fast","For everyone who fasted yesterday."],puja:n=>[n.name,n.say||`The best time for ${n.of} prayers.`],pradosh:["Pradosh prayers","For Shiva, in the hours after sunset."],noon:["Good time to start something new",(n,t)=>t?`Abhijit Muhurta, the middle of the day. It runs from ${n}, but ${t} covers part of it.`:"Abhijit Muhurta, the middle of the day."],dusk:["Evening prayer","It starts at sunset."],rahu:["Do not start anything new","Rahu Kaal, an unlucky time by tradition. What you already began can go on.","Rahu Kaal"],yama:["Do not start anything new","Yamaganda, another time that people avoid.","Yamaganda"],moon:["The Moon rises","The Moon rises and the fast ends","People eat when they have seen it."],see:(n,t)=>t?` The forecast is ${n}, so it may be hidden.`:` The forecast is ${n}, so you should see it.`,now:"Now",over:"Over",next:n=>`Next, in ${n>=60?`${Math.floor(n/60)} h${n%60?` ${n%60} min`:""}`:`${n} min`}`},words:(n,t,e,i,s,r,a)=>{let o=Eh[(s.masa+11)%12];return[["Tithi",`${Jr[n]} until ${sn.moment(t,r,a,"")}`,"A day of the Moon. There are 30 from one new Moon to the next. A new one starts each time the Moon has moved 12\xB0 further from the Sun."],["Nakshatra",`${Kr[e]} until ${sn.moment(i,r,a,"")}`,`The group of stars behind the Moon. There are 27, and the Moon stays about one day in each. To find this one, look for ${c1[e]}.`],["Month",`${s.extra?"Extra ":""}${Eh[s.masa]}, year ${s.year}`,`In north India the month ends at the full Moon. In Gujarat and Maharashtra it ends at the new Moon${s.dark&&!s.extra?`, so there it is still ${o}`:""}.`],["Muhurta","A slice of the day","Day and night are each cut into 15 equal parts. They are longer or shorter with the season, so the prayer times change every day and in every city."]]},next:{ekadashi:"Next Ekadashi",today:"Ekadashi fast",festival:"Next festival",travel:"Travel today",not:(n,t)=>`Not to the ${["north","","east","","south","","west"][n]}${t?" or south":""}`,panchak:["Next Panchak","Panchak now"],from:(n,t)=>`Today from ${sn.clock(n,t)}`,until:(n,t,e)=>`Until ${sn.moment(n,t,e,"")}`},kind:l1,and:" and ",stop_:".",ask:{day:["What day is it?",n=>`In the panchang it is the ${n.dark?"dark":"bright"} half of ${n.extra?"Extra ":""}${Eh[n.masa]}, year ${n.year}.`],tithi:["What is the tithi?",n=>`Then ${Jr[(n+1)%30]} begins.`],fest:["Is there a fast or a festival?","No big fast or festival",(n,t,e)=>`The next one is ${n} on ${t}, ${e}.`],next:["What is tomorrow?",n=>`${Jr[n]} at sunrise.`,"No big fast or festival."]},guide:{fasts:(n,t,e)=>`Fast from sunrise at ${n}. Break the fast on ${t}, from ${e}.`,also:n=>`Some groups fast on ${n}.`,pray:n=>`Pray from ${n}.`,moon:n=>`The Moon rises at ${n}.`,title:"Festivals",what:"What people do",after:"After that",wait:"Working out the dates.",other:"Some groups, such as ISKCON, count the day in another way and may fast a day later.",show:"Show this day",all:"All dates",close:"Close",short:n=>n.replace(/ Ekadashi$/,""),url:n=>n==="sankashti"?"sankashti-chaturthi/":`${n}/`},pick:{none:"No city with that name. Try a bigger one close by.",no:"This browser does not share a location. Type your city instead.",look:"Looking for you.",off:"The location is switched off for this page. Type your city instead."}},mS=["\u092E\u0947\u0937 \u0924\u093E\u0930\u093E\u092E\u0902\u0921\u0932 \u0915\u093E \u0936\u0947\u0930\u093E\u0924\u0928 \u0924\u093E\u0930\u093E (Sheratan)","\u092E\u0947\u0937 \u0924\u093E\u0930\u093E\u092E\u0902\u0921\u0932 \u0915\u0947 \u0924\u0940\u0928 \u0924\u093E\u0930\u0947","\u0915\u0943\u0924\u094D\u0924\u093F\u0915\u093E \u0924\u093E\u0930\u093E\u092A\u0941\u0902\u091C (Pleiades)","\u0930\u094B\u0939\u093F\u0923\u0940 \u0924\u093E\u0930\u093E (Aldebaran)","\u092E\u0943\u0917 \u0924\u093E\u0930\u093E\u092E\u0902\u0921\u0932 \u0915\u093E \u0938\u093F\u0930 (Orion)","\u0906\u0930\u094D\u0926\u094D\u0930\u093E \u0924\u093E\u0930\u093E (Betelgeuse)","\u092E\u093F\u0925\u0941\u0928 \u0924\u093E\u0930\u093E\u092E\u0902\u0921\u0932 \u0915\u0947 \u0926\u094B \u091A\u092E\u0915\u0940\u0932\u0947 \u0924\u093E\u0930\u0947 (Castor \u0914\u0930 Pollux)","\u0915\u0930\u094D\u0915 \u0924\u093E\u0930\u093E\u092E\u0902\u0921\u0932 \u0915\u093E \u092C\u0940\u091A \u0915\u093E \u0939\u093F\u0938\u094D\u0938\u093E (Cancer)","\u091C\u0932\u0938\u0930\u094D\u092A \u0924\u093E\u0930\u093E\u092E\u0902\u0921\u0932 \u0915\u093E \u0938\u093F\u0930 (Hydra)","\u092E\u0918\u093E \u0924\u093E\u0930\u093E (Regulus)","\u0938\u093F\u0902\u0939 \u0924\u093E\u0930\u093E\u092E\u0902\u0921\u0932 \u0915\u0940 \u092A\u0940\u0920 (Leo)","\u0938\u093F\u0902\u0939 \u0924\u093E\u0930\u093E\u092E\u0902\u0921\u0932 \u0915\u0940 \u092A\u0942\u0901\u091B \u0915\u093E \u0924\u093E\u0930\u093E (Denebola)","\u0915\u094C\u0906 \u0924\u093E\u0930\u093E\u092E\u0902\u0921\u0932 (Corvus)","\u091A\u093F\u0924\u094D\u0930\u093E \u0924\u093E\u0930\u093E (Spica)","\u0938\u094D\u0935\u093E\u0924\u093F \u0924\u093E\u0930\u093E (Arcturus)","\u0924\u0941\u0932\u093E \u0924\u093E\u0930\u093E\u092E\u0902\u0921\u0932 (Libra)","\u0935\u0943\u0936\u094D\u091A\u093F\u0915 \u0924\u093E\u0930\u093E\u092E\u0902\u0921\u0932 \u0915\u093E \u0938\u093F\u0930 (Scorpius)","\u091C\u094D\u092F\u0947\u0937\u094D\u0920\u093E \u0924\u093E\u0930\u093E (Antares)","\u0935\u0943\u0936\u094D\u091A\u093F\u0915 \u0924\u093E\u0930\u093E\u092E\u0902\u0921\u0932 \u0915\u0940 \u092A\u0942\u0901\u091B (Scorpius)","\u0927\u0928\u0941 \u0924\u093E\u0930\u093E\u092E\u0902\u0921\u0932 \u0915\u093E \u0927\u0928\u0941\u0937 (Sagittarius)","\u0927\u0928\u0941 \u0924\u093E\u0930\u093E\u092E\u0902\u0921\u0932 (Sagittarius)","\u0936\u094D\u0930\u0935\u0923 \u0924\u093E\u0930\u093E (Altair)","\u0927\u0928\u093F\u0937\u094D\u0920\u093E \u0915\u0947 \u0924\u093E\u0930\u0947 (Delphinus)","\u0915\u0941\u0902\u092D \u0924\u093E\u0930\u093E\u092E\u0902\u0921\u0932 (Aquarius)","\u092A\u0947\u0917\u093E\u0938\u0938 \u0924\u093E\u0930\u093E\u092E\u0902\u0921\u0932 \u0915\u093E \u091A\u094C\u0915\u094B\u0930 (Pegasus)","\u092A\u0947\u0917\u093E\u0938\u0938 \u0924\u093E\u0930\u093E\u092E\u0902\u0921\u0932 \u0915\u093E \u091A\u094C\u0915\u094B\u0930 (Pegasus)","\u092E\u0940\u0928 \u0924\u093E\u0930\u093E\u092E\u0902\u0921\u0932 (Pisces)"],gS={"Sankashti Chaturthi":n=>`\u0917\u0923\u0947\u0936 \u091C\u0940 \u0915\u093E \u092E\u093E\u0938\u093F\u0915 \u0935\u094D\u0930\u0924\u0964 \u0932\u094B\u0917 \u091A\u093E\u0901\u0926 \u0926\u0947\u0916\u0928\u0947 \u0915\u0947 \u092C\u093E\u0926 \u0939\u0940 \u0916\u093E\u0928\u093E \u0916\u093E\u0924\u0947 \u0939\u0948\u0902\u0964${n?` \u091A\u0902\u0926\u094D\u0930\u094B\u0926\u092F ${n} \u092C\u091C\u0947 \u0939\u0948\u0964`:""}`,"Karwa Chauth":n=>`\u0935\u093F\u0935\u093E\u0939\u093F\u0924 \u092E\u0939\u093F\u0932\u093E\u090F\u0901 \u0938\u0942\u0930\u094D\u092F\u094B\u0926\u092F \u0938\u0947 \u091A\u093E\u0901\u0926 \u0926\u093F\u0916\u0928\u0947 \u0924\u0915 \u0935\u094D\u0930\u0924 \u0930\u0916\u0924\u0940 \u0939\u0948\u0902\u0964${n?` \u091A\u0902\u0926\u094D\u0930\u094B\u0926\u092F ${n} \u092C\u091C\u0947 \u0939\u0948\u0964`:""}`,"Vinayaka Chaturthi":"\u0939\u0930 \u092E\u0939\u0940\u0928\u0947 \u0917\u0923\u0947\u0936 \u091C\u0940 \u0915\u0940 \u092A\u0942\u091C\u093E \u0915\u093E \u0926\u093F\u0928\u0964",Pradosh:"\u0938\u0942\u0930\u094D\u092F\u093E\u0938\u094D\u0924 \u0915\u0947 \u092C\u093E\u0926 \u092D\u0917\u0935\u093E\u0928 \u0936\u093F\u0935 \u0915\u0940 \u092A\u0942\u091C\u093E\u0964","Masik Shivaratri":"\u0939\u0930 \u092E\u0939\u0940\u0928\u0947 \u0906\u0928\u0947 \u0935\u093E\u0932\u0940 \u0936\u093F\u0935 \u0915\u0940 \u0930\u093E\u0924, \u091C\u093F\u0938\u092E\u0947\u0902 \u0935\u094D\u0930\u0924 \u0914\u0930 \u0936\u093E\u092E \u0915\u0940 \u092A\u0942\u091C\u093E \u0939\u094B\u0924\u0940 \u0939\u0948\u0964","Nirjala Ekadashi":"\u092D\u0917\u0935\u093E\u0928 \u0935\u093F\u0937\u094D\u0923\u0941 \u0915\u093E \u0935\u094D\u0930\u0924\u0964","Devshayani Ekadashi":"\u092D\u0917\u0935\u093E\u0928 \u0935\u093F\u0937\u094D\u0923\u0941 \u0915\u093E \u0935\u094D\u0930\u0924\u0964 \u092A\u0941\u0930\u093E\u0928\u0940 \u0915\u0925\u093E \u0915\u0947 \u0905\u0928\u0941\u0938\u093E\u0930 \u0935\u0947 \u0907\u0938 \u0926\u093F\u0928 \u0938\u0947 \u091A\u093E\u0930 \u092E\u0939\u0940\u0928\u0947 \u0915\u0947 \u0932\u093F\u090F \u0938\u094B \u091C\u093E\u0924\u0947 \u0939\u0948\u0902\u0964","Devutthana Ekadashi":"\u092D\u0917\u0935\u093E\u0928 \u0935\u093F\u0937\u094D\u0923\u0941 \u0915\u093E \u0935\u094D\u0930\u0924\u0964 \u092A\u0941\u0930\u093E\u0928\u0940 \u0915\u0925\u093E \u0915\u0947 \u0905\u0928\u0941\u0938\u093E\u0930 \u0935\u0947 \u0907\u0938 \u0926\u093F\u0928 \u0932\u0902\u092C\u0940 \u0928\u0940\u0902\u0926 \u0938\u0947 \u091C\u093E\u0917\u0924\u0947 \u0939\u0948\u0902\u0964 \u0907\u0938\u0915\u0947 \u092C\u093E\u0926 \u0936\u093E\u0926\u093F\u092F\u094B\u0902 \u0915\u093E \u092E\u094C\u0938\u092E \u0936\u0941\u0930\u0942 \u0939\u094B\u0924\u093E \u0939\u0948\u0964",Lohri:"\u092A\u0902\u091C\u093E\u092C \u0915\u093E \u0924\u094D\u092F\u094B\u0939\u093E\u0930\u0964 \u0932\u094B\u0917 \u0905\u0932\u093E\u0935 \u091C\u0932\u093E\u0924\u0947 \u0939\u0948\u0902, \u0917\u0940\u0924 \u0917\u093E\u0924\u0947 \u0939\u0948\u0902 \u0914\u0930 \u0924\u093F\u0932 \u0915\u0940 \u092E\u093F\u0920\u093E\u0908 \u0914\u0930 \u092A\u0949\u092A\u0915\u0949\u0930\u094D\u0928 \u092C\u093E\u0901\u091F\u0924\u0947 \u0939\u0948\u0902\u0964","Makar Sankranti and Pongal":"\u092B\u0938\u0932 \u0915\u093E \u0924\u094D\u092F\u094B\u0939\u093E\u0930\u0964 \u092F\u0939 \u091A\u0902\u0926\u094D\u0930\u092E\u093E \u0938\u0947 \u0928\u0939\u0940\u0902, \u0938\u0942\u0930\u094D\u092F \u0938\u0947 \u0924\u092F \u0939\u094B\u0924\u093E \u0939\u0948, \u0907\u0938\u0932\u093F\u090F \u0907\u0938\u0915\u0940 \u0924\u093E\u0930\u0940\u0916 \u0932\u0917\u092D\u0917 \u0928\u0939\u0940\u0902 \u092C\u0926\u0932\u0924\u0940\u0964","Mauni Amavasya":"\u092E\u094C\u0928 \u0930\u0939\u0928\u0947 \u0914\u0930 \u092A\u0935\u093F\u0924\u094D\u0930 \u0928\u0926\u093F\u092F\u094B\u0902 \u092E\u0947\u0902 \u0938\u094D\u0928\u093E\u0928 \u0915\u0930\u0928\u0947 \u0915\u093E \u0926\u093F\u0928\u0964","Vasant Panchami":"\u0935\u0938\u0902\u0924 \u0915\u093E \u0906\u0917\u092E\u0928\u0964 \u0932\u094B\u0917 \u092A\u0940\u0932\u0947 \u0915\u092A\u0921\u093C\u0947 \u092A\u0939\u0928\u0924\u0947 \u0939\u0948\u0902 \u0914\u0930 \u092E\u093E\u0901 \u0938\u0930\u0938\u094D\u0935\u0924\u0940 \u0915\u0940 \u092A\u0942\u091C\u093E \u0915\u0930\u0924\u0947 \u0939\u0948\u0902\u0964","Thai Pusam":"\u092D\u0917\u0935\u093E\u0928 \u092E\u0941\u0930\u0941\u0917\u0928 \u0915\u093E \u0924\u094D\u092F\u094B\u0939\u093E\u0930\u0964","Maha Shivaratri":"\u092D\u0917\u0935\u093E\u0928 \u0936\u093F\u0935 \u0915\u0940 \u092E\u0939\u093E\u0928 \u0930\u093E\u0924\u0964 \u0932\u094B\u0917 \u0935\u094D\u0930\u0924 \u0930\u0916\u0924\u0947 \u0939\u0948\u0902 \u0914\u0930 \u0930\u093E\u0924 \u092D\u0930 \u091C\u093E\u0917\u0924\u0947 \u0939\u0948\u0902\u0964","Holika Dahan":"\u0939\u094B\u0932\u0940 \u0938\u0947 \u090F\u0915 \u0926\u093F\u0928 \u092A\u0939\u0932\u0947 \u0936\u093E\u092E \u0915\u094B \u091C\u0932\u093E\u0908 \u091C\u093E\u0928\u0947 \u0935\u093E\u0932\u0940 \u0906\u0917\u0964",Holi:"\u0930\u0902\u0917\u094B\u0902 \u0915\u093E \u0924\u094D\u092F\u094B\u0939\u093E\u0930\u0964","Ugadi and Gudi Padwa":"\u092D\u093E\u0930\u0924 \u0915\u0947 \u0915\u0908 \u0939\u093F\u0938\u094D\u0938\u094B\u0902 \u092E\u0947\u0902 \u0928\u092F\u093E \u0938\u093E\u0932\u0964","Chaitra Navratri begins":"\u0935\u0938\u0902\u0924 \u092E\u0947\u0902 \u092E\u093E\u0901 \u0926\u0941\u0930\u094D\u0917\u093E \u0915\u0940 \u0928\u094C \u0930\u093E\u0924\u0947\u0902\u0964",Puthandu:"\u0924\u092E\u093F\u0932 \u0928\u0935 \u0935\u0930\u094D\u0937\u0964",Vaisakhi:"\u092A\u0902\u091C\u093E\u092C \u092E\u0947\u0902 \u0928\u092F\u093E \u0938\u093E\u0932 \u0914\u0930 \u092B\u0938\u0932 \u0915\u093E \u0924\u094D\u092F\u094B\u0939\u093E\u0930\u0964",Vishu:"\u0915\u0947\u0930\u0932 \u092E\u0947\u0902 \u0928\u092F\u093E \u0938\u093E\u0932\u0964","Rama Navami":"\u092D\u0917\u0935\u093E\u0928 \u0930\u093E\u092E \u0915\u093E \u091C\u0928\u094D\u092E\u0926\u093F\u0928\u0964","Hanuman Jayanti":"\u0939\u0928\u0941\u092E\u093E\u0928 \u091C\u0940 \u0915\u093E \u091C\u0928\u094D\u092E\u0926\u093F\u0928\u0964","Akshaya Tritiya":"\u0928\u0908 \u0936\u0941\u0930\u0941\u0906\u0924 \u0915\u0930\u0928\u0947, \u0926\u093E\u0928 \u0926\u0947\u0928\u0947 \u0914\u0930 \u0938\u094B\u0928\u093E \u0916\u0930\u0940\u0926\u0928\u0947 \u0915\u093E \u0926\u093F\u0928\u0964","Buddha Purnima":"\u092D\u0917\u0935\u093E\u0928 \u092C\u0941\u0926\u094D\u0927 \u0915\u0947 \u091C\u0928\u094D\u092E \u0914\u0930 \u091C\u094D\u091E\u093E\u0928 \u092A\u094D\u0930\u093E\u092A\u094D\u0924\u093F \u0915\u093E \u0926\u093F\u0928\u0964","Vat Savitri":"\u0935\u093F\u0935\u093E\u0939\u093F\u0924 \u092E\u0939\u093F\u0932\u093E\u090F\u0901 \u0935\u094D\u0930\u0924 \u0930\u0916\u0924\u0940 \u0939\u0948\u0902 \u0914\u0930 \u092C\u0930\u0917\u0926 \u0915\u0947 \u092A\u0947\u0921\u093C \u0915\u0940 \u092A\u0930\u093F\u0915\u094D\u0930\u092E\u093E \u0915\u0930\u0924\u0940 \u0939\u0948\u0902\u0964","Rath Yatra":"\u092D\u0917\u0935\u093E\u0928 \u091C\u0917\u0928\u094D\u0928\u093E\u0925 \u0915\u093E \u0930\u0925 \u0909\u0924\u094D\u0938\u0935\u0964","Guru Purnima":"\u0905\u092A\u0928\u0947 \u0917\u0941\u0930\u0941\u0913\u0902 \u0915\u094B \u0927\u0928\u094D\u092F\u0935\u093E\u0926 \u0926\u0947\u0928\u0947 \u0915\u093E \u0926\u093F\u0928\u0964","Nag Panchami":"\u0926\u0942\u0927 \u0914\u0930 \u092B\u0942\u0932\u094B\u0902 \u0938\u0947 \u0928\u093E\u0917\u094B\u0902 \u0915\u0940 \u092A\u0942\u091C\u093E\u0964","Hariyali Teej":"\u092C\u093E\u0930\u093F\u0936 \u0915\u0947 \u092E\u094C\u0938\u092E \u0915\u093E \u0924\u094D\u092F\u094B\u0939\u093E\u0930, \u091D\u0942\u0932\u094B\u0902 \u0914\u0930 \u0917\u0940\u0924\u094B\u0902 \u0915\u0947 \u0938\u093E\u0925\u0964","Raksha Bandhan":"\u092C\u0939\u0928\u0947\u0902 \u0905\u092A\u0928\u0947 \u092D\u093E\u0907\u092F\u094B\u0902 \u0915\u0940 \u0915\u0932\u093E\u0908 \u092A\u0930 \u0930\u093E\u0916\u0940 \u092C\u093E\u0901\u0927\u0924\u0940 \u0939\u0948\u0902\u0964",Janmashtami:"\u092D\u0917\u0935\u093E\u0928 \u0915\u0943\u0937\u094D\u0923 \u0915\u093E \u091C\u0928\u094D\u092E\u0926\u093F\u0928, \u091C\u094B \u0906\u0927\u0940 \u0930\u093E\u0924 \u0915\u094B \u092E\u0928\u093E\u092F\u093E \u091C\u093E\u0924\u093E \u0939\u0948\u0964","Hartalika Teej":"\u0936\u093F\u0935 \u0914\u0930 \u092A\u093E\u0930\u094D\u0935\u0924\u0940 \u0915\u093E \u0935\u094D\u0930\u0924\u0964","Ganesh Chaturthi":"\u0917\u0923\u0947\u0936 \u091C\u0940 \u0915\u093E \u091C\u0928\u094D\u092E\u0926\u093F\u0928\u0964 \u0926\u0938 \u0926\u093F\u0928 \u0915\u093E \u0909\u0924\u094D\u0938\u0935 \u0936\u0941\u0930\u0942 \u0939\u094B\u0924\u093E \u0939\u0948\u0964",Onam:"\u0915\u0947\u0930\u0932 \u0915\u093E \u092B\u0938\u0932 \u0915\u093E \u0924\u094D\u092F\u094B\u0939\u093E\u0930, \u092B\u0942\u0932\u094B\u0902 \u0915\u0940 \u0930\u0902\u0917\u094B\u0932\u0940 \u0914\u0930 \u092C\u0921\u093C\u0947 \u092D\u094B\u091C \u0915\u0947 \u0938\u093E\u0925\u0964","Anant Chaturdashi":"\u0907\u0938 \u0926\u093F\u0928 \u0917\u0923\u0947\u0936 \u091C\u0940 \u0915\u0940 \u092E\u0942\u0930\u094D\u0924\u093F\u092F\u094B\u0902 \u0915\u093E \u0935\u093F\u0938\u0930\u094D\u091C\u0928 \u0939\u094B\u0924\u093E \u0939\u0948\u0964",Mahalaya:"\u092A\u093F\u0924\u0930\u094B\u0902 \u0915\u094B \u092F\u093E\u0926 \u0915\u0930\u0928\u0947 \u0915\u093E \u0938\u092C\u0938\u0947 \u092E\u0939\u0924\u094D\u0935\u092A\u0942\u0930\u094D\u0923 \u0926\u093F\u0928\u0964","Navratri begins":"\u092E\u093E\u0901 \u0926\u0941\u0930\u094D\u0917\u093E \u0915\u0940 \u0928\u094C \u0930\u093E\u0924\u0947\u0902\u0964","Durga Ashtami":"\u0928\u0935\u0930\u093E\u0924\u094D\u0930\u093F \u0915\u093E \u0906\u0920\u0935\u093E\u0901 \u0926\u093F\u0928\u0964","Maha Navami":"\u0928\u0935\u0930\u093E\u0924\u094D\u0930\u093F \u0915\u093E \u0928\u094C\u0935\u093E\u0901 \u0926\u093F\u0928\u0964",Dussehra:"\u092C\u0941\u0930\u093E\u0908 \u092A\u0930 \u0905\u091A\u094D\u091B\u093E\u0908 \u0915\u0940 \u091C\u0940\u0924\u0964 \u0930\u093E\u0935\u0923 \u0915\u0947 \u092A\u0941\u0924\u0932\u0947 \u091C\u0932\u093E\u090F \u091C\u093E\u0924\u0947 \u0939\u0948\u0902\u0964","Sharad Purnima":"\u0936\u0930\u0926 \u090B\u0924\u0941 \u0915\u093E \u092A\u0942\u0930\u093E \u091A\u093E\u0901\u0926\u0964 \u0916\u0940\u0930 \u0915\u094B \u091A\u093E\u0901\u0926\u0928\u0940 \u092E\u0947\u0902 \u0930\u0916\u093E \u091C\u093E\u0924\u093E \u0939\u0948\u0964","Ahoi Ashtami":"\u092E\u093E\u0924\u093E\u090F\u0901 \u0924\u093E\u0930\u0947 \u0928\u093F\u0915\u0932\u0928\u0947 \u0924\u0915 \u0935\u094D\u0930\u0924 \u0930\u0916\u0924\u0940 \u0939\u0948\u0902\u0964",Dhanteras:"\u0927\u0928 \u0914\u0930 \u0938\u0947\u0939\u0924 \u0915\u0947 \u0932\u093F\u090F \u092A\u0942\u091C\u093E\u0964 \u092C\u0939\u0941\u0924 \u0938\u0947 \u0932\u094B\u0917 \u0938\u094B\u0928\u093E, \u091A\u093E\u0901\u0926\u0940 \u092F\u093E \u0930\u0938\u094B\u0908 \u0915\u093E \u0938\u093E\u092E\u093E\u0928 \u0916\u0930\u0940\u0926\u0924\u0947 \u0939\u0948\u0902\u0964","Choti Diwali":"\u0926\u093F\u0935\u093E\u0932\u0940 \u0938\u0947 \u090F\u0915 \u0926\u093F\u0928 \u092A\u0939\u0932\u0947\u0964 \u0907\u0938 \u0926\u093F\u0928 \u092A\u0939\u0932\u0947 \u0926\u0940\u092F\u0947 \u091C\u0932\u0924\u0947 \u0939\u0948\u0902\u0964",Diwali:"\u0926\u0940\u092F\u094B\u0902 \u0915\u093E \u0924\u094D\u092F\u094B\u0939\u093E\u0930, \u0905\u092E\u093E\u0935\u0938\u094D\u092F\u093E \u0915\u0940 \u0930\u093E\u0924 \u0915\u094B\u0964","Govardhan Puja":"\u092D\u0917\u0935\u093E\u0928 \u0915\u0943\u0937\u094D\u0923 \u0928\u0947 \u092C\u094D\u0930\u091C \u0915\u0947 \u0932\u094B\u0917\u094B\u0902 \u0915\u094B \u092C\u091A\u093E\u0928\u0947 \u0915\u0947 \u0932\u093F\u090F \u092A\u0930\u094D\u0935\u0924 \u0909\u0920\u093E\u092F\u093E \u0925\u093E\u0964 \u0907\u0938 \u0926\u093F\u0928 \u0905\u0928\u094D\u0928\u0915\u0942\u091F \u0915\u093E \u092D\u094B\u0917 \u0932\u0917\u0924\u093E \u0939\u0948\u0964","Bhai Dooj":"\u092D\u093E\u0908 \u0914\u0930 \u092C\u0939\u0928 \u0915\u093E \u0926\u093F\u0928\u0964",Chhath:"\u0932\u094B\u0917 \u092A\u093E\u0928\u0940 \u092E\u0947\u0902 \u0916\u0921\u093C\u0947 \u0939\u094B\u0915\u0930 \u0921\u0942\u092C\u0924\u0947 \u0938\u0942\u0930\u094D\u092F \u0915\u094B \u0905\u0930\u094D\u0918\u094D\u092F \u0926\u0947\u0924\u0947 \u0939\u0948\u0902\u0964","Dev Diwali":"\u0935\u093E\u0930\u093E\u0923\u0938\u0940 \u092E\u0947\u0902 \u0928\u0926\u0940 \u0915\u0947 \u0918\u093E\u091F \u0926\u0940\u092F\u094B\u0902 \u0938\u0947 \u091C\u0917\u092E\u0917\u093E\u0924\u0947 \u0939\u0948\u0902\u0964","Guru Nanak Jayanti":"\u0917\u0941\u0930\u0941 \u0928\u093E\u0928\u0915 \u0915\u093E \u091C\u0928\u094D\u092E\u0926\u093F\u0928, \u091C\u093F\u0928\u094D\u0939\u094B\u0902\u0928\u0947 \u0938\u093F\u0916 \u0927\u0930\u094D\u092E \u0915\u0940 \u0938\u094D\u0925\u093E\u092A\u0928\u093E \u0915\u0940\u0964","Gita Jayanti":"\u0907\u0938 \u0926\u093F\u0928 \u092D\u0917\u0935\u093E\u0928 \u0915\u0943\u0937\u094D\u0923 \u0928\u0947 \u0905\u0930\u094D\u091C\u0941\u0928 \u0915\u094B \u092D\u0917\u0935\u0926 \u0917\u0940\u0924\u093E \u0938\u0941\u0928\u093E\u0908 \u0925\u0940\u0964","Karthigai Deepam":"\u0924\u092E\u093F\u0932\u0928\u093E\u0921\u0941 \u092E\u0947\u0902 \u0918\u0930\u094B\u0902 \u0914\u0930 \u092E\u0902\u0926\u093F\u0930\u094B\u0902 \u092E\u0947\u0902 \u0926\u0940\u092F\u0947 \u091C\u0932\u093E\u090F \u091C\u093E\u0924\u0947 \u0939\u0948\u0902\u0964",Purnima:"\u092A\u0942\u0930\u093E \u091A\u093E\u0901\u0926\u0964 \u092F\u0939 \u0926\u093E\u0928 \u0914\u0930 \u092A\u0942\u091C\u093E \u0915\u093E \u0926\u093F\u0928 \u0939\u0948\u0964",Amavasya:"\u0907\u0938 \u0926\u093F\u0928 \u091A\u093E\u0901\u0926 \u0928\u0939\u0940\u0902 \u0926\u093F\u0916\u0924\u093E\u0964 \u092F\u0939 \u092A\u093F\u0924\u0930\u094B\u0902 \u0915\u094B \u092F\u093E\u0926 \u0915\u0930\u0928\u0947 \u0915\u093E \u0926\u093F\u0928 \u0939\u0948\u0964"},dd={"Light the Holika bonfire":["\u0939\u094B\u0932\u093F\u0915\u093E \u0926\u0939\u0928 \u0915\u093E \u0938\u092E\u092F","\u0939\u094B\u0932\u093F\u0915\u093E \u0926\u0939\u0928 \u0915\u0947 \u0932\u093F\u090F \u0938\u092C\u0938\u0947 \u0905\u091A\u094D\u091B\u093E \u0938\u092E\u092F\u0964 \u0932\u094B\u0917 \u0906\u0917 \u0915\u0940 \u092A\u0930\u093F\u0915\u094D\u0930\u092E\u093E \u0915\u0930\u0924\u0947 \u0939\u0948\u0902 \u0914\u0930 \u092A\u0942\u091C\u093E \u0915\u0930\u0924\u0947 \u0939\u0948\u0902\u0964"],"Set up the Navratri pot":["\u0918\u091F\u0938\u094D\u0925\u093E\u092A\u0928\u093E","\u092A\u0930\u093F\u0935\u093E\u0930 \u091A\u093E\u0935\u0932 \u0915\u0947 \u090A\u092A\u0930 \u091C\u0932 \u0915\u093E \u0915\u0932\u0936 \u0930\u0916\u0924\u0947 \u0939\u0948\u0902 \u0914\u0930 \u0928\u094C \u0926\u093F\u0928 \u0924\u0915 \u0909\u0938\u0915\u0940 \u092A\u0942\u091C\u093E \u0915\u0930\u0924\u0947 \u0939\u0948\u0902\u0964"],"Lakshmi Puja":["\u0932\u0915\u094D\u0937\u094D\u092E\u0940 \u092A\u0942\u091C\u093E"],"Dhanteras prayers":["\u0927\u0928\u0924\u0947\u0930\u0938 \u0915\u0940 \u092A\u0942\u091C\u093E"],"Ganesha Puja":["\u0917\u0923\u0947\u0936 \u092A\u0942\u091C\u093E"],"Prayers for Rama":["\u092D\u0917\u0935\u093E\u0928 \u0930\u093E\u092E \u0915\u0940 \u092A\u0942\u091C\u093E"],"Saraswati Puja":["\u0938\u0930\u0938\u094D\u0935\u0924\u0940 \u092A\u0942\u091C\u093E"],"Prayers for the day":["\u0905\u0915\u094D\u0937\u092F \u0924\u0943\u0924\u0940\u092F\u093E \u0915\u0940 \u092A\u0942\u091C\u093E"],"Midnight prayers to Shiva":["\u0906\u0927\u0940 \u0930\u093E\u0924 \u0915\u0940 \u0936\u093F\u0935 \u092A\u0942\u091C\u093E"],"Midnight prayers to Krishna":["\u0906\u0927\u0940 \u0930\u093E\u0924 \u0915\u0940 \u0915\u0943\u0937\u094D\u0923 \u092A\u0942\u091C\u093E"],"Vijay Muhurta":["\u0935\u093F\u091C\u092F \u092E\u0941\u0939\u0942\u0930\u094D\u0924"],"Govardhan Puja":["\u0917\u094B\u0935\u0930\u094D\u0927\u0928 \u092A\u0942\u091C\u093E"],"Karwa Chauth prayers":["\u0915\u0930\u0935\u093E \u091A\u094C\u0925 \u0915\u0940 \u092A\u0942\u091C\u093E"],"Tie the rakhi":["\u0930\u093E\u0916\u0940 \u092C\u093E\u0901\u0927\u0928\u0947 \u0915\u093E \u0938\u092E\u092F"]},_S={"Holi 2027":"2027 \u092E\u0947\u0902 \u0939\u094B\u0932\u0940 \u0915\u0940 \u0924\u093E\u0930\u0940\u0916 \u092A\u0930 \u0938\u092D\u0940 \u092A\u0902\u091A\u093E\u0902\u0917 \u090F\u0915\u092E\u0924 \u0928\u0939\u0940\u0902 \u0939\u0948\u0902\u0964 \u092D\u093E\u0930\u0924 \u0915\u0947 \u0915\u0908 \u092A\u0902\u091A\u093E\u0902\u0917\u094B\u0902 \u092E\u0947\u0902 \u0939\u094B\u0932\u0940 22 \u092E\u093E\u0930\u094D\u091A \u0915\u094B \u0939\u0948\u0964 \u0915\u0947\u0902\u0926\u094D\u0930 \u0938\u0930\u0915\u093E\u0930 \u0914\u0930 \u0915\u0908 \u0930\u093E\u091C\u094D\u092F\u094B\u0902 \u092E\u0947\u0902 \u091B\u0941\u091F\u094D\u091F\u0940 23 \u092E\u093E\u0930\u094D\u091A \u0915\u094B \u0939\u0948\u0964","Holika Dahan 2027":"2027 \u092E\u0947\u0902 \u0907\u0938 \u0924\u093E\u0930\u0940\u0916 \u092A\u0930 \u0938\u092D\u0940 \u092A\u0902\u091A\u093E\u0902\u0917 \u090F\u0915\u092E\u0924 \u0928\u0939\u0940\u0902 \u0939\u0948\u0902\u0964 \u092D\u093E\u0930\u0924 \u0915\u0947 \u0915\u0908 \u092A\u0902\u091A\u093E\u0902\u0917\u094B\u0902 \u092E\u0947\u0902 \u0939\u094B\u0932\u093F\u0915\u093E \u0926\u0939\u0928 21 \u092E\u093E\u0930\u094D\u091A \u0915\u094B \u0939\u0948\u0964 \u0915\u0947\u0902\u0926\u094D\u0930 \u0938\u0930\u0915\u093E\u0930 \u0914\u0930 \u0915\u0908 \u0930\u093E\u091C\u094D\u092F 22 \u092E\u093E\u0930\u094D\u091A \u092E\u093E\u0928\u0924\u0947 \u0939\u0948\u0902\u0964","Govardhan Puja 2026":"2026 \u092E\u0947\u0902 \u0907\u0938 \u0924\u093E\u0930\u0940\u0916 \u092A\u0930 \u0938\u092D\u0940 \u092A\u0902\u091A\u093E\u0902\u0917 \u090F\u0915\u092E\u0924 \u0928\u0939\u0940\u0902 \u0939\u0948\u0902\u0964 \u092D\u093E\u0930\u0924 \u0938\u0930\u0915\u093E\u0930 \u0915\u0940 \u0938\u0942\u091A\u0940 \u092E\u0947\u0902 9 \u0928\u0935\u0902\u092C\u0930 \u0939\u0948 \u0914\u0930 \u0926\u0942\u0938\u0930\u0940 \u0938\u0942\u091A\u093F\u092F\u094B\u0902 \u092E\u0947\u0902 10 \u0928\u0935\u0902\u092C\u0930\u0964","Maha Navami 2026":"2026 \u092E\u0947\u0902 \u0907\u0938 \u0924\u093E\u0930\u0940\u0916 \u092A\u0930 \u0938\u092D\u0940 \u092A\u0902\u091A\u093E\u0902\u0917 \u090F\u0915\u092E\u0924 \u0928\u0939\u0940\u0902 \u0939\u0948\u0902\u0964 \u092D\u093E\u0930\u0924 \u0938\u0930\u0915\u093E\u0930 \u0915\u0940 \u0938\u0942\u091A\u0940 \u092E\u0947\u0902 20 \u0905\u0915\u094D\u091F\u0942\u092C\u0930 \u0939\u0948 \u0914\u0930 \u0926\u0942\u0938\u0930\u0940 \u0938\u0942\u091A\u093F\u092F\u094B\u0902 \u092E\u0947\u0902 19 \u0905\u0915\u094D\u091F\u0942\u092C\u0930\u0964"},C1={clear:["\u0938\u093E\u092B","\u0906\u0938\u092E\u093E\u0928 \u0938\u093E\u092B \u0930\u0939\u0928\u0947"],"mostly clear":["\u0932\u0917\u092D\u0917 \u0938\u093E\u092B","\u0906\u0938\u092E\u093E\u0928 \u0932\u0917\u092D\u0917 \u0938\u093E\u092B \u0930\u0939\u0928\u0947"],"some clouds":["\u0915\u0941\u091B \u092C\u093E\u0926\u0932","\u0915\u0941\u091B \u092C\u093E\u0926\u0932 \u0930\u0939\u0928\u0947"],cloudy:["\u092C\u093E\u0926\u0932","\u092C\u093E\u0926\u0932 \u091B\u093E\u090F \u0930\u0939\u0928\u0947"],fog:["\u0915\u094B\u0939\u0930\u093E","\u0915\u094B\u0939\u0930\u093E \u0930\u0939\u0928\u0947"],drizzle:["\u092C\u0942\u0902\u0926\u093E\u092C\u093E\u0902\u0926\u0940","\u092C\u0942\u0902\u0926\u093E\u092C\u093E\u0902\u0926\u0940 \u0939\u094B\u0928\u0947"],rain:["\u092C\u093E\u0930\u093F\u0936","\u092C\u093E\u0930\u093F\u0936 \u0939\u094B\u0928\u0947"],snow:["\u092C\u0930\u094D\u092B\u092C\u093E\u0930\u0940","\u092C\u0930\u094D\u092B\u092C\u093E\u0930\u0940 \u0939\u094B\u0928\u0947"],showers:["\u092C\u094C\u091B\u093E\u0930\u0947\u0902","\u092C\u094C\u091B\u093E\u0930\u0947\u0902 \u092A\u0921\u093C\u0928\u0947"],"snow showers":["\u092C\u0930\u094D\u092B \u0915\u0940 \u092C\u094C\u091B\u093E\u0930\u0947\u0902","\u092C\u0930\u094D\u092B \u0915\u0940 \u092C\u094C\u091B\u093E\u0930\u0947\u0902 \u092A\u0921\u093C\u0928\u0947"],thunderstorms:["\u0917\u0930\u091C \u0914\u0930 \u092C\u093E\u0930\u093F\u0936","\u0917\u0930\u091C \u0915\u0947 \u0938\u093E\u0925 \u092C\u093E\u0930\u093F\u0936 \u0939\u094B\u0928\u0947"]},xS="\u0930\u0935\u093F \u0938\u094B\u092E \u092E\u0902\u0917\u0932 \u092C\u0941\u0927 \u0917\u0941\u0930\u0941 \u0936\u0941\u0915\u094D\u0930 \u0936\u0928\u093F".split(" "),yS="\u091C\u0928 \u092B\u0930 \u092E\u093E\u0930\u094D\u091A \u0905\u092A\u094D\u0930\u0948 \u092E\u0908 \u091C\u0942\u0928 \u091C\u0941\u0932 \u0905\u0917 \u0938\u093F\u0924 \u0905\u0915\u094D\u091F\u0942 \u0928\u0935 \u0926\u093F\u0938".split(" "),_o=(n,t)=>jr(n,t.z).n,fd=n=>go(n),vS="\u090F\u0915\u093E\u0926\u0936\u0940",fi={lang:"hi",size:.8,clock:di,long:(n,t)=>{let e=_o(n,t);return`${hd(e)}, ${ta(e)}`},full:(n,t)=>d1(_o(n,t)),short:(n,t)=>{let e=_o(n,t);return`${xS[fd(e).w]}, ${ta(e)}`},month:(n,t)=>Zr.m[fd(_o(n,t)).m],mon:(n,t)=>yS[fd(_o(n,t)).m],months:(n,t,e)=>`${fi.month(n,e)} \u0938\u0947 ${fi.month(t,e)}`,slot:(n,t)=>f1(n[0],n[1],t),till:(n,t)=>`${di(n,t)} \u0924\u0915`,moment(n,t,e){let i=Ce(t,e.z),s=Ce(n,e.z),r=i===P1(e),a=`${di(n,e)} \u092C\u091C\u0947`;return s===i?`${r?"\u0906\u091C ":""}${a}`:s-i===1&&jr(n,e.z).h<4?`${r?"\u0906\u091C ":""}${a} (${ta(s)})`:s-i===1?`${r?"\u0915\u0932":"\u0905\u0917\u0932\u0947 \u0926\u093F\u0928"} ${a}`:`${ta(s)} \u0915\u094B ${a}`},span:n=>{let t=Math.round(n/6e4);return`${Math.floor(t/60)} \u0918\u0902\u091F\u0947${t%60?` ${t%60} \u092E\u093F\u0928\u091F`:""}`},days:n=>n<0?"":p1(n),place:m1,city:mo,keys:n=>n.cc==="IN"&&ld[n.n],seen:n=>`${mo(n)} \u0938\u0947 \u0926\u0943\u0936\u094D\u092F`,tithi:_1,under:g1,nak:n=>Qr[n],name:Rh,plain:n=>n===14?"\u092A\u0942\u0930\u0947 \u091A\u093E\u0901\u0926 \u0915\u093E \u0926\u093F\u0928":n===29?"\u0907\u0938 \u0926\u093F\u0928 \u091A\u093E\u0901\u0926 \u0928\u0939\u0940\u0902 \u0926\u093F\u0916\u0924\u093E":`${n<15?"\u0905\u092E\u093E\u0935\u0938\u094D\u092F\u093E":"\u092A\u0942\u0930\u094D\u0923\u093F\u092E\u093E"} \u0915\u0947 \u092C\u093E\u0926 ${h1[n%15]} \u0926\u093F\u0928`,ends:(n,t,e,i)=>`${fi.plain(n)}\u0964 ${Ni[n]} ${fi.moment(t,e,i)} \u0924\u0915 \u0939\u0948${n===14?"\u0964 \u0909\u0938\u0940 \u092A\u0932 \u091A\u093E\u0901\u0926 \u0920\u0940\u0915 \u092A\u0942\u0930\u093E \u0939\u094B\u0924\u093E \u0939\u0948\u0964":n===29?"\u0964 \u0935\u0939\u0940 \u0905\u092E\u093E\u0935\u0938\u094D\u092F\u093E \u0915\u093E \u0920\u0940\u0915 \u092A\u0932 \u0939\u0948\u0964":`, \u0909\u0938\u0915\u0947 \u092C\u093E\u0926 ${Ni[(n+1)%30]} \u0936\u0941\u0930\u0942 \u0939\u094B\u0924\u0940 \u0939\u0948\u0964`}`,sky:(n,t,e,i)=>[`\u091A\u0902\u0926\u094D\u0930\u092E\u093E \u0938\u0942\u0930\u094D\u092F \u0938\u0947 ${Math.floor(n)}\xB0 \u0906\u0917\u0947 \u0939\u0948\u0964 \u0939\u0930 12\xB0 \u092A\u0930 \u090F\u0915 \u0924\u093F\u0925\u093F \u092A\u0942\u0930\u0940 \u0939\u094B\u0924\u0940 \u0939\u0948\u0964 \u092F\u0939 30 \u092E\u0947\u0902 \u0938\u0947 \u0924\u093F\u0925\u093F \u0928\u0902\u092C\u0930 ${t+1} \u0939\u0948\u0964`,`\u091A\u0902\u0926\u094D\u0930\u092E\u093E \u0915\u0947 \u092A\u0940\u091B\u0947 ${Qr[e]} \u0915\u0947 \u0924\u093E\u0930\u0947 \u0939\u0948\u0902\u0964 \u0909\u0938\u0915\u0947 \u0930\u093E\u0938\u094D\u0924\u0947 \u092E\u0947\u0902 \u0910\u0938\u0947 27 \u0928\u0915\u094D\u0937\u0924\u094D\u0930 \u0939\u0948\u0902\u0964 \u092A\u0941\u0930\u093E\u0928\u0940 \u0915\u0925\u093E \u092E\u0947\u0902 \u092F\u0947 27 \u092C\u0939\u0928\u0947\u0902 \u0939\u0948\u0902 \u0914\u0930 \u0938\u092C\u0915\u093E \u0935\u093F\u0935\u093E\u0939 \u091A\u0902\u0926\u094D\u0930\u092E\u093E \u0938\u0947 \u0939\u0941\u0906 \u0939\u0948\u0964`,`\u092F\u0939 \u0924\u093F\u0925\u093F ${fi.span(i)} \u0915\u0940 \u0939\u0948\u0964 \u0924\u093F\u0925\u093F 20 \u0938\u0947 27 \u0918\u0902\u091F\u0947 \u0924\u0915 \u0915\u0940 \u0939\u094B \u0938\u0915\u0924\u0940 \u0939\u0948, \u0915\u094D\u092F\u094B\u0902\u0915\u093F \u091A\u0902\u0926\u094D\u0930\u092E\u093E \u0939\u092E\u093E\u0930\u0947 \u092A\u093E\u0938 \u0939\u094B\u0928\u0947 \u092A\u0930 \u0924\u0947\u091C \u091A\u0932\u0924\u093E \u0939\u0948\u0964`],play:"\u092A\u0942\u0930\u093E \u092E\u0939\u0940\u0928\u093E \u091A\u0932\u093E\u090F\u0901",stop:"\u0930\u094B\u0915\u0947\u0902",fest:(n,t)=>fi.say(n.name,t),split:(n,t)=>_S[`${n} ${t}`]||"",say:(n,t)=>{let e=gS[n]||(/Ekadashi$/.test(n)?"\u092D\u0917\u0935\u093E\u0928 \u0935\u093F\u0937\u094D\u0923\u0941 \u0915\u093E \u0935\u094D\u0930\u0924, \u091A\u0902\u0926\u094D\u0930\u092E\u093E \u0915\u0947 \u0917\u094D\u092F\u093E\u0930\u0939\u0935\u0947\u0902 \u0926\u093F\u0928\u0964":"");return typeof e=="function"?e(t):e},breakIt:(n,t)=>`\u0935\u094D\u0930\u0924 ${n?"\u0915\u0932":"\u0905\u0917\u0932\u0947 \u0926\u093F\u0928"} ${t} \u0916\u094B\u0932\u0947\u0902\u0964`,thatIs:n=>`\u092A\u0942\u091C\u093E \u0915\u093E \u0938\u092E\u092F ${n} \u0939\u0948\u0964`,puja:(n,t)=>`${dd[n.name][0]}, ${t}\u0964`,breakFast:["\u090F\u0915\u093E\u0926\u0936\u0940 \u0915\u093E \u0935\u094D\u0930\u0924 \u0916\u094B\u0932\u0928\u0947 \u0915\u093E \u0938\u092E\u092F",n=>`${n}\u0964`],facts:{none:"\u0906\u091C \u0928\u0939\u0940\u0902",rise:"\u0938\u0942\u0930\u094D\u092F\u094B\u0926\u092F",set:"\u0938\u0942\u0930\u094D\u092F\u093E\u0938\u094D\u0924",moon:"\u091A\u0902\u0926\u094D\u0930\u094B\u0926\u092F",weather:"\u092E\u094C\u0938\u092E",now:"\u0905\u092D\u0940 \u092E\u094C\u0938\u092E",no:"\u092A\u0924\u093E \u0928\u0939\u0940\u0902 \u091A\u0932\u093E",from:(n,t)=>`${n} \u0938\u0947 ${t}`},sky_:n=>C1[n][0],pray:{title:n=>n?`${n} \u0915\u0947 \u0936\u0941\u092D \u0914\u0930 \u0905\u0936\u0941\u092D \u0938\u092E\u092F`:"\u0906\u091C \u0915\u0947 \u0936\u0941\u092D \u0914\u0930 \u0905\u0936\u0941\u092D \u0938\u092E\u092F",no:"\u0907\u0938 \u0926\u093F\u0928 \u092F\u0939\u093E\u0901 \u0938\u0942\u0930\u094D\u092F \u0928 \u0909\u0917\u0924\u093E \u0939\u0948 \u0928 \u0921\u0942\u092C\u0924\u093E \u0939\u0948, \u0907\u0938\u0932\u093F\u090F \u092A\u0942\u091C\u093E \u0915\u093E \u0938\u092E\u092F \u0928\u0939\u0940\u0902 \u0928\u093F\u0915\u093E\u0932\u093E \u091C\u093E \u0938\u0915\u0924\u093E\u0964",lead:"\u092A\u0930\u0902\u092A\u0930\u093E \u092E\u0947\u0902 \u0915\u0941\u091B \u0938\u092E\u092F \u092A\u0942\u091C\u093E \u0915\u0947 \u0932\u093F\u090F \u0905\u091A\u094D\u091B\u0947 \u092E\u093E\u0928\u0947 \u091C\u093E\u0924\u0947 \u0939\u0948\u0902, \u0914\u0930 \u0915\u0941\u091B \u0938\u092E\u092F \u092E\u0947\u0902 \u0932\u094B\u0917 \u0928\u092F\u093E \u0915\u093E\u092E \u0936\u0941\u0930\u0942 \u0928\u0939\u0940\u0902 \u0915\u0930\u0924\u0947\u0964 \u092F\u0947 \u0938\u092E\u092F \u0938\u0942\u0930\u094D\u092F \u0938\u0947 \u0924\u092F \u0939\u094B\u0924\u0947 \u0939\u0948\u0902, \u0907\u0938\u0932\u093F\u090F \u0939\u0930 \u0926\u093F\u0928 \u0914\u0930 \u0939\u0930 \u0936\u0939\u0930 \u092E\u0947\u0902 \u092C\u0926\u0932\u0924\u0947 \u0939\u0948\u0902\u0964 \u091A\u094C\u0918\u0921\u093C\u093F\u092F\u093E \u0926\u093F\u0928 \u092F\u093E \u0930\u093E\u0924 \u0915\u0947 \u0906\u0920 \u092C\u0930\u093E\u092C\u0930 \u0939\u093F\u0938\u094D\u0938\u094B\u0902 \u092E\u0947\u0902 \u0938\u0947 \u090F\u0915 \u0939\u0948\u0964",chog:n=>({2:["\u0905\u091A\u094D\u091B\u093E \u0938\u092E\u092F, \u0932\u093E\u092D \u091A\u094C\u0918\u0921\u093C\u093F\u092F\u093E","\u0939\u0930 \u0928\u0908 \u0936\u0941\u0930\u0941\u0906\u0924 \u0915\u0947 \u0932\u093F\u090F \u0905\u091A\u094D\u091B\u093E, \u0916\u093E\u0938\u0915\u0930 \u0915\u093E\u092E \u0914\u0930 \u092A\u0922\u093C\u093E\u0908 \u0915\u0947 \u0932\u093F\u090F\u0964"],3:["\u0905\u091A\u094D\u091B\u093E \u0938\u092E\u092F, \u0905\u092E\u0943\u0924 \u091A\u094C\u0918\u0921\u093C\u093F\u092F\u093E","\u0939\u0930 \u0928\u0908 \u0936\u0941\u0930\u0941\u0906\u0924 \u0915\u0947 \u0932\u093F\u090F \u0905\u091A\u094D\u091B\u093E\u0964"],5:["\u0905\u091A\u094D\u091B\u093E \u0938\u092E\u092F, \u0936\u0941\u092D \u091A\u094C\u0918\u0921\u093C\u093F\u092F\u093E","\u0939\u0930 \u0928\u0908 \u0936\u0941\u0930\u0941\u0906\u0924 \u0915\u0947 \u0932\u093F\u090F \u0905\u091A\u094D\u091B\u093E, \u0916\u093E\u0938\u0915\u0930 \u092A\u0942\u091C\u093E \u0914\u0930 \u0938\u0902\u0938\u094D\u0915\u093E\u0930 \u0915\u0947 \u0932\u093F\u090F\u0964"]})[n],best:(n,t)=>`\u0938\u092C\u0938\u0947 \u0905\u091A\u094D\u091B\u093E \u0939\u093F\u0938\u094D\u0938\u093E \u0905\u092D\u093F\u091C\u093F\u0924 \u092E\u0941\u0939\u0942\u0930\u094D\u0924 \u0939\u0948, ${n&&t?`${n} \u0938\u0947 ${t} \u092C\u091C\u0947 \u0924\u0915`:n?n+" \u092C\u091C\u0947 \u0938\u0947":t+" \u092C\u091C\u0947 \u0924\u0915"}\u0964`,dawn:["\u0938\u0941\u092C\u0939 \u0915\u0940 \u092A\u0942\u091C\u093E",n=>`\u092F\u0939 \u0938\u0942\u0930\u094D\u092F\u094B\u0926\u092F \u092A\u0930 \u0938\u092E\u093E\u092A\u094D\u0924 \u0939\u094B\u0924\u0940 \u0939\u0948\u0964 \u0905\u0917\u0930 \u0906\u092A \u091C\u0932\u094D\u0926\u0940 \u0909\u0920\u0924\u0947 \u0939\u0948\u0902, \u0924\u094B ${n} \u092C\u094D\u0930\u0939\u094D\u092E \u092E\u0941\u0939\u0942\u0930\u094D\u0924 \u0939\u0948, \u091C\u094B \u0927\u094D\u092F\u093E\u0928 \u0915\u0947 \u0932\u093F\u090F \u0938\u092C\u0938\u0947 \u0905\u091A\u094D\u091B\u093E \u0938\u092E\u092F \u0939\u0948\u0964`],fast:["\u090F\u0915\u093E\u0926\u0936\u0940 \u0915\u093E \u0935\u094D\u0930\u0924 \u0916\u094B\u0932\u0928\u0947 \u0915\u093E \u0938\u092E\u092F","\u0909\u0928\u0915\u0947 \u0932\u093F\u090F \u091C\u093F\u0928\u094D\u0939\u094B\u0902\u0928\u0947 \u090F\u0915 \u0926\u093F\u0928 \u092A\u0939\u0932\u0947 \u0935\u094D\u0930\u0924 \u0930\u0916\u093E \u0925\u093E\u0964"],puja:n=>[dd[n.name][0],dd[n.name][1]||`${Rh(n.of)} \u0915\u0940 \u092A\u0942\u091C\u093E \u0915\u0947 \u0932\u093F\u090F \u0938\u092C\u0938\u0947 \u0905\u091A\u094D\u091B\u093E \u0938\u092E\u092F\u0964`],pradosh:["\u092A\u094D\u0930\u0926\u094B\u0937 \u092A\u0942\u091C\u093E","\u092D\u0917\u0935\u093E\u0928 \u0936\u093F\u0935 \u0915\u0940 \u092A\u0942\u091C\u093E, \u0938\u0942\u0930\u094D\u092F\u093E\u0938\u094D\u0924 \u0915\u0947 \u092C\u093E\u0926\u0964"],noon:["\u0928\u092F\u093E \u0915\u093E\u092E \u0936\u0941\u0930\u0942 \u0915\u0930\u0928\u0947 \u0915\u093E \u0905\u091A\u094D\u091B\u093E \u0938\u092E\u092F",(n,t)=>t?`\u0905\u092D\u093F\u091C\u093F\u0924 \u092E\u0941\u0939\u0942\u0930\u094D\u0924, \u0926\u093F\u0928 \u0915\u093E \u092C\u0940\u091A \u0915\u093E \u0938\u092E\u092F\u0964 \u092F\u0939 ${n} \u0939\u0948, \u092A\u0930 \u0907\u0938\u0915\u0947 \u090F\u0915 \u0939\u093F\u0938\u094D\u0938\u0947 \u092E\u0947\u0902 ${t} \u0939\u0948\u0964`:"\u0905\u092D\u093F\u091C\u093F\u0924 \u092E\u0941\u0939\u0942\u0930\u094D\u0924, \u0926\u093F\u0928 \u0915\u093E \u092C\u0940\u091A \u0915\u093E \u0938\u092E\u092F\u0964"],dusk:["\u0936\u093E\u092E \u0915\u0940 \u092A\u0942\u091C\u093E","\u092F\u0939 \u0938\u0942\u0930\u094D\u092F\u093E\u0938\u094D\u0924 \u0938\u0947 \u0936\u0941\u0930\u0942 \u0939\u094B\u0924\u0940 \u0939\u0948\u0964"],rahu:["\u0928\u092F\u093E \u0915\u093E\u092E \u0936\u0941\u0930\u0942 \u0928 \u0915\u0930\u0947\u0902","\u0930\u093E\u0939\u0941 \u0915\u093E\u0932, \u092A\u0930\u0902\u092A\u0930\u093E \u092E\u0947\u0902 \u0905\u0936\u0941\u092D \u0938\u092E\u092F\u0964 \u091C\u094B \u0915\u093E\u092E \u092A\u0939\u0932\u0947 \u0938\u0947 \u091A\u0932 \u0930\u0939\u093E \u0939\u0948, \u0935\u0939 \u091A\u0932\u0924\u093E \u0930\u0939 \u0938\u0915\u0924\u093E \u0939\u0948\u0964","\u0930\u093E\u0939\u0941 \u0915\u093E\u0932"],yama:["\u0928\u092F\u093E \u0915\u093E\u092E \u0936\u0941\u0930\u0942 \u0928 \u0915\u0930\u0947\u0902","\u092F\u092E\u0917\u0902\u0921, \u090F\u0915 \u0914\u0930 \u0938\u092E\u092F \u091C\u093F\u0938\u0938\u0947 \u0932\u094B\u0917 \u092C\u091A\u0924\u0947 \u0939\u0948\u0902\u0964","\u092F\u092E\u0917\u0902\u0921"],moon:["\u091A\u093E\u0901\u0926 \u0928\u093F\u0915\u0932\u0924\u093E \u0939\u0948","\u091A\u093E\u0901\u0926 \u0928\u093F\u0915\u0932\u0924\u093E \u0939\u0948 \u0914\u0930 \u0935\u094D\u0930\u0924 \u0916\u0941\u0932\u0924\u093E \u0939\u0948","\u0932\u094B\u0917 \u091A\u093E\u0901\u0926 \u0926\u0947\u0916\u0915\u0930 \u0916\u093E\u0928\u093E \u0916\u093E\u0924\u0947 \u0939\u0948\u0902\u0964"],see:(n,t)=>` ${C1[n][1]} \u0915\u093E \u0905\u0928\u0941\u092E\u093E\u0928 \u0939\u0948, \u0907\u0938\u0932\u093F\u090F \u091A\u093E\u0901\u0926 ${t?"\u0936\u093E\u092F\u0926 \u0928 \u0926\u093F\u0916\u0947":"\u0926\u093F\u0916\u0928\u093E \u091A\u093E\u0939\u093F\u090F"}\u0964`,now:"\u0905\u092D\u0940",over:"\u0938\u092E\u093E\u092A\u094D\u0924",next:n=>`\u0905\u0917\u0932\u093E, ${n>=60?`${Math.floor(n/60)} \u0918\u0902\u091F\u0947${n%60?` ${n%60} \u092E\u093F\u0928\u091F`:""}`:`${n} \u092E\u093F\u0928\u091F`} \u092C\u093E\u0926`},words:(n,t,e,i,s,r,a)=>{let o=cd[(s.masa+11)%12];return[["\u0924\u093F\u0925\u093F",`${Ni[n]}, ${fi.moment(t,r,a)} \u0924\u0915`,"\u091A\u0902\u0926\u094D\u0930\u092E\u093E \u0915\u093E \u090F\u0915 \u0926\u093F\u0928\u0964 \u090F\u0915 \u0905\u092E\u093E\u0935\u0938\u094D\u092F\u093E \u0938\u0947 \u0905\u0917\u0932\u0940 \u0905\u092E\u093E\u0935\u0938\u094D\u092F\u093E \u0924\u0915 30 \u0924\u093F\u0925\u093F\u092F\u093E\u0901 \u0939\u094B\u0924\u0940 \u0939\u0948\u0902\u0964 \u091C\u092C \u091A\u0902\u0926\u094D\u0930\u092E\u093E \u0938\u0942\u0930\u094D\u092F \u0938\u0947 12\xB0 \u0914\u0930 \u0906\u0917\u0947 \u0928\u093F\u0915\u0932 \u091C\u093E\u0924\u093E \u0939\u0948, \u0924\u092C \u0928\u0908 \u0924\u093F\u0925\u093F \u0936\u0941\u0930\u0942 \u0939\u094B\u0924\u0940 \u0939\u0948\u0964"],["\u0928\u0915\u094D\u0937\u0924\u094D\u0930",`${Qr[e]}, ${fi.moment(i,r,a)} \u0924\u0915`,`\u091A\u0902\u0926\u094D\u0930\u092E\u093E \u0915\u0947 \u092A\u0940\u091B\u0947 \u0926\u093F\u0916\u0928\u0947 \u0935\u093E\u0932\u0947 \u0924\u093E\u0930\u094B\u0902 \u0915\u093E \u0938\u092E\u0942\u0939\u0964 \u0915\u0941\u0932 27 \u0928\u0915\u094D\u0937\u0924\u094D\u0930 \u0939\u0948\u0902 \u0914\u0930 \u091A\u0902\u0926\u094D\u0930\u092E\u093E \u0939\u0930 \u090F\u0915 \u092E\u0947\u0902 \u0932\u0917\u092D\u0917 \u090F\u0915 \u0926\u093F\u0928 \u0930\u0939\u0924\u093E \u0939\u0948\u0964 \u0907\u0938\u0947 \u092A\u0939\u091A\u093E\u0928\u0928\u0947 \u0915\u0947 \u0932\u093F\u090F \u0906\u0938\u092E\u093E\u0928 \u092E\u0947\u0902 \u092F\u0939 \u0916\u094B\u091C\u0947\u0902\u0964 ${mS[e]}\u0964`],["\u092E\u0939\u0940\u0928\u093E",`${ud(s.masa,s.extra)}, \u0935\u093F\u0915\u094D\u0930\u092E \u0938\u0902\u0935\u0924 ${s.year}`,`\u0909\u0924\u094D\u0924\u0930 \u092D\u093E\u0930\u0924 \u092E\u0947\u0902 \u092E\u0939\u0940\u0928\u093E \u092A\u0942\u0930\u094D\u0923\u093F\u092E\u093E \u092A\u0930 \u0938\u092E\u093E\u092A\u094D\u0924 \u0939\u094B\u0924\u093E \u0939\u0948\u0964 \u0917\u0941\u091C\u0930\u093E\u0924 \u0914\u0930 \u092E\u0939\u093E\u0930\u093E\u0937\u094D\u091F\u094D\u0930 \u092E\u0947\u0902 \u0935\u0939 \u0905\u092E\u093E\u0935\u0938\u094D\u092F\u093E \u092A\u0930 \u0938\u092E\u093E\u092A\u094D\u0924 \u0939\u094B\u0924\u093E \u0939\u0948${s.dark&&!s.extra?`, \u0907\u0938\u0932\u093F\u090F \u0935\u0939\u093E\u0901 \u0907\u0938 \u0926\u093F\u0928 ${o} \u0915\u093E \u092E\u0939\u0940\u0928\u093E \u0939\u0940 \u0939\u0948`:""}\u0964`],["\u092E\u0941\u0939\u0942\u0930\u094D\u0924","\u0926\u093F\u0928 \u0915\u093E \u090F\u0915 \u0939\u093F\u0938\u094D\u0938\u093E","\u0926\u093F\u0928 \u0914\u0930 \u0930\u093E\u0924, \u0926\u094B\u0928\u094B\u0902 \u0915\u094B 15 \u092C\u0930\u093E\u092C\u0930 \u0939\u093F\u0938\u094D\u0938\u094B\u0902 \u092E\u0947\u0902 \u092C\u093E\u0901\u091F\u093E \u091C\u093E\u0924\u093E \u0939\u0948\u0964 \u092E\u094C\u0938\u092E \u0915\u0947 \u0938\u093E\u0925 \u092F\u0947 \u0939\u093F\u0938\u094D\u0938\u0947 \u091B\u094B\u091F\u0947 \u092F\u093E \u092C\u0921\u093C\u0947 \u0939\u094B\u0924\u0947 \u0939\u0948\u0902, \u0907\u0938\u0932\u093F\u090F \u092A\u0942\u091C\u093E \u0915\u093E \u0938\u092E\u092F \u0939\u0930 \u0926\u093F\u0928 \u0914\u0930 \u0939\u0930 \u0936\u0939\u0930 \u092E\u0947\u0902 \u092C\u0926\u0932\u0924\u093E \u0939\u0948\u0964"]]},next:{ekadashi:"\u0905\u0917\u0932\u0940 \u090F\u0915\u093E\u0926\u0936\u0940",today:"\u090F\u0915\u093E\u0926\u0936\u0940 \u0935\u094D\u0930\u0924",festival:"\u0905\u0917\u0932\u093E \u0924\u094D\u092F\u094B\u0939\u093E\u0930",travel:"\u0906\u091C \u0915\u0940 \u092F\u093E\u0924\u094D\u0930\u093E",not:(n,t)=>{let e=["\u0909\u0924\u094D\u0924\u0930","","\u092A\u0942\u0930\u094D\u0935","","\u0926\u0915\u094D\u0937\u093F\u0923","","\u092A\u0936\u094D\u091A\u093F\u092E"][n];return t?`${e} \u0914\u0930 \u0926\u0915\u094D\u0937\u093F\u0923 \u0915\u0940 \u0913\u0930 \u0928\u0939\u0940\u0902`:`${e} \u092E\u0947\u0902 \u0926\u093F\u0936\u093E\u0936\u0942\u0932`},panchak:["\u0905\u0917\u0932\u093E \u092A\u0902\u091A\u0915","\u0905\u092D\u0940 \u092A\u0902\u091A\u0915 \u0939\u0948"],from:(n,t)=>`\u0906\u091C ${di(n,t)} \u0938\u0947`,until:(n,t,e)=>{let i=Ce(n,e.z);return`${i-Ce(t,e.z)>1?`${hd(i)}, ${ta(i)}, ${di(n,e)}`:fi.moment(n,t,e)} \u0924\u0915`}},and:" \u0914\u0930 ",stop_:"\u0964",ask:{day:["\u0906\u091C \u0915\u094C\u0928 \u0938\u093E \u0926\u093F\u0928 \u0939\u0948?",n=>`\u092A\u0902\u091A\u093E\u0902\u0917 \u092E\u0947\u0902 ${ud(n.masa,n.extra)} \u092E\u0939\u0940\u0928\u0947 \u0915\u093E ${n.dark?"\u0915\u0943\u0937\u094D\u0923":"\u0936\u0941\u0915\u094D\u0932"} \u092A\u0915\u094D\u0937 \u091A\u0932 \u0930\u0939\u093E \u0939\u0948, \u0935\u093F\u0915\u094D\u0930\u092E \u0938\u0902\u0935\u0924 ${n.year}\u0964`],tithi:["\u0906\u091C \u0915\u094C\u0928 \u0938\u0940 \u0924\u093F\u0925\u093F \u0939\u0948?",n=>`\u0907\u0938\u0915\u0947 \u092C\u093E\u0926 ${Ni[(n+1)%30]} \u0936\u0941\u0930\u0942 \u0939\u094B\u0924\u0940 \u0939\u0948\u0964`],fest:["\u0906\u091C \u0915\u094C\u0928 \u0938\u093E \u0935\u094D\u0930\u0924 \u092F\u093E \u0924\u094D\u092F\u094B\u0939\u093E\u0930 \u0939\u0948?","\u0915\u094B\u0908 \u092C\u0921\u093C\u093E \u0935\u094D\u0930\u0924 \u092F\u093E \u0924\u094D\u092F\u094B\u0939\u093E\u0930 \u0928\u0939\u0940\u0902",(n,t,e)=>`\u0905\u0917\u0932\u093E \u0935\u094D\u0930\u0924 \u092F\u093E \u0924\u094D\u092F\u094B\u0939\u093E\u0930 ${n} \u0939\u0948, ${t} \u0915\u094B, ${e}\u0964`],next:["\u0915\u0932 \u0915\u094D\u092F\u093E \u0939\u0948?",n=>`\u0938\u0942\u0930\u094D\u092F\u094B\u0926\u092F \u0915\u0947 \u0938\u092E\u092F ${Ni[n]} \u0924\u093F\u0925\u093F\u0964`,"\u0915\u094B\u0908 \u092C\u0921\u093C\u093E \u0935\u094D\u0930\u0924 \u092F\u093E \u0924\u094D\u092F\u094B\u0939\u093E\u0930 \u0928\u0939\u0940\u0902\u0964"]},kind:{ekadashi:{name:vS,line:"\u092D\u0917\u0935\u093E\u0928 \u0935\u093F\u0937\u094D\u0923\u0941 \u0915\u093E \u0935\u094D\u0930\u0924\u0964",what:"\u0939\u0930 \u0905\u092E\u093E\u0935\u0938\u094D\u092F\u093E \u0914\u0930 \u0939\u0930 \u092A\u0942\u0930\u094D\u0923\u093F\u092E\u093E \u0915\u0947 \u092C\u093E\u0926 \u0915\u093E \u0917\u094D\u092F\u093E\u0930\u0939\u0935\u093E\u0901 \u0926\u093F\u0928, \u0907\u0938\u0932\u093F\u090F \u092F\u0939 \u092E\u0939\u0940\u0928\u0947 \u092E\u0947\u0902 \u0926\u094B \u092C\u093E\u0930 \u0906\u0924\u093E \u0939\u0948\u0964 \u092F\u0939 \u0926\u093F\u0928 \u092D\u0917\u0935\u093E\u0928 \u0935\u093F\u0937\u094D\u0923\u0941 \u0915\u093E \u0939\u0948\u0964",make:["\u092C\u0939\u0941\u0924 \u0938\u0947 \u0932\u094B\u0917 \u0935\u094D\u0930\u0924 \u0930\u0916\u0924\u0947 \u0939\u0948\u0902\u0964 \u0915\u0941\u091B \u092C\u093F\u0928\u093E \u0905\u0928\u094D\u0928 \u0914\u0930 \u091C\u0932 \u0915\u0947 \u0930\u0939\u0924\u0947 \u0939\u0948\u0902, \u0915\u0941\u091B \u0915\u0947\u0935\u0932 \u091C\u0932 \u0932\u0947\u0924\u0947 \u0939\u0948\u0902 \u0914\u0930 \u0915\u0941\u091B \u0915\u0947\u0935\u0932 \u092B\u0932\u0964","\u091C\u094B \u090F\u0915 \u0938\u092E\u092F \u092D\u094B\u091C\u0928 \u0915\u0930\u0924\u0947 \u0939\u0948\u0902, \u0935\u0947 \u0905\u0928\u093E\u091C, \u091A\u093E\u0935\u0932 \u0914\u0930 \u0926\u093E\u0932\u0947\u0902 \u0928\u0939\u0940\u0902 \u0916\u093E\u0924\u0947\u0964","\u0932\u094B\u0917 \u092D\u0917\u0935\u093E\u0928 \u0935\u093F\u0937\u094D\u0923\u0941 \u0915\u0940 \u092A\u0942\u091C\u093E \u0914\u0930 \u092D\u091C\u0928 \u0915\u0930\u0924\u0947 \u0939\u0948\u0902\u0964","\u0935\u094D\u0930\u0924 \u0905\u0917\u0932\u0947 \u0926\u093F\u0928 \u090F\u0915 \u0924\u092F \u0938\u092E\u092F \u0915\u0947 \u092D\u0940\u0924\u0930 \u0916\u094B\u0932\u093E \u091C\u093E\u0924\u093E \u0939\u0948\u0964"]},pradosh:{name:"\u092A\u094D\u0930\u0926\u094B\u0937 \u0935\u094D\u0930\u0924",line:"\u0936\u093E\u092E \u0915\u094B \u092D\u0917\u0935\u093E\u0928 \u0936\u093F\u0935 \u0915\u0940 \u092A\u0942\u091C\u093E\u0964",what:"\u0939\u0930 \u0905\u092E\u093E\u0935\u0938\u094D\u092F\u093E \u0914\u0930 \u0939\u0930 \u092A\u0942\u0930\u094D\u0923\u093F\u092E\u093E \u0915\u0947 \u092C\u093E\u0926 \u0915\u093E \u0924\u0947\u0930\u0939\u0935\u093E\u0901 \u0926\u093F\u0928\u0964 \u092A\u094D\u0930\u0926\u094B\u0937 \u0915\u093E \u0905\u0930\u094D\u0925 \u0939\u0948 \u0930\u093E\u0924 \u0915\u093E \u092A\u0939\u0932\u093E \u0939\u093F\u0938\u094D\u0938\u093E\u0964",make:["\u092C\u0939\u0941\u0924 \u0938\u0947 \u0932\u094B\u0917 \u0926\u093F\u0928 \u092E\u0947\u0902 \u0935\u094D\u0930\u0924 \u0930\u0916\u0924\u0947 \u0939\u0948\u0902\u0964","\u0938\u0942\u0930\u094D\u092F\u093E\u0938\u094D\u0924 \u0915\u0947 \u092C\u093E\u0926 \u092D\u0917\u0935\u093E\u0928 \u0936\u093F\u0935 \u0915\u0940 \u092A\u0942\u091C\u093E \u0939\u094B\u0924\u0940 \u0939\u0948\u0964"]},purnima:{name:"\u092A\u0942\u0930\u094D\u0923\u093F\u092E\u093E",line:"\u092A\u0942\u0930\u093E \u091A\u093E\u0901\u0926\u0964",what:"\u092A\u0942\u0930\u0947 \u091A\u093E\u0901\u0926 \u0915\u093E \u0926\u093F\u0928\u0964",make:["\u092C\u0939\u0941\u0924 \u0938\u0947 \u0932\u094B\u0917 \u0935\u094D\u0930\u0924 \u0930\u0916\u0924\u0947 \u0939\u0948\u0902\u0964 \u091C\u092C \u092A\u0942\u0930\u094D\u0923\u093F\u092E\u093E \u091C\u0932\u094D\u0926\u0940 \u0936\u0941\u0930\u0942 \u0939\u094B \u091C\u093E\u0924\u0940 \u0939\u0948, \u0924\u092C \u0915\u0941\u091B \u0932\u094B\u0917 \u090F\u0915 \u0926\u093F\u0928 \u092A\u0939\u0932\u0947 \u0935\u094D\u0930\u0924 \u0930\u0916\u0924\u0947 \u0939\u0948\u0902\u0964","\u092A\u0930\u093F\u0935\u093E\u0930 \u0907\u0938 \u0926\u093F\u0928 \u092F\u093E \u090F\u0915 \u0926\u093F\u0928 \u092A\u0939\u0932\u0947 \u0938\u0924\u094D\u092F\u0928\u093E\u0930\u093E\u092F\u0923 \u0915\u0940 \u092A\u0942\u091C\u093E \u0915\u0930\u0924\u0947 \u0939\u0948\u0902\u0964","\u0915\u0941\u091B \u0932\u094B\u0917 \u0928\u0926\u0940 \u092F\u093E \u092E\u0902\u0926\u093F\u0930 \u0915\u0947 \u0915\u0941\u0902\u0921 \u092E\u0947\u0902 \u0938\u094D\u0928\u093E\u0928 \u0915\u0930\u0924\u0947 \u0939\u0948\u0902\u0964"]},sankashti:{name:"\u0938\u0902\u0915\u0937\u094D\u091F\u0940 \u091A\u0924\u0941\u0930\u094D\u0925\u0940",line:"\u0917\u0923\u0947\u0936 \u091C\u0940 \u0915\u093E \u0935\u094D\u0930\u0924, \u091A\u093E\u0901\u0926 \u0928\u093F\u0915\u0932\u0928\u0947 \u0924\u0915\u0964",what:"\u0939\u0930 \u092A\u0942\u0930\u094D\u0923\u093F\u092E\u093E \u0915\u0947 \u092C\u093E\u0926 \u0915\u093E \u091A\u094C\u0925\u093E \u0926\u093F\u0928\u0964 \u092F\u0939 \u0926\u093F\u0928 \u0917\u0923\u0947\u0936 \u091C\u0940 \u0915\u093E \u0939\u0948, \u091C\u094B \u092C\u093E\u0927\u093E\u090F\u0901 \u0926\u0942\u0930 \u0915\u0930\u0924\u0947 \u0939\u0948\u0902\u0964",make:["\u0932\u094B\u0917 \u0926\u093F\u0928 \u092D\u0930 \u0935\u094D\u0930\u0924 \u0930\u0916\u0924\u0947 \u0939\u0948\u0902\u0964","\u0936\u093E\u092E \u0915\u094B \u0917\u0923\u0947\u0936 \u091C\u0940 \u0915\u0940 \u092A\u0942\u091C\u093E \u0915\u0930\u0924\u0947 \u0939\u0948\u0902 \u0914\u0930 \u091A\u093E\u0901\u0926 \u0915\u0940 \u0930\u093E\u0939 \u0926\u0947\u0916\u0924\u0947 \u0939\u0948\u0902\u0964","\u091A\u093E\u0901\u0926 \u0926\u0947\u0916\u0928\u0947 \u0915\u0947 \u092C\u093E\u0926 \u0916\u093E\u0928\u093E \u0916\u093E\u0924\u0947 \u0939\u0948\u0902\u0964"]},amavasya:{name:"\u0905\u092E\u093E\u0935\u0938\u094D\u092F\u093E",line:"\u092A\u093F\u0924\u0930\u094B\u0902 \u0915\u094B \u092F\u093E\u0926 \u0915\u0930\u0928\u0947 \u0915\u093E \u0926\u093F\u0928\u0964",what:"\u0935\u0939 \u0926\u093F\u0928 \u091C\u092C \u091A\u093E\u0901\u0926 \u0926\u093F\u0916\u093E\u0908 \u0928\u0939\u0940\u0902 \u0926\u0947\u0924\u093E\u0964",make:["\u092A\u0930\u093F\u0935\u093E\u0930 \u0905\u092A\u0928\u0947 \u092A\u093F\u0924\u0930\u094B\u0902 \u0915\u094B \u092F\u093E\u0926 \u0915\u0930\u0924\u0947 \u0939\u0948\u0902 \u0914\u0930 \u091C\u0932, \u091A\u093E\u0935\u0932 \u0914\u0930 \u0915\u093E\u0932\u0947 \u0924\u093F\u0932 \u091A\u0922\u093C\u093E\u0924\u0947 \u0939\u0948\u0902\u0964","\u0915\u0941\u091B \u0932\u094B\u0917 \u0935\u094D\u0930\u0924 \u092D\u0940 \u0930\u0916\u0924\u0947 \u0939\u0948\u0902\u0964"]},festival:{name:"\u0905\u0917\u0932\u093E \u0924\u094D\u092F\u094B\u0939\u093E\u0930"}},guide:{fasts:(n,t,e)=>`\u0935\u094D\u0930\u0924 \u0938\u0942\u0930\u094D\u092F\u094B\u0926\u092F \u0938\u0947 \u0936\u0941\u0930\u0942 \u0939\u094B\u0924\u093E \u0939\u0948, ${n} \u092C\u091C\u0947\u0964 \u0907\u0938\u0947 ${t} \u0915\u094B ${e} \u0916\u094B\u0932\u0947\u0902\u0964`,also:n=>`\u0915\u0941\u091B \u0932\u094B\u0917 ${n} \u0915\u094B \u0935\u094D\u0930\u0924 \u0930\u0916\u0924\u0947 \u0939\u0948\u0902\u0964`,pray:n=>`\u092A\u0942\u091C\u093E \u0915\u093E \u0938\u092E\u092F ${n} \u0939\u0948\u0964`,moon:n=>`\u091A\u0902\u0926\u094D\u0930\u094B\u0926\u092F ${n} \u092C\u091C\u0947 \u0939\u0948\u0964`,title:"\u0924\u094D\u092F\u094B\u0939\u093E\u0930",what:"\u0932\u094B\u0917 \u0915\u094D\u092F\u093E \u0915\u0930\u0924\u0947 \u0939\u0948\u0902",after:"\u0907\u0938\u0915\u0947 \u092C\u093E\u0926",wait:"\u0924\u093E\u0930\u0940\u0916\u0947\u0902 \u0928\u093F\u0915\u093E\u0932\u0940 \u091C\u093E \u0930\u0939\u0940 \u0939\u0948\u0902\u0964",other:"\u0907\u0938\u094D\u0915\u0949\u0928 \u091C\u0948\u0938\u0947 \u0915\u0941\u091B \u0938\u0902\u092A\u094D\u0930\u0926\u093E\u092F \u0926\u093F\u0928 \u0915\u0940 \u0917\u093F\u0928\u0924\u0940 \u0905\u0932\u0917 \u0924\u0930\u0939 \u0938\u0947 \u0915\u0930\u0924\u0947 \u0939\u0948\u0902 \u0914\u0930 \u090F\u0915 \u0926\u093F\u0928 \u092C\u093E\u0926 \u0935\u094D\u0930\u0924 \u0930\u0916 \u0938\u0915\u0924\u0947 \u0939\u0948\u0902\u0964",show:"\u092F\u0939 \u0926\u093F\u0928 \u0926\u0947\u0916\u0947\u0902",all:"\u0938\u092D\u0940 \u0924\u093E\u0930\u0940\u0916\u0947\u0902",close:"\u092C\u0902\u0926 \u0915\u0930\u0947\u0902",short:n=>Rh(n).replace(/ एकादशी$/,""),url:n=>({ekadashi:"hi/ekadashi-kab-hai/",purnima:"hi/purnima-kab-hai/",amavasya:"hi/amavasya-kab-hai/",pradosh:"hi/pradosh-vrat-kab-hai/",sankashti:"hi/sankashti-chaturthi-kab-hai/"})[n]},pick:{none:"\u0907\u0938 \u0928\u093E\u092E \u0915\u093E \u0936\u0939\u0930 \u0928\u0939\u0940\u0902 \u092E\u093F\u0932\u093E\u0964 \u092A\u093E\u0938 \u0915\u093E \u0915\u094B\u0908 \u092C\u0921\u093C\u093E \u0936\u0939\u0930 \u0932\u093F\u0916\u0947\u0902\u0964",no:"\u092F\u0939 \u092C\u094D\u0930\u093E\u0909\u091C\u0930 \u0932\u094B\u0915\u0947\u0936\u0928 \u0928\u0939\u0940\u0902 \u092C\u0924\u093E\u0924\u093E\u0964 \u0905\u092A\u0928\u0947 \u0936\u0939\u0930 \u0915\u093E \u0928\u093E\u092E \u0932\u093F\u0916\u0947\u0902\u0964",look:"\u0906\u092A\u0915\u0940 \u091C\u0917\u0939 \u0916\u094B\u091C\u0940 \u091C\u093E \u0930\u0939\u0940 \u0939\u0948\u0964",off:"\u0907\u0938 \u092A\u0947\u091C \u0915\u0947 \u0932\u093F\u090F \u0932\u094B\u0915\u0947\u0936\u0928 \u092C\u0902\u0926 \u0939\u0948\u0964 \u0905\u092A\u0928\u0947 \u0936\u0939\u0930 \u0915\u093E \u0928\u093E\u092E \u0932\u093F\u0916\u0947\u0902\u0964"}};var jt=typeof document<"u"&&document.documentElement.lang==="hi"?fi:sn;var md=jt.lang==="hi",MS=n=>md&&Intl.Segmenter?[...new Intl.Segmenter("hi").segment(n)].map(t=>t.segment):[...n],Re=Math.PI/180,Xe=(n,t,e)=>new V(n,t,e),SS=Ah(),bS=23.857,is=16*Re,Ph=10,pi=5.1,ss=.56,sa="#f7f1e3",pd="#ffb627",I1="#ff86ab",AS="#06323f",gd=n=>{let t=Ns(SS,n),e=Math.hypot(t.x,t.y,t.z);return Xe(t.x/e,t.z/e,-t.y/e)},Ih=(n,t,e,i)=>gd({x:n,y:t,z:e,t:i}),wS=n=>n<.5?4*n**3:1-(2-2*n)**3/2;function TS(n,t,e,i,s,r){let a=s<180,o=Math.cos(s*Re);n.save(),n.translate(t,e),a===!!r&&n.scale(-1,1),n.beginPath(),n.arc(0,0,i,-Math.PI/2,Math.PI/2),n.ellipse(0,0,i*Math.abs(o),i,0,Math.PI/2,-Math.PI/2,o>0),n.fill(),n.restore()}var D1={v:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",f:`
varying vec3 p;uniform sampler2D map,nor;uniform vec3 L,C;uniform float rad,hasN,shine;
vec4 tx(sampler2D t,vec2 u){vec2 a=dFdx(u),b=dFdy(u);a.x-=floor(a.x+.5);b.x-=floor(b.x+.5);return textureGrad(t,u,a,b);}
void main(){vec3 q=normalize(p);vec2 u=vec2(atan(-q.z,q.x)/6.2831853+.5,asin(clamp(q.y,-1.,1.))/3.14159265+.5);
vec3 e=normalize(vec3(q.z,0.,-q.x)+1e-6),n0=cross(q,e);vec2 g=(tx(nor,u).xy*2.-1.)*hasN;g=sign(g)*g*g*.9*1.7;vec3 n=normalize(q-g.x*e-g.y*n0),v=normalize(C-q*rad);
vec3 al=pow(tx(map,u).rgb,vec3(2.5));float m0=max(dot(n,L),0.),m=max(dot(q,v),.02),k=smoothstep(-.03,.06,dot(q,L));
vec3 lit=al*vec3(1.05,1.,.92)*(1.95*m0/(m0+m+.06))*k;vec3 dark=vec3(.0035,.026,.036)+al*vec3(.02,.05,.06)*shine;
gl_FragColor=vec4(pow(lit+dark*(1.-k*.8),vec3(1./2.2)),1.);}`},L1={v:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",f:`
varying vec3 p;uniform sampler2D map;uniform vec3 L,P;uniform float op;
void main(){vec3 q=normalize(p);float x=atan(-q.z,q.x)/6.2831853+.5;vec2 u=vec2(x,asin(clamp(q.y,-1.,1.))/3.14159265+.5),a=dFdx(u),b=dFdy(u);a.x-=floor(a.x+.5);b.x-=floor(b.x+.5);
vec3 c=pow(textureGrad(map,u,a,b).rgb,vec3(2.));float k=smoothstep(-.12,.25,dot(q,L));c=c*(.16+1.5*k);float d=distance(q,P);c=mix(vec3(1.,.47,.02),c,smoothstep(.10,.125,d));c=mix(c,vec3(1.),smoothstep(.10,.115,d)*(1.-smoothstep(.15,.17,d)));gl_FragColor=vec4(pow(c,vec3(1./2.2)),op);}`},Dh=(n,t,e)=>{let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new Ua(i);return s.colorSpace=cn,s.anisotropy=8,s};function N1(n,t){let e=new Il({canvas:n,antialias:!0,alpha:!0,powerPreference:"high-performance"});e.autoClear=!1,e.setClearColor(0,0);let i=new Ra,s=new je(30,1,.1,400),r=new je(15,1,.1,400),a=new ka,o=new ti;i.add(o),r.layers.set(1);let c={s:0,from:0,to:0,t0:0,w:1,h:1,box:[0,0,1,1],lat:47,lon:8,up:1,d:new Date,dirty:!0,inset:null},l=0,h=new vs(new Uint8Array([128,128,128,255]),1,1),u=new vs(new Uint8Array([170,168,162,255]),1,1);h.needsUpdate=u.needsUpdate=!0;let d=(at,K)=>a.load("data/"+at,Tt=>{Tt.anisotropy=8,Tt.wrapS=cr,K(Tt),Yt()}),f=new tn({vertexShader:D1.v,fragmentShader:D1.f,uniforms:{map:{value:u},nor:{value:h},L:{value:Xe(1,0,0)},C:{value:Xe(0,0,1)},rad:{value:ss},hasN:{value:0},shine:{value:0}}}),p=new ke(new yr(ss,128,64),f);p.layers.enable(1),p.renderOrder=5,i.add(p),d("moon-s.webp",at=>{f.uniforms.map.value===u&&(f.uniforms.map.value=at),d("moon.webp",K=>f.uniforms.map.value=K),d("moon-n.webp",K=>{f.uniforms.nor.value=K,f.uniforms.hasN.value=1})});let x=new tn({vertexShader:L1.v,fragmentShader:L1.f,transparent:!0,uniforms:{map:{value:u},L:{value:Xe(1,0,0)},P:{value:Xe(1,0,0)},op:{value:0}}}),m=new ke(new yr(.82,64,32),x);m.renderOrder=5,i.add(m),d("earth.webp",at=>x.uniforms.map.value=at);let g=[],S=(at,K=1)=>(at.transparent=!0,at.depthWrite=!1,g.push([at,K]),at),T=(at,K)=>S(new _r({side:2,...at}),K),w=(at,K,Tt=1)=>(at.rotation.x=-Math.PI/2,at.position.y=K,at.renderOrder=Tt,at),E=Dh(256,256,(at,K)=>{let Tt=at.createRadialGradient(K/2,K/2,0,K/2,K/2,K/2);Tt.addColorStop(0,"#fff6d8"),Tt.addColorStop(.3,"#ffd569"),Tt.addColorStop(.36,pd),Tt.addColorStop(.4,"rgba(255,182,39,.38)"),Tt.addColorStop(1,"rgba(255,182,39,0)"),at.fillStyle=Tt,at.fillRect(0,0,K,K)}),A=new Da(S(new mr({map:E,depthTest:!1})));A.scale.setScalar(2.3),A.position.set(6.3*Math.cos(is),.05,-6.3*Math.sin(is)),A.renderOrder=6,i.add(A);let _=4.45,v=at=>Dh(2048,2048,(K,Tt)=>{let Ot=Tt/2,Vt=Ot/_;K.translate(Ot,Ot);for(let P=0;P<30;P++){let ae=-(is+P*12*Re),Jt=ae-12*Re,$t=(ae+Jt)/2,it=P*12+6;K.beginPath(),K.arc(0,0,4.35*Vt,ae,Jt,!0),K.arc(0,0,1.95*Vt,Jt,ae,!1),K.closePath(),K.fillStyle=at?pd:P<15?"#12718a":"#0a4c60",K.fill(),K.strokeStyle=AS,K.lineWidth=.035*Vt,K.stroke();let re=Math.cos($t),wt=Math.sin($t);K.fillStyle=at?"#8a5a00":"#052a36",K.beginPath(),K.arc(re*3.86*Vt,wt*3.86*Vt,.285*Vt,0,7),K.fill(),K.fillStyle=at?"#fffaf0":sa,TS(K,re*3.86*Vt,wt*3.86*Vt,.285*Vt,it,c.up<0),K.fillStyle=at?"#231500":sa,K.font=`700 ${.4*Vt}px Anek`,K.textAlign="center",K.textBaseline="middle",K.fillText(P%15+1,re*3.12*Vt,wt*3.12*Vt+.03*Vt)}if(!at)for(let[P,ae,Jt]of md?[["\u091A\u093E\u0901\u0926 \u092C\u0922\u093C\u0924\u093E \u0939\u0948",90,1],["\u091A\u093E\u0901\u0926 \u0918\u091F\u0924\u093E \u0939\u0948",270,-1]]:[["The Moon grows",90,1],["The Moon shrinks",270,-1]]){K.font=`600 ${.31*Vt}px Anek,AnekD`,K.fillStyle=sa;let $t=MS(P),it=$t.map(b=>K.measureText(b).width),re=it.reduce((b,y)=>b+y),wt=2.3*Vt,Ut=-re/2;for(let b=0;b<it.length;b++){let y=ae*Re-Jt*(Ut+it[b]/2)/wt;K.save(),K.translate(wt*Math.cos(y),-wt*Math.sin(y)),K.rotate(Jt>0?Math.PI/2-y:-Math.PI/2-y+Math.PI*2),K.fillText($t[b],0,0),K.restore(),Ut+=it[b]}}}),I=S(new tn({side:2,uniforms:{a:{value:null},b:{value:null},k:{value:0},op:{value:0}},vertexShader:"varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 q;uniform sampler2D a,b;uniform float k,op;void main(){vec2 u=q/${(2*_).toFixed(3)}+.5;vec4 x=texture2D(a,u),y=texture2D(b,u);float w=mod(atan(q.y,q.x)-${is.toFixed(5)}+12.5663706,6.2831853)/.20943951;vec4 c=(floor(w)==k)?y:x;gl_FragColor=vec4(c.rgb,c.a*op);
#include <colorspace_fragment>
}`})),R=w(new ke(new Ti(2*_,2*_),I),0);i.add(R);let N=()=>{for(let at of["a","b"])I.uniforms[at].value?.dispose(),I.uniforms[at].value=v(at==="b")},O=S(new tn({side:2,uniforms:{e:{value:0},op:{value:0}},vertexShader:"varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 q;uniform float e,op;void main(){float w=mod(atan(q.y,q.x)-${is.toFixed(5)}+12.5663706,6.2831853);if(w>e)discard;gl_FragColor=vec4(1.,.468,.0203,op);
#include <colorspace_fragment>
}`}));i.add(w(new ke(new Ss(1.22,1.62,160,1),O),.01,2));let L=(at,K,Tt)=>{let Ot=new ke(new Ti(1,K).translate(.5,0,0),T({color:at},Tt));return Ot.rotation.order="YXZ",Ot.rotation.x=-Math.PI/2,Ot.position.y=.02,Ot.renderOrder=3,i.add(Ot),Ot},B=L(pd,.05,1),W=L(sa,.05,1),Z=L(I1,.05,1);B.scale.x=6,B.rotation.y=is,i.add(w(new ke(new Ss(pi-.02,pi+.02,200,1),T({color:sa},.75)),0));let z=360/27*Re,tt=[],X=null,q=(at,K,Tt,Ot)=>new ke(new Ss(at,K,14,1,.006,z-.012),T({color:Tt},Ot));for(let at=0;at<27;at++){let K=new ti,Tt=q(7,8.25,at%2?"#0a4c60":"#0d5a70",1),Ot=q(8.31,Ph,"#073b4a",.9);K.add(w(Tt,0),w(Ot,0)),K.rotation.y=at*z+bS*Re,o.add(K);let Vt=(P,ae,Jt)=>{let $t=new ke(new Ti(ae,Jt),T({color:"#fff"},1));return $t.rotation.order="YXZ",$t.position.set(P*Math.cos(z/2),.015,-P*Math.sin(z/2)),$t.renderOrder=4,K.add($t),$t};tt.push({g:K,a:Tt,b:Ot,name:Vt(7.63,1.84,1.15),fig:Vt(9.16,1.62,1.62),i:at})}let lt=()=>{for(let at of tt)at.name.material.map=Dh(368,230,(K,Tt,Ot)=>{K.fillStyle="#fff",K.textAlign="center",K.textBaseline="middle";let Vt=(md?Qr:Kr)[at.i].split(" ");K.font="600 66px Anek,AnekD",Vt.forEach((P,ae)=>K.fillText(P,Tt/2,Ot/2+6+(ae-(Vt.length-1)/2)*68,Tt-52))}),at.name.material.needsUpdate=!0,X&&(at.fig.material.map=Dh(256,256,(K,Tt)=>{let Ot=X[at.i].flat(),Vt=Ot[0][0],P=b=>-(nn(b[0]-Vt+180,360)-180)*Math.cos(b[1]*Re),ae=b=>-b[1],Jt=Ot.map(P),$t=Ot.map(ae),it=(Math.min(...Jt)+Math.max(...Jt))/2,re=(Math.min(...$t)+Math.max(...$t))/2,wt=168/Math.max(5,Math.max(...Jt)-Math.min(...Jt),Math.max(...$t)-Math.min(...$t)),Ut=b=>[Tt/2+(P(b)-it)*wt,Tt/2+(ae(b)-re)*wt];K.strokeStyle="rgba(255,255,255,.6)",K.lineWidth=4;for(let b of X[at.i])K.beginPath(),b.forEach((y,U)=>K[U?"lineTo":"moveTo"](...Ut(y))),K.stroke();K.fillStyle="#fff";for(let b of Ot)K.beginPath(),K.arc(...Ut(b),Ot.length<3?13:10,0,7),K.fill()}),at.fig.material.needsUpdate=!0)},St=new tn({transparent:!0,depthWrite:!1,uniforms:{px:{value:1},op:{value:1},cut:{value:new Kt(-9,9)}},vertexShader:"attribute vec2 m;uniform float px;uniform vec2 cut;varying vec3 c;varying float a;void main(){float b=clamp(m.y,-.2,1.8);c=mix(vec3(.72,.85,1.),vec3(1.,.97,.9),smoothstep(-.1,.6,b));c=mix(c,vec3(1.,.72,.45),smoothstep(.7,1.7,b));float s=pow(1.36,5.8-m.x);a=clamp(.35+s*.16,.35,1.);gl_PointSize=px*clamp(1.2+s*.62,1.4,9.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);vec2 n=gl_Position.xy/gl_Position.w;a*=smoothstep(cut.x-.02,cut.x+.1,n.x)*smoothstep(cut.y+.02,cut.y-.05,n.y);}",fragmentShader:"varying vec3 c;varying float a;uniform float op;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c,a*op*smoothstep(1.,.35,d));}"});fetch("data/sky.json").then(at=>at.json()).then(at=>{let K=at.stars.length/4,Tt=new Float32Array(K*3),Ot=new Float32Array(K*2);for(let P=0;P<K;P++){let[ae,Jt,$t,it]=at.stars.slice(P*4,P*4+4);Tt.set([200*Math.cos(Jt*Re)*Math.cos(ae*Re),200*Math.sin(Jt*Re),-200*Math.cos(Jt*Re)*Math.sin(ae*Re)],P*3),Ot.set([$t,it],P*2)}let Vt=new fn;Vt.setAttribute("position",new dn(Tt,3)),Vt.setAttribute("m",new dn(Ot,2)),c.stars=new La(Vt,St),c.stars.frustumCulled=!1,c.stars.renderOrder=-2,o.add(c.stars),X=at.figures,lt(),Yt()});let te=Xe(),Y=new Rn,gt=Xe(0,1,0),At=Xe(),Ft=Xe(),_t=Xe(),H=new ve,fe=Xe();function Gt(at){c.d=at,c.dirty=!0;let K=gd(Sn(F.Sun,at,!0)),Tt=gd(pn(at)),Ot=is-Math.atan2(-K.z,K.x);o.rotation.y=Ot,Y.setFromAxisAngle(gt,Ot),c.sun=K.applyQuaternion(Y),c.moon=Tt.applyQuaternion(Y),p.position.copy(c.moon).multiplyScalar(pi);let Vt=(it,re,wt)=>{let Ut=sd(it,at),b=Ut.north,y=Math.hypot(b.x,b.y),U=(wt??Ut.spin)*Re,nt=[-b.y/y,b.x/y,0],et=[b.y*nt[2]-b.z*nt[1],b.z*nt[0]-b.x*nt[2],b.x*nt[1]-b.y*nt[0]],ht=Math.cos(U),ut=Math.sin(U);At.copy(Ih(nt[0]*ht+et[0]*ut,nt[1]*ht+et[1]*ut,nt[2]*ht+et[2]*ut,b.t)).applyQuaternion(Y),Ft.copy(Ih(b.x,b.y,b.z,b.t)).applyQuaternion(Y),_t.crossVectors(At,Ft),re.quaternion.setFromRotationMatrix(H.makeBasis(At,Ft,_t))};Vt(F.Moon,p),Vt(F.Earth,m);let P=(it,re)=>re.clone().applyQuaternion(it.quaternion.clone().invert());f.uniforms.L.value.copy(P(p,c.sun)),x.uniforms.L.value.copy(P(m,c.sun)),f.uniforms.shine.value=(1+c.sun.dot(c.moon))/2,c.e=Ve(at),c.n=mn(at),I.uniforms.k.value=Math.floor(c.e/12),O.uniforms.e.value=c.e*Re;let ae=Math.atan2(-c.moon.z,c.moon.x);W.rotation.y=Z.rotation.y=ae,W.scale.x=pi,Z.scale.x=7-pi-ss,Z.position.set((pi+ss)*Math.cos(ae),.02,-(pi+ss)*Math.sin(ae));let Jt=Math.floor(c.n/(360/27));for(let it of tt){let re=it.i===Jt;it.a.material.color.set(re?I1:it.i%2?"#0a4c60":"#0d5a70"),it.b.material.color.set(re?"#7c2f4c":"#073b4a"),it.name.material.color.set(re?"#2c0614":sa);let wt=nn((it.g.rotation.y+z/2+Ot)/Re,360),Ut=wt<180;for(let b of[it.name,it.fig])b.rotation.set(-Math.PI/2,z/2+(Ut?-Math.PI/2:Math.PI/2),0)}let $t=c.lat<0?-1:1;$t!==c.up&&(c.up=$t,I.uniforms.a.value&&N()),Yt()}function Et(){let[at,K,Tt,Ot]=c.box,Vt=wS(c.s),P=Math.tan(15*Re),ae=(Tt<Ot*1.15?72:54)*Re,Jt=2*ss*c.h/(2*P*.8*Math.min(Tt,Ot)),$t=Math.max(2*Ph*1.05*c.h/(2*P*Tt),2*Ph*1*c.h/(2*P*Ot)),it=c.moon.clone().multiplyScalar(pi),re=c.moon.clone().multiplyScalar(pi-Jt),wt=Xe(0,Math.sin(ae),Math.cos(ae)).multiplyScalar($t),Ut=Ih(0,0,1,c.d?pn(c.d).t:0).applyQuaternion(Y).multiplyScalar(c.up);s.position.lerpVectors(re,wt,Vt),s.up.lerpVectors(Ut,Xe(0,1,0),Vt).normalize(),s.fov=30,s.aspect=c.w/c.h,s.near=.05,s.setViewOffset(c.w,c.h,c.w/2-(at+Tt/2),c.h/2-(K+Ot/2),c.w,c.h),fe.copy(it).multiplyScalar(1-Vt).add(Xe(0,0,.42).multiplyScalar(Vt)),s.lookAt(fe),s.updateMatrixWorld(),c.stars&&c.stars.position.copy(s.position).applyQuaternion(Y.clone().invert()),St.uniforms.op.value=1-.72*Vt;let b=Math.max(0,(Vt-.35)/.65);for(let[y,U]of g)y.uniforms?y.uniforms.op.value=U*b:y.opacity=U*b,y.visible=b>0;x.uniforms.op.value=b,m.visible=b>0,f.uniforms.C.value.copy(p.worldToLocal(s.position.clone())),p.updateMatrixWorld(),i.updateMatrixWorld()}let kt=at=>{let K=at.clone().project(s);return[(K.x+1)/2*c.w,(1-K.y)/2*c.h]};function Dt(){l=0;let at=performance.now();if(c.s!==c.to){let K=Math.min(1,(at-c.t0)/c.len);c.s=c.from+(c.to-c.from)*K,c.dirty=!0}if(!(!c.moon||!c.dirty)){if(c.dirty=!1,Et(),e.setScissorTest(!1),e.setViewport(0,0,c.w,c.h),e.clear(),e.render(i,s),c.inset&&c.s>.6){let[K,Tt,Ot]=c.inset;r.position.set(0,0,0),r.up.copy(Ih(0,0,1,pn(c.d).t).applyQuaternion(Y).multiplyScalar(c.up)),r.fov=2*Math.atan(ss*1.06/pi)/Re,r.lookAt(p.position),r.updateProjectionMatrix(),f.uniforms.C.value.copy(p.worldToLocal(Xe(0,0,0))),e.setScissorTest(!0),e.setScissor(K,c.h-Tt-Ot,Ot,Ot),e.setViewport(K,c.h-Tt-Ot,Ot,Ot),e.clear(),e.render(i,r),e.setScissorTest(!1)}t?.({s:c.s,moon:kt(p.position),sun:kt(A.position),earth:kt(Xe(0,0,0)),ring:kt(c.moon.clone().setY(0).normalize().multiplyScalar(Ph+1.3)),px:c.h/(2*Math.tan(15*Re))/s.position.distanceTo(p.position)*ss}),c.s!==c.to&&Yt()}}let Yt=()=>{c.dirty=!0,l||(l=requestAnimationFrame(Dt))},Qt=new Ga,Pe=new xn(Xe(0,1,0),0);return{A:c,set:Gt,go:Yt,pick:(at,K)=>{Qt.setFromCamera(new Kt(at/c.w*2-1,1-K/c.h*2),s);let Tt=Qt.ray.intersectPlane(Pe,Xe());return Tt&&{r:Math.hypot(Tt.x,Tt.z),a:nn((Math.atan2(-Tt.z,Tt.x)-is)/Re,360)}},ready(){N(),lt(),Yt()},place(at,K){c.lat=at,c.lon=K;let Tt=Math.cos(at*Re);x.uniforms.P.value.set(Tt*Math.cos(K*Re),Math.sin(at*Re),-Tt*Math.sin(K*Re))},size(at,K,Tt,Ot,Vt){St.uniforms.cut.value.set(...Vt),c.w=at,c.h=K,c.box=Tt,c.inset=Ot;let P=Math.min(devicePixelRatio||1,2);e.setPixelRatio(P),e.setSize(at,K,!1),St.uniforms.px.value=P,Yt()},view(at,K){at===c.to&&c.s===at||(c.from=c.s,c.to=at,c.t0=performance.now(),c.len=K?1:1700,Yt())}}}var Lh={"Asia/Shanghai":["Shanghai","CN",31.222,121.458],"Africa/Kinshasa":["Kinshasa","CD",-4.328,15.314],"Europe/Istanbul":["Istanbul","TR",41.014,28.95],"Africa/Lagos":["Lagos","NG",6.454,3.395],"Asia/Ho_Chi_Minh":["Ho Chi Minh City","VN",10.823,106.63],"Asia/Karachi":["Lahore","PK",31.558,74.351],"Asia/Kolkata":["New Delhi","IN",28.621,77.215],"America/Sao_Paulo":["S\xE3o Paulo","BR",-23.547,-46.636],"America/Mexico_City":["Mexico City","MX",19.428,-99.128],"Europe/Moscow":["Moscow","RU",55.752,37.618],"Asia/Dhaka":["Dhaka","BD",23.71,90.407],"Asia/Seoul":["Seoul","KR",37.566,126.978],"Asia/Tokyo":["Tokyo","JP",35.69,139.692],"Africa/Cairo":["Cairo","EG",30.063,31.25],"Africa/Johannesburg":["Johannesburg","ZA",-26.202,28.044],"Europe/London":["London","GB",51.509,-.126],"America/New_York":["New York City","US",40.714,-74.006],"Asia/Jakarta":["Jakarta","ID",-6.215,106.845],"Asia/Bangkok":["Hanoi","VN",21.024,105.841],"Asia/Taipei":["Taipei","TW",25.053,121.526],"America/Lima":["Lima","PE",-12.043,-77.028],"America/Bogota":["Bogot\xE1","CO",4.61,-74.082],"Asia/Hong_Kong":["Hong Kong","HK",22.278,114.175],"Asia/Baghdad":["Baghdad","IQ",33.341,44.401],"Asia/Tehran":["Tehran","IR",35.694,51.422],"Africa/Abidjan":["Abidjan","CI",5.354,-4.002],"Australia/Sydney":["Sydney","AU",-33.868,151.207],"Asia/Singapore":["Singapore","SG",1.29,103.85],"Australia/Melbourne":["Melbourne","AU",-37.814,144.963],"Africa/Dar_es_Salaam":["Dar es Salaam","TZ",-6.823,39.27],"America/Santiago":["Santiago","CL",-33.457,-70.648],"Asia/Riyadh":["Jeddah","SA",21.49,39.186],"Asia/Yangon":["Yangon","MM",16.805,96.156],"Asia/Kabul":["Kabul","AF",34.528,69.172],"Africa/Nairobi":["Nairobi","KE",-1.283,36.817],"Africa/Bamako":["Bamako","ML",12.609,-7.975],"Asia/Urumqi":["\xDCr\xFCmqi","CN",43.801,87.6],"Africa/Addis_Ababa":["Addis Ababa","ET",9.025,38.747],"America/Los_Angeles":["Los Angeles","US",34.052,-118.244],"Asia/Dubai":["Dubai","AE",25.077,55.309],"Africa/Casablanca":["Casablanca","MA",33.588,-7.611],"Europe/Berlin":["Berlin","DE",52.524,13.411],"Europe/Madrid":["Madrid","ES",40.416,-3.703],"Asia/Pyongyang":["Pyongyang","KP",39.034,125.754],"Asia/Manila":["Quezon City","PH",14.649,121.051],"America/Caracas":["Caracas","VE",10.488,-66.879],"Europe/Kyiv":["Kyiv","UA",50.455,30.524],"America/Argentina/Buenos_Aires":["Buenos Aires","AR",-34.613,-58.377],"America/Toronto":["Toronto","CA",43.653,-79.384],"America/Guayaquil":["Quito","EC",-.23,-78.525],"Australia/Brisbane":["Brisbane","AU",-27.468,153.028],"Africa/Luanda":["Luanda","AO",-8.837,13.234],"America/Bahia":["Salvador","BR",-12.976,-38.491],"America/Chicago":["Chicago","US",41.85,-87.65],"Africa/Dakar":["Dakar","SN",14.694,-17.444],"Africa/Mogadishu":["Mogadishu","SO",2.037,45.344],"Africa/Accra":["Kumasi","GH",6.688,-1.624],"Africa/Ouagadougou":["Ouagadougou","BF",12.366,-1.534],"America/Fortaleza":["Fortaleza","BR",-3.717,-38.543],"Australia/Perth":["Perth","AU",-31.952,115.861],"Africa/Algiers":["Algiers","DZ",36.732,3.087],"Asia/Baku":["Baku","AZ",40.378,49.892],"Europe/Rome":["Rome","IT",41.892,12.511],"Africa/Lubumbashi":["Lubumbashi","CD",-11.661,27.479],"America/Manaus":["Manaus","BR",-3.102,-60.025],"Africa/Lusaka":["Lusaka","ZM",-15.407,28.287],"America/Santo_Domingo":["Santo Domingo","DO",18.472,-69.892],"Africa/Lome":["Lom\xE9","TG",6.129,1.222],"America/Havana":["Havana","CU",23.133,-82.383],"Europe/Paris":["Paris","FR",48.853,2.349],"America/Argentina/Cordoba":["C\xF3rdoba","AR",-31.406,-64.189],"Asia/Damascus":["Aleppo","SY",36.201,37.161],"America/La_Paz":["La Paz","BO",-16.5,-68.15],"Africa/Brazzaville":["Brazzaville","CG",-4.266,15.283],"Asia/Tashkent":["Tashkent","UZ",41.265,69.216],"Asia/Almaty":["Almaty","KZ",43.252,76.912],"Africa/Khartoum":["Khartoum","SD",15.552,32.532],"Asia/Aden":["Sanaa","YE",15.355,44.206],"Africa/Conakry":["Conakry","GN",9.538,-13.677],"America/Tijuana":["Tijuana","MX",32.503,-117.004],"Asia/Beirut":["Beirut","LB",33.893,35.502],"Europe/Bucharest":["Bucharest","RO",44.432,26.106],"Europe/Minsk":["Minsk","BY",53.9,27.567],"Europe/Budapest":["Budapest","HU",47.498,19.04],"Europe/Warsaw":["Warsaw","PL",52.23,21.012],"Europe/Vienna":["Vienna","AT",48.208,16.372],"Africa/Kampala":["Kampala","UG",.316,32.582],"America/Recife":["Recife","BR",-8.054,-34.881],"America/Phoenix":["Phoenix","US",33.448,-112.074],"Asia/Novosibirsk":["Novosibirsk","RU",55.023,82.932],"Asia/Phnom_Penh":["Phnom Penh","KH",11.562,104.916],"Pacific/Auckland":["Auckland","NZ",-36.849,174.763],"Africa/Harare":["Harare","ZW",-17.828,31.053],"Africa/Monrovia":["Monrovia","LR",6.301,-10.797],"Europe/Stockholm":["Stockholm","SE",59.329,18.069],"America/Ciudad_Juarez":["Ciudad Ju\xE1rez","MX",31.72,-106.461],"America/Belem":["Bel\xE9m","BR",-1.456,-48.504],"Asia/Yekaterinburg":["Yekaterinburg","RU",56.857,60.615],"America/Asuncion":["Asunci\xF3n","PY",-25.286,-57.647],"Asia/Makassar":["Makassar","ID",-5.149,119.432],"Australia/Adelaide":["Adelaide","AU",-34.929,138.599],"Asia/Kuala_Lumpur":["Kuala Lumpur","MY",3.141,101.687],"Asia/Kathmandu":["Kathmandu","NP",27.702,85.321],"Africa/Ndjamena":["N'Djamena","TD",12.107,15.044],"Indian/Antananarivo":["Antananarivo","MG",-18.914,47.536],"Africa/Douala":["Douala","CM",4.048,9.704],"Asia/Tbilisi":["Tbilisi","GE",41.691,44.834],"Africa/Niamey":["Niamey","NE",13.514,2.11],"America/Edmonton":["Calgary","CA",51.05,-114.085],"Africa/Tripoli":["Tripoli","LY",32.887,13.187],"Asia/Amman":["Amman","JO",31.955,35.945],"Europe/Belgrade":["Belgrade","RS",44.804,20.465],"America/Montevideo":["Montevideo","UY",-34.903,-56.188],"Africa/Maputo":["Maputo","MZ",-25.966,32.583],"America/Port-au-Prince":["Port-au-Prince","HT",18.543,-72.339],"America/Merida":["M\xE9rida","MX",20.967,-89.623],"Africa/Nouakchott":["Nouakchott","MR",18.086,-15.979],"Asia/Omsk":["Omsk","RU",54.992,73.369],"Europe/Prague":["Prague","CZ",50.088,14.421],"Europe/Samara":["Samara","RU",53.208,50.136],"Europe/Copenhagen":["Copenhagen","DK",55.676,12.566],"Europe/Sofia":["Sofia","BG",42.698,23.324],"Asia/Yerevan":["Yerevan","AM",40.178,44.513],"America/Monterrey":["Monterrey","MX",25.684,-100.317],"Africa/Kigali":["Kigali","RW",-1.95,30.059],"Africa/Blantyre":["Lilongwe","MW",-13.967,33.787],"Asia/Krasnoyarsk":["Krasnoyarsk","RU",56.037,92.931],"Europe/Oslo":["Oslo","NO",59.913,10.746],"America/Maceio":["Macei\xF3","BR",-9.666,-35.735],"Asia/Ashgabat":["Ashgabat","TM",37.95,58.383],"Europe/Dublin":["Dublin","IE",53.333,-6.249],"Europe/Brussels":["Brussels","BE",50.85,4.349],"Europe/Volgograd":["Volgograd","RU",48.714,44.498],"America/Guatemala":["Guatemala City","GT",14.641,-90.513],"America/Managua":["Managua","NI",12.133,-86.25],"Asia/Jerusalem":["Jerusalem","IL",31.769,35.216],"America/Jamaica":["Kingston","JM",17.997,-76.794],"America/Chihuahua":["Chihuahua","MX",28.635,-106.089],"America/Campo_Grande":["Campo Grande","BR",-20.443,-54.646],"Asia/Bishkek":["Bishkek","KG",42.87,74.59],"America/Cancun":["Canc\xFAn","MX",21.174,-86.847],"America/Indiana/Indianapolis":["Indianapolis","US",39.768,-86.158],"Europe/Amsterdam":["Rotterdam","NL",51.922,4.479],"America/Tegucigalpa":["Tegucigalpa","HN",14.082,-87.207],"Africa/Libreville":["Libreville","GA",.392,9.454],"Europe/Saratov":["Saratov","RU",51.54,45.99],"Asia/Ulaanbaatar":["Ulan Bator","MN",47.908,106.883],"Asia/Vientiane":["Vientiane","LA",17.967,102.6],"Africa/Bangui":["Bangui","CF",4.361,18.555],"America/Hermosillo":["Hermosillo","MX",29.089,-110.967],"America/Mazatlan":["Culiac\xE1n","MX",24.802,-107.394],"Africa/Freetown":["Freetown","SL",8.487,-13.236],"Asia/Muscat":["Muscat","OM",23.584,58.408],"Africa/Bujumbura":["Bujumbura","BI",-3.382,29.361],"America/Winnipeg":["Winnipeg","CA",49.884,-97.147],"Europe/Riga":["Riga","LV",56.946,24.106],"America/Denver":["Denver","US",39.739,-104.985],"Europe/Sarajevo":["Sarajevo","BA",43.849,18.356],"Africa/Tunis":["Tunis","TN",36.819,10.166],"Asia/Pontianak":["Pontianak","ID",-.032,109.325],"Asia/Dushanbe":["Dushanbe","TJ",38.536,68.779],"Africa/Porto-Novo":["Cotonou","BJ",6.365,2.418],"Europe/Athens":["Athens","GR",37.984,23.728],"Europe/Zagreb":["Zagreb","HR",45.814,15.978],"America/Vancouver":["Vancouver","CA",49.25,-123.119],"Europe/Helsinki":["Helsinki","FI",60.17,24.935],"Asia/Macau":["Macau","MO",22.201,113.546],"Asia/Colombo":["Colombo","LK",6.935,79.849],"America/Detroit":["Detroit","US",42.331,-83.046],"Asia/Kuwait":["Al A\u1E29mad\u012B","KW",29.077,48.084],"Europe/Chisinau":["Chisinau","MD",47.009,28.859],"Asia/Barnaul":["Barnaul","RU",53.362,83.728],"Europe/Ulyanovsk":["Ulyanovsk","RU",54.328,48.387],"Africa/Djibouti":["Djibouti","DJ",11.589,43.145],"America/Kentucky/Louisville":["Louisville","US",38.254,-85.759],"Asia/Irkutsk":["Irkutsk","RU",52.296,104.291],"Asia/Vladivostok":["Khabarovsk","RU",48.462,135.097],"America/Cuiaba":["Cuiab\xE1","BR",-15.596,-56.097],"Asia/Samarkand":["Samarkand","UZ",39.655,66.964],"America/Matamoros":["Reynosa","MX",26.08,-98.285],"Asia/Tomsk":["Tomsk","RU",56.5,84.982],"Africa/Asmara":["Asmara","ER",15.338,38.932],"Asia/Novokuznetsk":["Kemerovo","RU",55.354,86.104],"America/Porto_Velho":["Porto Velho","BR",-8.762,-63.904],"America/Argentina/Tucuman":["San Miguel de Tucum\xE1n","AR",-26.816,-65.211],"Europe/Simferopol":["Sevastopol","UA",44.608,33.521],"Europe/Vilnius":["Vilnius","LT",54.689,25.28],"Europe/Astrakhan":["Astrakhan","RU",46.35,48.041],"America/El_Salvador":["San Salvador","SV",13.689,-89.187],"America/Argentina/Salta":["Salta","AR",-24.806,-65.42],"Europe/Lisbon":["Lisbon","PT",38.725,-9.15],"Europe/Kirov":["Kirov","RU",58.598,49.658],"Asia/Aqtobe":["Aktobe","KZ",50.28,57.207],"Asia/Kuching":["Kota Kinabalu","MY",5.975,116.072],"Europe/Kaliningrad":["Kaliningrad","RU",54.706,20.511],"Europe/Skopje":["Skopje","MK",41.996,21.431],"America/Halifax":["Halifax","CA",44.643,-63.577],"Africa/Juba":["Juba","SS",4.852,31.582],"Africa/Bissau":["Bissau","GW",11.864,-15.598],"Asia/Hebron":["East Jerusalem","PS",31.783,35.234],"Europe/Bratislava":["Bratislava","SK",48.148,17.107],"America/Boa_Vista":["Boa Vista","BR",2.82,-60.673],"America/Rio_Branco":["Rio Branco","BR",-9.975,-67.81],"Europe/Tirane":["Tirana","AL",41.327,19.819],"America/Puerto_Rico":["San Juan","PR",18.466,-66.106],"Europe/Zurich":["Z\xFCrich","CH",47.367,8.55],"Asia/Jayapura":["Jayapura","ID",-2.534,140.718],"Asia/Gaza":["Gaza","PS",31.502,34.467],"America/Panama":["Panama City","PA",8.994,-79.52],"Europe/Tallinn":["Tallinn","EE",59.437,24.754],"Africa/Windhoek":["Windhoek","NA",-22.559,17.083],"Atlantic/Canary":["Las Palmas de Gran Canaria","ES",28.102,-15.416],"America/Santarem":["Santar\xE9m","BR",-2.443,-54.708],"Africa/Maseru":["Maseru","LS",-29.317,27.483],"Asia/Qyzylorda":["Qyzylorda","KZ",44.853,65.509],"Pacific/Honolulu":["Honolulu","US",21.307,-157.858],"Asia/Chita":["Chita","RU",52.043,113.492],"Asia/Qatar":["Doha","QA",25.285,51.531],"Africa/Banjul":["Serekunda","GM",13.438,-16.678],"America/Costa_Rica":["San Jos\xE9","CR",9.934,-84.085],"Asia/Oral":["Oral","KZ",51.246,51.426],"America/Araguaina":["Palmas","BR",-10.167,-48.328],"Asia/Atyrau":["Atyrau","KZ",47.105,51.884],"America/Anchorage":["Anchorage","US",61.218,-149.9],"Pacific/Port_Moresby":["Port Moresby","PG",-9.477,147.151],"Europe/Ljubljana":["Ljubljana","SI",46.051,14.505],"America/Regina":["Saskatoon","CA",52.132,-106.669],"America/Argentina/Jujuy":["San Salvador de Jujuy","AR",-24.193,-65.293],"Australia/Hobart":["Hobart","AU",-42.879,147.329],"Africa/Gaborone":["Gaborone","BW",-24.655,25.909],"Europe/Podgorica":["Podgorica","ME",42.441,19.263],"America/Boise":["Boise","US",43.614,-116.203],"Asia/Yakutsk":["Yakutsk","RU",62.031,129.723],"America/Guyana":["Georgetown","GY",6.804,-58.155],"America/Nassau":["Nassau","BS",25.058,-77.343],"America/Paramaribo":["Paramaribo","SR",5.866,-55.167],"Asia/Qostanay":["Kostanay","KZ",53.214,63.625],"Asia/Nicosia":["Nicosia","CY",35.173,33.354],"Asia/Sakhalin":["Yuzhno-Sakhalinsk","RU",46.954,142.736],"Africa/El_Aaiun":["Laayoune","EH",27.142,-13.188],"America/Argentina/Mendoza":["Ciudad de Las Heras","AR",-32.851,-68.836],"Asia/Kamchatka":["Petropavlovsk-Kamchatsky","RU",53.064,158.628],"America/Argentina/La_Rioja":["La Rioja","AR",-29.413,-66.856],"Asia/Bahrain":["Al Muharraq","BH",26.257,50.612],"Africa/Malabo":["Bata","GQ",1.864,9.766],"America/Argentina/San_Luis":["San Luis","AR",-33.291,-66.325],"America/Argentina/Catamarca":["Catamarca","AR",-28.47,-65.785],"Indian/Mauritius":["Port Louis","MU",-20.162,57.499],"Indian/Reunion":["Saint-Denis","RE",-20.882,55.45],"Asia/Dili":["Dili","TL",-8.559,125.574],"Asia/Aqtau":["Aktau","KZ",43.661,51.174],"Australia/Darwin":["Darwin","AU",-12.461,130.842],"Atlantic/Cape_Verde":["Praia","CV",14.932,-23.513],"America/Argentina/San_Juan":["Rawson","AR",-31.582,-68.542],"America/Curacao":["Willemstad","CW",12.122,-68.886],"Atlantic/Reykjavik":["Reykjav\xEDk","IS",64.135,-21.895],"America/Punta_Arenas":["Punta Arenas","CL",-53.163,-70.909],"Africa/Mbabane":["Manzini","SZ",-26.499,31.38],"America/St_Johns":["St. John's","CA",47.565,-52.709],"America/Glace_Bay":["Sydney","CA",46.135,-60.183],"Atlantic/Madeira":["Funchal","PT",32.666,-16.925],"Indian/Maldives":["Male","MV",4.175,73.509],"Asia/Thimphu":["Thimphu","BT",27.466,89.642],"America/Barbados":["Bridgetown","BB",13.107,-59.62],"America/Argentina/Rio_Gallegos":["R\xEDo Gallegos","AR",-51.625,-69.252],"Pacific/Noumea":["Noum\xE9a","NC",-22.274,166.449],"Asia/Magadan":["Magadan","RU",59.563,150.802],"Pacific/Fiji":["Nasinu","FJ",-18.071,178.513],"America/Martinique":["Fort-de-France","MQ",14.604,-61.074],"America/Moncton":["Moncton","CA",46.095,-64.796],"Africa/Ceuta":["Melilla","ES",35.294,-2.938],"Europe/Luxembourg":["Luxembourg","LU",49.61,6.133],"Indian/Comoro":["Moroni","KM",-11.702,43.255],"America/Port_of_Spain":["Chaguanas","TT",10.517,-61.417],"America/Belize":["Belize City","BZ",17.5,-88.198],"Asia/Brunei":["Bandar Seri Begawan","BN",4.89,114.94],"America/Cayenne":["Cayenne","GF",4.938,-52.335],"America/Argentina/Ushuaia":["Ushuaia","AR",-54.811,-68.316],"Pacific/Guadalcanal":["Honiara","SB",-9.433,159.95],"Indian/Mayotte":["Mamoudzou","YT",-12.782,45.229],"America/Guadeloupe":["Les Abymes","GP",16.273,-61.505],"Africa/Sao_Tome":["S\xE3o Tom\xE9","ST",.338,6.73],"America/Antigua":["Saint John\u2019s","AG",17.121,-61.843],"America/St_Thomas":["Saint Croix","VI",17.728,-64.747],"Pacific/Saipan":["Saipan","MP",15.212,145.755],"America/Coyhaique":["Coyhaique","CL",-45.575,-72.066],"Pacific/Guam":["Dededo Village","GU",13.518,144.839],"America/Eirunepe":["Benjamin Constant","BR",-4.376,-70.032],"Asia/Famagusta":["Famagusta","CY",35.125,33.941],"Pacific/Apia":["Apia","WS",-13.833,-171.767],"Pacific/Tarawa":["Tarawa","KI",1.328,172.977],"Pacific/Bougainville":["Arawa","PG",-6.23,155.566],"Pacific/Efate":["Port-Vila","VU",-17.736,168.314],"Europe/Monaco":["Monaco","MC",43.737,7.421],"Europe/Malta":["San Pawl il-Ba\u0127ar","MT",35.951,14.416],"America/Juneau":["Juneau","US",58.302,-134.42],"Asia/Hovd":["Ulaangom","MN",49.981,92.067],"America/Aruba":["Oranjestad","AW",12.524,-70.027],"Pacific/Tahiti":["Faaa","PF",-17.559,-149.604],"America/Cayman":["George Town","KY",19.287,-81.374],"America/Whitehorse":["Whitehorse","CA",60.716,-135.054],"America/Ojinaga":["Ojinaga","MX",29.567,-104.545],"Europe/Jersey":["Saint Helier","JE",49.188,-2.105],"Europe/Gibraltar":["Gibraltar","GI",36.145,-5.353],"Europe/Isle_of_Man":["Douglas","IM",54.15,-4.483],"Pacific/Majuro":["Majuro","MH",7.09,171.38],"America/St_Lucia":["Gros Islet","LC",14.067,-60.95],"America/St_Vincent":["Kingstown","VC",13.155,-61.227],"America/Grand_Turk":["Providenciales","TC",21.783,-72.252],"Indian/Mahe":["Victoria","SC",-4.62,55.455],"Pacific/Tongatapu":["Nuku\u2018alofa","TO",-21.137,-175.201],"America/Dawson_Creek":["Fort St. John","CA",56.25,-120.853],"America/North_Dakota/New_Salem":["Mandan","US",46.827,-100.89],"Europe/Andorra":["Andorra la Vella","AD",42.508,1.521],"America/Bahia_Banderas":["Mezcales","MX",20.73,-105.283],"Atlantic/Azores":["Ponta Delgada","PT",37.74,-25.669],"Australia/Broken_Hill":["Broken Hill","AU",-31.965,141.451],"America/Swift_Current":["Swift Current","CA",50.283,-107.801],"America/Dominica":["Roseau","DM",15.302,-61.388],"Europe/Guernsey":["Saint Peter Port","GG",49.46,-2.535],"Asia/Anadyr":["Anadyr","RU",64.734,177.51],"America/Indiana/Vincennes":["Jasper","US",38.391,-86.931],"America/Nuuk":["Nuuk","GL",64.183,-51.722],"Pacific/Rarotonga":["Avarua","CK",-21.207,-159.775],"Atlantic/Faroe":["T\xF3rshavn","FO",62.01,-6.772],"America/St_Kitts":["Basseterre","KN",17.296,-62.725],"Pacific/Pago_Pago":["Pago Pago","AS",-14.278,-170.702],"Europe/Mariehamn":["Mariehamn","AX",60.097,19.935],"America/Kralendijk":["Kralendijk","BQ",12.15,-68.267],"America/Tortola":["Road Town","VG",18.427,-64.621],"America/Grenada":["Saint George's","GD",12.053,-61.752],"Pacific/Pohnpei":["Palikir","FM",6.925,158.161],"Pacific/Funafuti":["Funafuti","TV",-8.524,179.194],"America/Miquelon":["Saint-Pierre","PM",46.779,-56.177],"America/St_Barthelemy":["Gustavia","BL",17.895,-62.851],"America/Marigot":["Marigot","MF",18.068,-63.083],"Europe/Vaduz":["Vaduz","LI",47.142,9.522],"Europe/San_Marino":["San Marino","SM",43.937,12.446],"Arctic/Longyearbyen":["Longyearbyen","SJ",78.223,15.647],"Atlantic/Stanley":["Stanley","FK",-51.694,-57.857],"America/Anguilla":["The Valley","AI",18.217,-63.058],"America/Lower_Princes":["Philipsburg","SX",18.026,-63.046],"Indian/Christmas":["Flying Fish Cove","CX",-10.422,105.679],"Pacific/Wallis":["Mata-Utu","WF",-13.282,-176.175],"Pacific/Nauru":["Yaren","NR",-.551,166.925],"America/Montserrat":["Brades","MS",16.792,-62.211],"Atlantic/Bermuda":["Hamilton","BM",32.295,-64.783],"Pacific/Norfolk":["Kingston","NF",-29.055,167.966],"Europe/Vatican":["Vatican City","VA",41.903,12.454],"Atlantic/St_Helena":["Jamestown","SH",-15.925,-5.718],"Pacific/Niue":["Alofi","NU",-19.053,-169.92],"Indian/Cocos":["West Island","CC",-12.157,96.823],"Pacific/Pitcairn":["Adamstown","PN",-25.066,-130.101],"Indian/Kerguelen":["Port-aux-Fran\xE7ais","TF",-49.349,70.219],"Atlantic/South_Georgia":["Grytviken","GS",-54.281,-36.509],"Pacific/Palau":["Ngerulmud","PW",7.501,134.624],"Asia/Calcutta":["New Delhi","IN",28.621,77.215]};po();var ra=n=>document.getElementById(n),_d=/Android/.test(navigator.userAgent),RS=/iPhone|iPad|iPod/.test(navigator.userAgent)||/Mac/.test(navigator.userAgent)&&navigator.maxTouchPoints>1;(_d||RS)&&(document.documentElement.dataset.os=_d?"android":"ios");var xd=null,U1=n=>{ra("install").hidden=!n,ra("phone").classList.toggle("easy",n)};_d&&addEventListener("beforeinstallprompt",n=>{n.preventDefault(),xd=n,U1(!0)});ra("install").onclick=async()=>{let n=xd;xd=null,n&&await n.prompt(),U1(!1)};addEventListener("appinstalled",()=>{ra("phone").hidden=ra("toPhone").hidden=!0});var F1=()=>{if(location.hash!=="#phone")return;let n=Date.now()+6e3,t=new ResizeObserver(()=>Date.now()>n?e():ra("phone").scrollIntoView()),e=()=>t.disconnect();t.observe(document.body);for(let i of["wheel","touchstart","keydown"])addEventListener(i,e,{once:!0,passive:!0})};addEventListener("hashchange",F1);F1();var yd=document.documentElement.lang==="hi",CS=/^(Europe|Arctic)\/|^Atlantic\/(Azores|Madeira|Canary|Faroe|Faeroe|Reykjavik)|^Asia\/(Nicosia|Famagusta)/.test(Intl.DateTimeFormat().resolvedOptions().timeZone||""),aa=yd?{q:"\u0915\u094D\u092F\u093E \u0939\u092E \u0906\u092A\u0915\u093E \u092F\u0939\u093E\u0901 \u0906\u0928\u093E \u0917\u093F\u0928 \u0938\u0915\u0924\u0947 \u0939\u0948\u0902?",why:"\u0907\u0938\u0915\u0947 \u0932\u093F\u090F Google Analytics \u0906\u092A\u0915\u0947 \u092C\u094D\u0930\u093E\u0909\u091C\u0930 \u092E\u0947\u0902 \u0915\u0941\u0915\u0940\u091C \u0938\u0947\u0935 \u0915\u0930\u0947\u0917\u093E\u0964",yes:"\u0939\u093E\u0901",no:"\u0928\u0939\u0940\u0902",more:"\u0914\u0930 \u091C\u093E\u0928\u0947\u0902"}:{q:"Is it OK to count your visit?",why:"Google Analytics would save cookies in your browser for this.",yes:"Yes",no:"No",more:"Learn more"},vd=()=>{try{return localStorage.count}catch{}},O1=!1,PS=()=>vd()==="yes"||vd()!=="no"&&!CS;function B1(){if(window["ga-disable-G-DQD64GXP7R"]=!1,O1)return;O1=!0,window.dataLayer=window.dataLayer||[],window.gtag=function(){dataLayer.push(arguments)},gtag("js",new Date),gtag("config","G-DQD64GXP7R",{allow_google_signals:!1,allow_ad_personalization_signals:!1});let n=document.createElement("script");n.async=!0,n.src="https://www.googletagmanager.com/gtag/js?id=G-DQD64GXP7R",document.head.append(n)}function IS(n){try{localStorage.count=n?"yes":"no"}catch{}if(document.getElementById("ask-count")?.remove(),document.querySelector("footer").style.paddingBottom="",n)return B1();window["ga-disable-G-DQD64GXP7R"]=!0;for(let t of document.cookie.split("; ")){let e=t.split("=")[0];if(/^_ga/.test(e))for(let i of["","; domain="+location.hostname,"; domain=."+location.hostname])document.cookie=`${e}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT${i}`}}function k1(){if(location.hostname!=="easypanchang.com")return;if(PS())return B1();if(vd())return;let n=document.createElement("section");n.id="ask-count",n.setAttribute("aria-label",aa.q),n.innerHTML=`<style>#ask-count{position:fixed;left:0;right:0;bottom:0;z-index:9;background:#f7f1e3;color:#08303c;font-size:17px;line-height:${yd?1.5:1.35};padding:14px 20px calc(14px + env(safe-area-inset-bottom));display:flex;flex-wrap:wrap;gap:12px 28px;align-items:center;justify-content:center;box-shadow:0 -8px 30px rgba(0,0,0,.35)}#ask-count p{margin:0;max-width:800px}#ask-count b{font-weight:700}#ask-count a{color:inherit;text-underline-offset:3px;white-space:nowrap}#ask-count div{display:flex;gap:12px}#ask-count button{background:#0b4c5f;color:#fff;font-weight:700;border-radius:8px;padding:11px 0 8px;width:104px;text-align:center;line-height:1.3}#ask-count button:hover{background:#0d6078;color:#fff}@media (max-width:760px){#ask-count{justify-content:flex-start}#ask-count div{width:100%}#ask-count button{flex:1}}</style><p><b>${aa.q}</b> ${aa.why} <a href="${new URL(yd?"/hi/about/#privacy":"/about/#privacy",location).href}">${aa.more}</a></p><div><button data-c="1">${aa.yes}</button><button data-c="">${aa.no}</button></div>`,n.onclick=t=>{let e=t.target.closest("button");e&&IS(!!e.dataset.c)},document.body.append(n),document.querySelector("footer").style.paddingBottom=n.offsetHeight+40+"px"}var Md=new Map,DS=n=>new Promise(t=>setTimeout(t,n)),z1="forecast",H1=async(n,t)=>{let e=await fetch(n,{signal:AbortSignal.any?AbortSignal.any([t,AbortSignal.timeout(12e3)]):t,cache:"no-store"});if(!e.ok)throw Error(e.status);return e.json()},G1=(n,t,e)=>H1(`https://api.open-meteo.com/v1/forecast?latitude=${n}&longitude=${t}&current=temperature_2m,weather_code&hourly=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=16&timeformat=unixtime`,e).then(i=>i.hourly?i:Promise.reject(Error("empty"))),LS=[[/thunder/,95],[/^(light|heavy)?snowshowers/,85],[/showers/,80],[/snow/,71],[/rain|sleet/,61],[/^clearsky/,0],[/^fair/,1],[/^partly/,2],[/^fog/,48]],NS=n=>(LS.find(t=>t[0].test(n))||[0,3])[1];function US(n,t){let e=n.properties.timeseries,i={time:[],temperature_2m:[],weather_code:[]},s=new Map;for(let a=0;a<e.length-1;a++){let o=e[a],c=e[a+1],l=Date.parse(o.time),h=Math.round((Date.parse(c.time)-l)/36e5),u=o.data.next_1_hours||o.data.next_6_hours;if(!u)break;let d=o.data.instant.details.air_temperature,f=c.data.instant.details.air_temperature;for(let p=0;p<h;p++)i.time.push(l/1e3+p*3600),i.temperature_2m.push(d+(f-d)*p/h),i.weather_code.push(NS(u.summary.symbol_code))}i.time.forEach((a,o)=>{let c=Ce(new Date(a*1e3),t),l=i.temperature_2m[o],h=s.get(c)||[l,l,0];s.set(c,[Math.min(h[0],l),Math.max(h[1],l),Math.max(h[2],i.weather_code[o])])});let r=[...s];return{current:{temperature_2m:i.temperature_2m[0],weather_code:i.weather_code[0]},hourly:i,daily:{time:r.map(([a])=>Ee(a,0,t)/1e3),temperature_2m_min:r.map(a=>a[1][0]),temperature_2m_max:r.map(a=>a[1][1]),weather_code:r.map(a=>a[1][2])}}}async function FS(n,t,e){let i=new AbortController,s=i.signal,r=G1(n,t,s),a=(o,c)=>Promise.race([DS(o),r.catch(()=>0)]).then(()=>c());try{let o=await Promise.any([r,a(1500,()=>G1(n,t,s)),a(3e3,()=>H1(`https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=${n}&lon=${t}`,s).then(c=>US(c,e)))]);i.abort();try{localStorage[z1]=JSON.stringify({k:n+t,at:Date.now(),r:o})}catch{}return o}catch{}try{let o=JSON.parse(localStorage[z1]);if(o.k===n+t&&Date.now()-o.at<864e5){let c=o.r.hourly.time.findIndex(l=>l*1e3>Date.now())-1;return{...o.r,current:c>=0?{temperature_2m:o.r.hourly.temperature_2m[c],weather_code:o.r.hourly.weather_code[c]}:null}}}catch{}return null}function W1(n){let t=n.la.toFixed(1),e=n.lo.toFixed(1),i=t+e,s=Md.get(i);if(s&&Date.now()-s.at<18e5)return s.p;let r=FS(t,e,n.z);return Md.set(i,{at:Date.now(),p:r}),r.then(a=>a||Md.delete(i)),r}var V1=[[0,"clear","sun"],[1,"mostly clear","sun"],[2,"some clouds","part"],[3,"cloudy","cloud"],[48,"fog","fog"],[57,"drizzle","rain"],[67,"rain","rain"],[77,"snow","snow"],[82,"showers","rain"],[86,"snow showers","snow"],[99,"thunderstorms","storm"]],yo=n=>V1.find(t=>n<=t[0])||V1[3],xo='<path fill="#dfe9ea" d="M8 21a5 5 0 0 1 .4-10 7 7 0 0 1 13.3 1.5A4.3 4.3 0 0 1 22 21z"/>',Sd=(n,t)=>`<path stroke="${t}" stroke-width="2.2" stroke-linecap="round" d="M${n} 23.5l-1.2 4"/>`;function $1(n,t){return`<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">${{sun:t?'<path fill="#f7f1e3" d="M19 6a9 9 0 1 0 7 13A8 8 0 0 1 19 6z"/>':'<circle cx="16" cy="16" r="6.5" fill="#ffb627"/><path stroke="#ffb627" stroke-width="2.2" stroke-linecap="round" d="M16 4v2.5M16 25.5V28M4 16h2.5M25.5 16H28M7.5 7.5l1.8 1.8M22.7 22.7l1.8 1.8M24.5 7.5l-1.8 1.8M9.3 22.7l-1.8 1.8"/>',part:(t?'<path fill="#f7f1e3" d="M22 3a6 6 0 1 0 5 9A5.5 5.5 0 0 1 22 3z"/>':'<circle cx="21" cy="10" r="5.5" fill="#ffb627"/>')+xo,cloud:xo,fog:'<path stroke="#dfe9ea" stroke-width="2.6" stroke-linecap="round" d="M6 11h20M4 16.5h18M9 22h18"/>',rain:xo+Sd(11,"#7fd0ff")+Sd(16,"#7fd0ff")+Sd(21,"#7fd0ff"),snow:xo+'<g fill="#fff"><circle cx="10" cy="25.5" r="1.7"/><circle cx="16" cy="27" r="1.7"/><circle cx="22" cy="25.5" r="1.7"/></g>',storm:xo+'<path fill="#ffb627" d="M17 20l-5 6.5h3.5L14 31l6-7h-3.8z"/>'}[n]}</svg>`}var Dd={};jd(Dd,{answers:()=>Id,coming:()=>Pd,esc:()=>bn,facts:()=>Td,fests:()=>wd,head:()=>Ad,hours:()=>Ed,moonSvg:()=>Z1,nextUp:()=>Cd,words:()=>Rd});var rs=864e5,X1=360/27,as=13.18,OS=[0,4,6,7,12,16,21,22,26],BS=[1,2,5,8,9,15],kS=n=>n===15||[2,3,5,7,10,11,13].includes(n%15+1),zS=n=>OS.includes(n)?2:BS.includes(n)?0:1,q1=[[6,5],[2,3],[0,7],[0,1],[4,3],[6,5],[2,1]],bd=n=>nn(n+4,7);var GS=n=>[2,4,6,0][Math.floor(n/30)%4];var VS=[7,1,6,4,5,3,2],HS=(n,t)=>nn(t<8?n*3+t:5+n*3-2*(t-8),7),WS=[1,2,3,5],$S=n=>{let t=Math.floor(n/6);return t>0&&t%7===0},XS=n=>{let t=new Date(n),e=Ve(t),i=mn(t),s=(Math.floor(e/6)+1)*6,r=(Math.floor(i/X1)+1)*X1,a=(Math.floor(i/30)+1)*30;return Math.min(+Nn(Ve,s%360,new Date(n+(s-e)/12.19*rs)),+Nn(mn,r%360,new Date(n+(r-i)/as*rs),as),+Nn(mn,a%360,new Date(n+(a-i)/as*rs),as))},Y1=n=>{function t(a,o){let c=[];for(;a<o;){let l=Math.max(XS(a+1e3),a+6e4),h=new Date((a+l)/2),u=Xn(h),d=ks(h),f=mn(h),p=$S(Ve(h));c.push({a,b:l,k:u,s:d,bh:p,g:kS(u)&&!p?zS(d):0,m:GS(f),p:f>=300}),a=l}return c}function e(a,o,c){let[l,h]=n(a,o),u=n(a+1,o)[0],d=+Ee(a,23,o.z),f=[],p=bd(a);for(let m=0;m<16;m++){if(!WS.includes(HS(p,m))||m===VS[p])continue;let g=m<8?l+(h-l)*m/8:h+(u-h)*(m-8)/8,S=Math.min(d,m<8?l+(h-l)*(m+1)/8:h+(u-h)*(m-7)/8);if(!(S<=g))for(let T of c){let w=Math.max(g,T.a),E=Math.min(S,T.b);if(E-w<6e4||!T.g)continue;let A=f[f.length-1];A&&w-A[1]<6e4&&A[2]===T.g&&A[3]===T.m&&A[4]===+T.p?A[1]=E:f.push([w,E,T.g,T.m,+T.p,T.s,T.k])}}let x=m=>{let g=m,S=m;for(;g&&f[g][0]-f[g-1][1]<6e4&&f[g-1][2]===f[m][2];)g--;for(;f[S+1]&&f[S+1][0]-f[S][1]<6e4&&f[S+1][2]===f[m][2];)S++;return f[S][1]-f[g][0]};return f.filter((m,g)=>x(g)>12e5)}function i(a,o,c=75){let l=+Ee(a,0,o.z),h=t(l,+Ee(a+c,0,o.z)),u=[];for(let f=a;f<a+c;f++){let p=+Ee(f,0,o.z),x=e(f,o,h.filter(m=>m.b>p&&m.a<p+1.2*rs));(f===a||x.some(m=>m[2]===2))&&u.push([f,f===a?x:x.filter(m=>m[2]===2)])}let d=h.filter(f=>f.a<l+1.1*rs).map(f=>[f.a,f.b,f.s,f.k,f.m,+f.bh,+f.p]);return{days:u,today:d}}function s(a,o,c){let l=+Ee(a,0,o.z),h=[],u=mn(new Date(l)),d=l+(300-u)/as*rs;for(;;){let f=+Nn(mn,300,new Date(d),as),p=+Nn(mn,0,new Date(f+60/as*rs),as);if(Ce(new Date(f),o.z)>c)return h;p>l&&h.push([f,p]),d=f+27.32*rs}}return{journey:i,panchaks:s,place:a=>mn(new Date(a))}};var J1={travel:{en:"disha-shool-today/",hi:"hi/aaj-ka-disha-shool/"},panchak:{en:"panchak/",hi:"hi/panchak-kab-hai/"}};var bn=n=>String(n).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),qS=864e5,os=12;function Z1(n,t){let e=n<180,i=Math.cos(n*Math.PI/180);return`<svg viewBox="-13 -13 26 26"><circle r="${os}" fill="#0d4657"/><path fill="#f7f1e3" d="M0,${-os}A${os},${os} 0 0 1 0,${os}A${(os*Math.abs(i)).toFixed(2)},${os} 0 0 ${i>0?0:1} 0,${-os}"${e===t?' transform="scale(-1,1)"':""}/></svg>`}var YS=(n,t,e)=>n.full(Ee(e,12,t.z),t),Nh=(n,t,e)=>n.long(Ee(e,12,t.z),t),Ad=(n,t,e)=>{let i=Xn(e);return{name:n.tithi(i),deva:n.under(i),date:n.full(e,t),plain:n.ends(i,na(e),e,t)}},vo=(n,t,e)=>{let i=Ui(n.names,{moonrise:n.moonrise&&e.clock(n.moonrise,t)}),s=i.some(r=>r.big);return i.filter(r=>(r.big||!s)&&!(i.length>1&&(/^(Amavasya|Purnima)$/.test(r.name)||r.name==="Sankashti Chaturthi"&&i.some(a=>a.name==="Karwa Chauth")))).slice(0,2)};function wd(n,t,e,i){let s=vo(e,t,n),r=[],a=c=>n.slot(c,t),o=c=>c&&n.clock(c,t);for(let c of s){let l=e.puja.find(d=>d.of===c.name),h=/Ekadashi/.test(c.name)&&e.breakFast?" "+n.breakIt(i,a(e.breakFast)):c.name==="Pradosh"&&e.pradosh?" "+n.thatIs(a(e.pradosh)):l?" "+n.puja(l,a(l.w)):"",u=n.split(c.name,new Date(e.n*qS).getUTCFullYear());r.push(`<div class="fest"><b>${bn(n.name(c.name))}</b>${bn(n.fest(c,o(e.moonrise)))}${bn(h)}${u?" "+bn(u):""}</div>`)}return e.breakToday&&!s.some(c=>c.big)&&r.unshift(`<div class="fest"><b>${n.breakFast[0]}</b>${n.breakFast[1](a(e.breakToday))}</div>`),r.slice(0,2).join("")}var Td=(n,t,e,i=[])=>{let s=n.facts;return[[s.rise,e.sunrise],[s.set,e.sunset],[s.moon,e.moonrise]].map(([r,a])=>[r,a?n.clock(a,t):s.none]).concat(i).map(([r,a])=>`<div><dt>${r}</dt><dd>${a}</dd></div>`).join("")},JS=(n,t,e)=>"#"+[1,3,5].map(i=>Math.round(parseInt(n.slice(i,i+2),16)*(1-e)+parseInt(t.slice(i,i+2),16)*e).toString(16).padStart(2,"0")).join("");function Ed(n,t,e,i,s=()=>null,r){let a=e.times,o=n.pray,c=v=>n.slot(v,t);if(!a)return["",o.no];let l=[],h=(v,I,R,N="good")=>v&&l.push({w:v,title:I,text:R,kind:N}),u=+e.sunrise,d=+e.sunset,f=/^(Sankashti|Karwa)/,p=Ui(e.names).some(v=>f.test(v.name));h(a.dawn,o.dawn[0],o.dawn[1](c(a.brahma))),e.breakToday&&h(e.breakToday,...o.fast);for(let v of e.puja)h(v.w,...o.puja(v));e.pradosh&&h(e.pradosh,...o.pradosh);let x=a.noon,m="";for(let[v,I]of[[a.rahu,o.rahu[2]],[a.yama,o.yama[2]]])x&&v&&v[0]<x[1]&&v[1]>x[0]&&(m=I,x=v[1]<x[1]?[v[1],x[1]]:v[0]>x[0]?[x[0],v[0]]:null);let g=(e.good||[]).filter(v=>v[1]<+Ee(e.n,22,t.z)),S=v=>x?Math.min(v[2],x[1])-Math.max(v[1],x[0]):0,T=x&&g.reduce((v,I)=>v+Math.max(0,S(I)),0)>x[1]-x[0]-6e4,w=(v,I)=>Math.abs(v-I)<6e4?null:n.clock(v,t);T||h(x,o.noon[0],o.noon[1](a.noon&&c(a.noon),m)),h(a.dusk,...o.dusk);for(let v of g)h([new Date(v[1]),new Date(v[2])],o.chog(v[0])[0],o.chog(v[0])[1]+(T&&S(v)>6e4?" "+o.best(x[0]>v[1]?w(x[0],v[1]):null,x[1]<v[2]?w(x[1],v[2]):null):""));if(h(a.rahu,o.rahu[0],o.rahu[1],"wait"),h(a.yama,o.yama[0],o.yama[1],"wait"),e.moonrise&&Xn(e.moonrise)!==29&&(p||+e.moonrise>d-36e5)){let v=s(e.moonrise),I=v&&v[1]>2,R=v?o.see(yo(v[1])[1],I):"";h([e.moonrise,null],o.moon[p?1:0],(p?o.moon[2]:"")+R,"moon")}l.sort((v,I)=>v.w[0]-I.w[0]);let E=i?l.find(v=>v.w[0]>i):null,A=E&&Math.round((E.w[0]-i)/6e4),_=v=>{let I=Math.max(0,Math.min(1,(Math.min(v-u,d-v)+36e5)/72e5));return JS("#0a1f3d","#3f9fb8",I)};return[l.map((v,I)=>{let R=i&&v.w[1]&&i>=v.w[0]&&i<v.w[1],N=i&&(v.w[1]||v.w[0])<i,O=s(v.w[0]),L=_(+v.w[0]),B=l[I+1]?_(+l[I+1].w[0]):L,W=R?o.now:v===E?o.next(A):N?o.over:"";return`<li class="${v.kind}${R?" on":""}"><i style="background:linear-gradient(${L},${B})"></i><div class="h"><b>${n.clock(v.w[0],t)}</b>${v.w[1]?`<span>${n.till(v.w[1],t)}</span>`:""}</div><div class="w"><b>${bn(v.title)}</b>${W?` <em>${W}</em>`:""}<p>${bn(v.text.trim())}</p></div>${O?`<div class="f">${$1(yo(O[1])[2],v.w[0]<u||v.w[0]>=d)}<span>${r(O[0])}</span></div>`:""}</li>`}).join(""),o.lead]}var j1=n=>n.map(([t,e,i])=>`<div><dt>${bn(t)}</dt><dd><b>${bn(e)}</b>${bn(i)}</dd></div>`).join(""),Rd=(n,t,e,i)=>j1(n.words(Xn(i),na(i),ks(i),w1(i),e,i,t)),Q1=(n,t,e)=>t==="festival"||t==="ekadashi"?n.name(e.name):n.kind[t].name,KS=Y1().panchaks,K1=(n,t,e,i)=>`<a href="${J1[n][t.lang]}"><span>${e}</span><span>${i}</span></a>`,Cd=(n,t,e,i,s)=>{let r=q1[bd(s)][0],a=KS(s,t,s+31).find(h=>h[1]>+i),o=a&&Ce(new Date(a[0]),t.z),c=a&&a[0]<=+i,l=n.next;return K1("travel",n,l.travel,l.not(r,c&&r!==4))+ZS(n,t,e,i,s)+(a?K1("panchak",n,l.panchak[+c],c?l.until(new Date(a[1]),i,t):o===s?l.from(new Date(a[0]),t):`${Nh(n,t,o)}, ${n.days(o-s)}`):"")},ZS=(n,t,e,i,s)=>[[Xn(i)%15===10?n.next.today:n.next.ekadashi,e.ekadashi?.[0],"ekadashi"],[n.next.festival,e.festival?.find(r=>r.n>s),"festival"]].filter(r=>r[1]&&r[1].n>s).map(([r,a,o])=>`<button data-k="${o}"><span>${r}</span><span>${o==="festival"?bn(n.name(a.name))+", ":""}${Nh(n,t,a.n)}, ${n.days(a.n-s)}</span></button>`).join(""),Pd=(n,t,e,i)=>Object.entries(e).filter(([,s])=>s[0]).map(([s,r])=>[s,r[0]]).sort((s,r)=>s[1].n-r[1].n||(r[0]==="festival")-(s[0]==="festival")).map(([s,r])=>`<button data-k="${s}">${Z1(Ve(Ee(r.n,18,t.z)),t.la<0)}<span><b>${bn(Q1(n,s,r))}</b>${bn(s==="festival"?n.say(r.name):n.kind[s].line)}</span><span class="d">${n.short(Ee(r.n,12,t.z),t)}<em>${n.days(r.n-i)}</em></span></button>`).join("");function Id(n,t,e,i,s,r){let a=n.ask,o=Xn(r),c=(d,f)=>{let p=vo(d,t,n);return p.length?p.map(x=>n.name(x.name)).join(n.and):f},l=d=>vo(d,t,n).map(f=>n.fest(f,d.moonrise&&n.clock(d.moonrise,t))).join(" "),h=vo(e,t,n).length,u=Object.entries(s).flatMap(([d,f])=>f.filter(p=>p.n>e.n).slice(0,1).map(p=>[d,p])).sort((d,f)=>d[1].n-f[1].n||(f[0]==="festival")-(d[0]==="festival"))[0];return j1([[a.day[0],YS(n,t,e.n),a.day[1](e)],[a.tithi[0],n.words(o,na(r),0,r,e,r,t)[0][1],a.tithi[1](o)],[a.fest[0],c(e,a.fest[1]),h?l(e):u?a.fest[2](Q1(n,...u),Nh(n,t,u[1].n),n.days(u[1].n-e.n)):""],[a.next[0],Nh(n,t,i.n),`${a.next[1](Xn(i.sunrise||Ee(i.n,6,t.z)))} ${vo(i,t,n).length?c(i)+n.stop_+" "+l(i):a.next[2]}`]])}var{esc:ca,moonSvg:jS}=Dd,ft=n=>document.getElementById(n),An=864e5,rg=matchMedia("(prefers-reduced-motion:reduce)").matches,da=new URLSearchParams(location.hash.slice(1)),ag=new Intl.DisplayNames([jt.lang],{type:"region"}),It,Yn=!0,xe=new Date,wn=!1,rn=null,Uh=[],Fh="",hs=null,Oh="",qn=null,mi=null,zs="",la=0,zh=0,Nd=!1;function QS(){try{let e=JSON.parse(localStorage.city);if(e?.z)return e}catch{}let n=Intl.DateTimeFormat().resolvedOptions().timeZone,t=Lh[n]||Lh["Asia/Kolkata"];return{n:t[0],cc:t[1],la:t[2],lo:t[3],z:Lh[n]?n:"Asia/Kolkata"}}var tg=n=>jt.clock(n,It),Bd=n=>jt.long(n,It),Ld=n=>jt.slot(n,It),og=new Worker("worker.js?myd90qvw"),Gh=new Map,eg=0;og.onmessage=({data:n})=>{Gh.get(n.id)?.(n.r),Gh.delete(n.id),n.error&&console.error(n.error)};var ha=n=>new Promise(t=>{Gh.set(++eg,t),og.postMessage({id:eg,...n,c:{la:It.la,lo:It.lo,z:It.z}})}),ng="";function cg(){let n=Xn(xe),t=Ve(xe),{name:e,deva:i,date:s,plain:r}=Ad(jt,It,xe),a=na(xe);if(e!==ng&&(ft("name").textContent=ng=e,ft("deva").textContent=i,kd()),ft("date").textContent=s,ft("plain").textContent=r,ft("c").setAttribute("aria-valuenow",n+1),ft("c").setAttribute("aria-valuetext",`${e}, ${jt.plain(n)}, ${ft("date").textContent}`),wn){let o=Nn(Ve,n*12,new Date(+xe-t%12/12.19*An));jt.sky(t,n,ks(xe),a-o).forEach((c,l)=>ft("h"+(l+1)).textContent=c)}ft("now").hidden=ft("now2").hidden=Yn,l4()}var t4=n=>{let t=document.createRange();return t.selectNodeContents(n),t.getBoundingClientRect().width};function kd(){let n=ft("name"),t=innerWidth>900,e=Math.round((t?innerHeight<=800?78:100:80)*jt.size),i=ft("txt").getBoundingClientRect().width;n.style.setProperty("--fs",e+"px");let s=t4(n);s>i&&n.style.setProperty("--fs",Math.floor(e*i/s)+"px")}var e4=jt.days,Ud=n=>Bd(Ee(n,12,It.z)),cs=()=>Ce(new Date,It.z),Bh=n=>Math.round(["US","BS","KY","PW","FM","MH","LR"].includes(It.cc)?n*1.8+32:n)+"\xB0",n4=n=>{let t=qn?.hourly;if(!t)return null;let e=Math.round((n/1e3-t.time[0])/3600);return e>=0&&t.temperature_2m[e]!=null?[t.temperature_2m[e],t.weather_code[e]]:null},i4=+document.querySelector("main").dataset.day,s4=["today","nextup","facts","prayH","hours","list","answers","words"],ls=(n,t)=>{let e=ft(n);e.innerHTML!==t&&(e.innerHTML=t),e.style.visibility=""},Fd=n=>ft(n).style.visibility="hidden";function Od(){let n=hs;if(!n)return;let t=wd(jt,It,n,n.n===cs());ls("today",t),ft("today").hidden=wn||!t,ug(),lg(),hg(),ls("words",Rd(jt,It,n,xe)),dg()}function lg(){let n=hs;if(!n)return;let t=jt.facts,e=[],i=a=>jt.sky_(yo(a)[1]),s=qn?.current,r=qn?qn.daily.time.findIndex(a=>Ce(new Date(a*1e3+432e5),It.z)===n.n):-1;qn===!1&&Math.abs(n.n-cs())<9?e.push([t.weather,t.no]):Yn&&s?e.push([t.now,`${Bh(s.temperature_2m)}, ${i(s.weather_code)}`]):r>=0&&e.push([t.weather,`${t.from(Bh(qn.daily.temperature_2m_min[r]),Bh(qn.daily.temperature_2m_max[r]))}, ${i(qn.daily.weather_code[r])}`]),ls("facts",Td(jt,It,n,e))}function hg(){let n=hs,t=n.n===cs(),[e,i]=Ed(jt,It,n,t?Date.now():null,n4,Bh);ls("prayH",ca(jt.pray.title(t?"":Ud(n.n)))),ft("lead").textContent=i,ls("hours",e)}var Vh=null;function ug(){let n=mi,t=ft("nextup");t.hidden=wn||!Yn||!n&&!fa,!(t.hidden||!n)&&ls("nextup",Cd(jt,It,n,xe,cs()))}function dg(){Vh&&mi?.amavasya&&ls("answers",Id(jt,It,...Vh,mi,new Date))}async function r4(){let n=cs()+It.n+It.la;if(zs===n)return;zs=n,mi=Vh=null,fa||(Fd("list"),Fd("answers"));let t=cs(),e={};for(let[s,r]of[["ekadashi",2],["festival",2],["purnima",2],["amavasya",2],["pradosh",2],["sankashti",2]]){let a=await ha({what:"series",kind:s,n:t,count:r,reach:95});if(zs!==n)return;e[s]=a||[],s==="festival"&&(mi=e,ug())}let i=[await ha({what:"day",n:t}),await ha({what:"day",n:t+1})];zs===n&&(mi=e,Vh=i,fa=!1,ls("list",Pd(jt,It,mi,t)),dg())}async function a4(n){let t=cs(),e=jt.kind[n],i=jt.guide,s=ft("guide"),r=mi?.[n]||[],a=l=>{let h=r[0],u=n==="festival",d=h&&[h.breakFast&&i.fasts(tg(h.sunrise),Bd(h.breakFast[0]),Ld(h.breakFast)),h.also&&i.also(Ud(h.also)),h.pradosh&&i.pray(Ld(h.pradosh)),(n==="sankashti"||n==="purnima")&&h.moonrise&&i.moon(tg(h.moonrise)),u&&jt.say(h.name),u&&h.puja&&jt.puja(h.puja,Ld(h.puja.w)),u&&jt.split(h.name,new Date(h.n*An).getUTCFullYear())].filter(Boolean);s.innerHTML=`<h2>${u?i.title:e.name}</h2>${h?`<div class="next"><b>${u||n==="ekadashi"?ca(jt.name(h.name))+", ":""}${Ud(h.n)}${h.n-t>=0?", "+e4(h.n-t):""}</b>${d.map(f=>`<p>${ca(f)}</p>`).join("")}</div>`:""}${u?"":`<p>${e.what}</p><h3>${i.what}</h3><ul>${e.make.map(f=>`<li>${f}</li>`).join("")}</ul>`}<h3>${i.after}</h3><ul class="dates">${l?r.slice(1).map(f=>`<li><button data-n="${f.n}"><span>${jt.full(Ee(f.n,12,It.z),It)}</span><span>${u||n==="ekadashi"?ca(i.short(f.name)):""}</span></button></li>`).join(""):`<li>${i.wait}</li>`}</ul>${n==="ekadashi"?`<p>${i.other}</p>`:""}<div class="ends">${h?`<button class="go" data-n="${h.n}">${i.show}</button>`:""}${u?"":`<a class="link" style="color:inherit" href="${i.url(n)}">${i.all}</a>`}<button class="link" data-shut>${i.close}</button></div>`};a(!1),ft("gd").showModal(),ft("gd").scrollTop=0,s.querySelector(".go,.link")?.focus({preventScroll:!0});let o=zs,c=await ha({what:"series",kind:n,n:t,count:o4(n),reach:220});o!==zs||!c||(r=c,a(!0))}var o4=n=>n==="festival"?9:6,ig=0;function fg(n){clearTimeout(ig),ig=setTimeout(async()=>{let t=Ce(xe,It.z),e=t+It.n+It.la;if(e!==Oh){Oh=e;let i=await ha({what:"day",n:t});if(Oh!==e)return;hs=i,Od(),ua&&(ua(),ua=null),r4()}else Od()},n?0:140)}function c4(){let[n,t]=T1(new Date(+xe)),e=Ce(n,It.z)+1,i=Ce(t,It.z),s=e+It.n+It.la;if(s===Fh)return;Fh=s,Uh=[];for(let o=e;o<=i;o++)Uh.push(o);let r=Ce(new Date,It.z),a=o=>jt.mon(Ee(o,12,It.z),It);ft("mon").textContent=a(e)===a(i)?jt.month(Ee(e,12,It.z),It):jt.months(Ee(e,12,It.z),Ee(i,12,It.z),It),ft("days").innerHTML=Uh.map((o,c)=>{let l=Ee(o,18,It.z),h=String(new Date(o*An).getUTCDate());return`<button data-n="${o}"${o===r?' class="now"':""} aria-label="${Bd(l)}">${jS(Ve(l),It.la<0)}${h}${h==="1"||!c?`<small>${a(o)}</small>`:""}</button>`}).join(""),ua=()=>ha({what:"days",n:e,to:i}).then(o=>{Fh!==s||!o||o.forEach((c,l)=>{if(!c.length)return;let h=ft("days").children[l];h.insertAdjacentHTML("beforeend",`<i${c[0].big?"":' class="s"'}></i>`),h.title=c.map(u=>jt.name(u.name)).join(", "),h.setAttribute("aria-label",h.getAttribute("aria-label")+", "+h.title)})}),hs&&(ua(),ua=null),So=null}var ua=null,So=null;function l4(){c4();let n=Ce(xe,It.z),t=Uh.indexOf(n);if(t===So)return;let e=ft("days").children;So!==null&&e[So]?.removeAttribute("aria-current"),So=t;let i=e[t];if(i){i.setAttribute("aria-current","true");let s=ft("days");s.scrollWidth>s.clientWidth&&s.scrollTo({left:i.offsetLeft-s.offsetLeft-s.clientWidth/2+23,behavior:"auto"})}}function _i(n,t){+n<-22089888e5||+n>41024448e5||(xe=new Date(+n),rn?.set(xe),cg(),fg(t))}function Gs(n,t=!1){bo(),cancelAnimationFrame(zh);let e=+xe,i=+n,s=performance.now(),r=rg||Math.abs(i-e)>45*An?0:Math.min(1100,350+Math.abs(i-e)/An*40);if(Yn=t,!r)return _i(n,1);let a=()=>{let o=Math.min(1,(performance.now()-s)/r),c=o<.5?2*o*o:1-(2-2*o)**2/2;_i(new Date(e+(i-e)*c),o===1),o<1&&(zh=requestAnimationFrame(a))};a()}var pg=()=>Gs(new Date,!0);function mg(n){if(n===Ce(new Date,It.z))return pg();let t=j0(F.Sun,new Us(It.la,It.lo,0),1,Ee(n,0,It.z),1)?.date;Gs(t&&Ce(t,It.z)===n?new Date(+t+6e4):Ee(n,12,It.z))}function bo(){la&&cancelAnimationFrame(la),la=0,ft("play").textContent=jt.play}function h4(){if(la)return bo();cancelAnimationFrame(zh),Yn=!1,ft("play").textContent=jt.stop,kh();let n=+xe,t=performance.now(),e=()=>{let i=(performance.now()-t)/15e3;if(i>=1)return _i(new Date(n+29.53*An),1),bo();_i(new Date(n+i*29.53*An)),la=requestAnimationFrame(e)};la=requestAnimationFrame(e)}var kh=()=>{Nd=!0,ft("grab").hidden=ft("halo").hidden=!0};function wo(n){wn=n,document.body.classList.toggle("sky",n),ft("how").hidden=!n;for(let t of["a1","facts"])ft(t).hidden=n;if(hs&&Od(),ft("in").hidden=!0,!n)for(let t of["pS","pE","pN","grab","halo"])ft(t).hidden=!0;n||bo(),cg(),Wh(),rn?.view(n?1:0,rg),ft("hero").getBoundingClientRect().top<-40&&scrollTo({top:0})}function Wh(){if(!rn)return;let n=ft("stage").getBoundingClientRect(),t=n.width,e=n.height,i=innerWidth>900,s=i?ft("txt").getBoundingClientRect().right-n.left+20:0,r=i?[s+10,14,t-s-34,e-28]:[0,wn?34:4,t,e-(wn?34:8)],a=i?Math.min(132,e*.15):84,o=i?t-a-30:14,c=i?76:14;Object.assign(ft("in").style,{left:o+"px",top:c+"px",width:a+"px",height:a+"px"}),ft("inS").textContent=jt.seen(It),rn.size(t,e,r,[o,c,a],i?[(s+10)/t*2-1,9]:[-9,9]),kd()}var Mo=(n,t,e,i)=>{let s=ft(n);s.hidden=!i,i&&(s.style.transform=`translate(${t}px,${e}px) translate(-50%,-50%)`)};function u4(n){let t=wn&&n.s>.85;ft("in").hidden=!(wn&&n.s>.6),Mo("pS",n.sun[0],n.sun[1]+n.px*1.45+2,t&&Math.hypot(n.moon[0]-n.sun[0],n.moon[1]-n.sun[1])>n.px*3),Mo("pE",n.earth[0],n.earth[1]+n.px*.1,!1);let e=innerWidth<=900;e&&(ft("pN").textContent=jt.nak(ks(xe))),Mo("pN",Math.min(document.documentElement.clientWidth-74,Math.max(74,n.ring[0])),n.ring[1],t&&e),Mo("grab",e?document.documentElement.clientWidth-82:n.moon[0]+(n.moon[0]<n.earth[0]?-1:1)*(n.px+84),e?34:n.moon[1],t&&!Nd),Mo("halo",n.moon[0],n.moon[1],t&&!Nd),ft("halo").style.width=ft("halo").style.height=n.px*2+14+"px"}function d4(){let n=ft("c"),t=null,e=s=>{let r=n.getBoundingClientRect();return[s.clientX-r.left,s.clientY-r.top]};n.onpointerdown=s=>{if(s.button)return;let[r,a]=e(s);if(wn){let o=rn.pick(r,a);if(!o||o.r>6.9)return;t={a:o.a,e:Ve(xe),x:r,y:a,k:o}}else t={x:r,y:a,t0:+xe};bo(),cancelAnimationFrame(zh),n.setPointerCapture(s.pointerId),n.classList.add("drag")},n.onpointermove=s=>{let[r,a]=e(s);if(!t){if(wn){let o=rn.pick(r,a);n.style.cursor=o&&o.r<6.9?"":"default"}else n.style.cursor="";return}if(!(!t.go&&Math.hypot(r-t.x,a-t.y)<5))if(t.go=!0,Yn=!1,wn){kh();let o=rn.pick(r,a);if(!o||o.r<.5)return;let c=nn(o.a-t.a+180,360)-180;t.a=o.a,t.e+=c,_i(Nn(Ve,nn(t.e,360),new Date(+xe+c/12.19*An)))}else _i(new Date(t.t0+(r-t.x)/Math.max(320,n.clientWidth*.45)*15*An))};let i=()=>{if(t){if(n.classList.remove("drag"),!t.go&&wn&&t.k.r>1.9&&t.k.r<4.4){let s=Math.floor(t.k.a/12)*12+6,r=nn(s-Ve(xe)+180,360)-180;kh(),Gs(Nn(Ve,s,new Date(+xe+r/12.19*An)))}else t.go&&fg(1);t=null}};n.onpointerup=i,n.onpointercancel=i,n.onkeydown=s=>{let r={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[s.key];r&&(s.preventDefault(),kh(),Gs(new Date(+xe+r*An)))}}var f4=null,Ao=n=>n.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),$h=()=>f4||=fetch("data/cities.txt").then(n=>n.text()).then(n=>{let t=n.trim().split(`
`),e=t.shift().split("|");return t.map(i=>{let[s,r,a,o,c,l,h,u]=i.split("|");return{n:s,ad:o,cc:c,la:+l,lo:+h,z:e[u],k:[s,r,...a.split(",")].filter(Boolean).map(Ao)}}).map(i=>{let s=jt.keys(i);return s&&i.k.push(Ao(s)),i})}),sg=0;function zd(n=0){let t=It;clearTimeout(sg),W1(It).then(e=>{It===t&&(qn=e||!1,hs&&(lg(),hg()),e||(sg=setTimeout(zd,n?3e5:3e4,n+1)))})}addEventListener("online",()=>qn||zd());function To(n){fa=fa&&n===It,It={n:n.n,cc:n.cc,la:n.la,lo:n.lo,z:E1(n.z)};try{localStorage.city=JSON.stringify(It)}catch{}ft("city").textContent=jt.place(It,ag.of(It.cc)),Fh=Oh=zs="",hs=mi=qn=null,zd(),rn?.place(It.la,It.lo),Yn&&(xe=new Date),Wh(),_i(xe,1)}var gi=[],oa=0;async function p4(){let n=Ao(ft("q").value.trim());if(!n)return gi=[],Hh();let t=await $h();if(n!==Ao(ft("q").value.trim()))return;let e=[],i=[];for(let s of t)if(s.k.some(r=>r.startsWith(n))?e.push(s):i.length<8&&s.k.some(r=>r.includes(" "+n))&&i.push(s),e.length>40)break;e.sort((s,r)=>r.k.includes(n)-s.k.includes(n)),gi=[...e,...i].slice(0,8),oa=0,Hh(n)}function Hh(n){ft("msg").hidden=!(n&&!gi.length),ft("msg").textContent=jt.pick.none,ft("res").innerHTML=gi.map((t,e)=>`<li><button data-i="${e}"${e===oa?' class="on"':""}>${ca(jt.city(t))}<span>${ca([t.ad,ag.of(t.cc)].filter(Boolean).join(", "))}</span></button></li>`).join("")}ft("city").onclick=()=>{ft("q").value="",gi=[],Hh(),ft("dlg").showModal(),ft("q").focus(),$h()};ft("q").oninput=p4;ft("q").onkeydown=n=>{n.key==="Enter"&&gi[oa]&&(n.preventDefault(),To(gi[oa]),ft("dlg").close());let t={ArrowDown:1,ArrowUp:-1}[n.key];t&&gi.length&&(n.preventDefault(),oa=nn(oa+t,gi.length),Hh(1))};ft("res").onclick=n=>{let t=n.target.closest("button");t&&(To(gi[t.dataset.i]),ft("dlg").close())};ft("dlg").onclick=n=>{n.target===ft("dlg")&&ft("dlg").close()};ft("here").onclick=()=>{let n=t=>{ft("msg").hidden=!1,ft("msg").textContent=t};if(!navigator.geolocation)return n(jt.pick.no);n(jt.pick.look),navigator.geolocation.getCurrentPosition(async t=>{let{latitude:e,longitude:i}=t.coords,s=await $h(),r=Math.cos(e*Math.PI/180),a=null,o=1e9;for(let c of s){let l=(c.la-e)**2+((nn(c.lo-i+180,360)-180)*r)**2;l<o&&(o=l,a=c)}To({...a,la:e,lo:i,z:Intl.DateTimeFormat().resolvedOptions().timeZone||a.z}),ft("dlg").close()},()=>n(jt.pick.off),{timeout:12e3,maximumAge:6e5})};ft("why").onclick=()=>wo(!0);ft("back").onclick=()=>wo(!1);ft("play").onclick=h4;ft("now").onclick=ft("now2").onclick=pg;ft("days").onclick=n=>{let t=n.target.closest("button");t&&mg(+t.dataset.n)};ft("prev").onclick=()=>Gs(new Date(+xe-29.53*An));ft("next").onclick=()=>Gs(new Date(+xe+29.53*An));It=QS();da.get("t")&&(xe=new Date(da.get("t")),Yn=!1);var fa=Yn&&!da.get("city")&&i4===cs()&&Math.abs(It.la-28.621)+Math.abs(It.lo-77.215)<.02;fa||s4.forEach(Fd);for(let n of["nextup","list"])ft(n).onclick=t=>{let e=t.target.closest("button");e&&a4(e.dataset.k)};ft("gd").onclick=n=>{let t=n.target.closest("[data-n]");t?(ft("gd").close(),wn&&wo(!1),mg(+t.dataset.n),scrollTo({top:0})):(n.target===ft("gd")||n.target.closest("[data-shut]"))&&ft("gd").close()};try{rn=N1(ft("c"),u4),d4()}catch(n){console.error(n),document.body.classList.add("nogl"),ft("why").hidden=!0}da.get("city")&&$h().then(n=>{let t=Ao(da.get("city")),e=n.find(i=>i.k.includes(t));e&&To(e)});To(It);da.has("sky")&&(rn&&(rn.A.s=rn.A.to=1),wo(!0));Promise.all([document.fonts.load("700 40px Anek"),jt.lang==="hi"&&document.fonts.load("600 40px AnekD","\u0905")]).then(()=>document.fonts.ready).then(()=>{rn?.ready(),kd()});new ResizeObserver(()=>Wh()).observe(ft("hero"));addEventListener("resize",()=>{Wh(),rn&&rn.go()});setInterval(()=>{Yn&&!document.hidden&&_i(new Date)},2e4);document.addEventListener("visibilitychange",()=>{Yn&&!document.hidden&&_i(new Date)});window.panchang={get t(){return xe},get busy(){return Gh.size+(mi?0:1)},get city(){return It},to:_i,fly:Gs,view:wo,sc:rn};k1();
/**
    @preserve

    Astronomy library for JavaScript (browser and Node.js).
    https://github.com/cosinekitty/astronomy

    MIT License

    Copyright (c) 2019-2023 Don Cross <cosinekitty@gmail.com>

    Permission is hereby granted, free of charge, to any person obtaining a copy
    of this software and associated documentation files (the "Software"), to deal
    in the Software without restriction, including without limitation the rights
    to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
    copies of the Software, and to permit persons to whom the Software is
    furnished to do so, subject to the following conditions:

    The above copyright notice and this permission notice shall be included in all
    copies or substantial portions of the Software.

    THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
    IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
    FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
    AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
    LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
    OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
    SOFTWARE.
*/
/**
 * @fileoverview Astronomy calculation library for browser scripting and Node.js.
 * @author Don Cross <cosinekitty@gmail.com>
 * @license MIT
 */
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
