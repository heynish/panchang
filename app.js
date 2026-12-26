var u1=Object.create;var oo=Object.defineProperty;var d1=Object.getOwnPropertyDescriptor;var f1=Object.getOwnPropertyNames;var p1=Object.getPrototypeOf,m1=Object.prototype.hasOwnProperty;var g1=(n,t)=>()=>(n&&(t=n(n=0)),t);var _1=(n,t)=>()=>(t||n((t={exports:{}}).exports,t),t.exports),x1=(n,t)=>{for(var e in t)oo(n,e,{get:t[e],enumerable:!0})},hd=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of f1(t))!m1.call(n,s)&&s!==e&&oo(n,s,{get:()=>t[s],enumerable:!(i=d1(t,s))||i.enumerable});return n};var y1=(n,t,e)=>(e=n!=null?u1(p1(n)):{},hd(t||!n||!n.__esModule?oo(e,"default",{value:n,enumerable:!0}):e,n)),v1=n=>hd(oo({},"__esModule",{value:!0}),n);var gm={};x1(gm,{AU_PER_LY:()=>bp,AngleBetween:()=>Yl,AngleFromSun:()=>Nr,Apsis:()=>Ps,ApsisKind:()=>qi,AstroTime:()=>ai,Atmosphere:()=>Xp,AtmosphereInfo:()=>Dl,AxisInfo:()=>Ga,BackdatePosition:()=>Gp,BaryState:()=>Vy,Body:()=>F,CALLISTO_RADIUS_KM:()=>ty,C_AUDAY:()=>ql,CalcMoonCount:()=>Up,CombineRotation:()=>Ji,Constellation:()=>xv,ConstellationInfo:()=>Fl,CorrectLightTravel:()=>Vp,DEG2RAD:()=>ct,DefineStar:()=>gy,DeltaT_EspenakMeeus:()=>w0,DeltaT_JplHorizons:()=>xy,EUROPA_RADIUS_KM:()=>Q3,EclipseEvent:()=>Vl,EclipseKind:()=>Pn,Ecliptic:()=>Oa,EclipticCoordinates:()=>wl,EclipticGeoMoon:()=>As,EclipticLongitude:()=>Cs,Elongation:()=>$p,ElongationEvent:()=>Ul,Equator:()=>Wa,EquatorFromVector:()=>N0,EquatorialCoordinates:()=>Dr,GANYMEDE_RADIUS_KM:()=>j3,GeoEmbState:()=>C0,GeoMoon:()=>hn,GeoMoonState:()=>Xa,GeoVector:()=>xn,GlobalSolarEclipseInfo:()=>kl,GravitySimulator:()=>S0,HOUR2RAD:()=>r0,HelioDistance:()=>ws,HelioState:()=>Cl,HelioVector:()=>si,Horizon:()=>jl,HorizonFromVector:()=>ov,HorizontalCoordinates:()=>bl,HourAngle:()=>Qy,HourAngleEvent:()=>Ll,IO_RADIUS_KM:()=>Z3,IdentityMatrix:()=>rv,Illumination:()=>yl,IlluminationInfo:()=>Pl,InverseRefraction:()=>Zp,InverseRotation:()=>Br,JUPITER_EQUATORIAL_RADIUS_KM:()=>Y3,JUPITER_MEAN_RADIUS_KM:()=>K3,JUPITER_POLAR_RADIUS_KM:()=>J3,JupiterMoons:()=>ky,JupiterMoonsInfo:()=>Rl,KM_PER_AU:()=>Me,LagrangePoint:()=>Nv,LagrangePointFast:()=>mm,Libration:()=>Ay,LibrationInfo:()=>Al,LocalSolarEclipseInfo:()=>Gl,LunarEclipseInfo:()=>Ol,MakeRotation:()=>Ry,MakeTime:()=>Ot,MassProduct:()=>l0,MoonPhase:()=>D0,MoonQuarter:()=>Il,NextGlobalSolarEclipse:()=>Tv,NextLocalSolarEclipse:()=>Cv,NextLunarApsis:()=>nv,NextLunarEclipse:()=>wv,NextMoonNode:()=>Dv,NextMoonQuarter:()=>qy,NextPlanetApsis:()=>sv,NextTransit:()=>Iv,NodeEventInfo:()=>Wl,NodeEventKind:()=>bi,Observer:()=>Es,ObserverGravity:()=>Dy,ObserverState:()=>Py,ObserverVector:()=>Cy,PairLongitude:()=>I0,Pivot:()=>av,PlanetOrbitalPeriod:()=>_y,RAD2DEG:()=>Ce,RAD2HOUR:()=>A0,Refraction:()=>Va,RotateState:()=>nh,RotateVector:()=>Ts,RotationAxis:()=>z0,RotationMatrix:()=>Ne,Rotation_ECL_EQD:()=>em,Rotation_ECL_EQJ:()=>lv,Rotation_ECL_HOR:()=>nm,Rotation_ECT_EQD:()=>im,Rotation_ECT_EQJ:()=>uv,Rotation_EQD_ECL:()=>tm,Rotation_EQD_ECT:()=>sm,Rotation_EQD_EQJ:()=>rh,Rotation_EQD_HOR:()=>F0,Rotation_EQJ_ECL:()=>ih,Rotation_EQJ_ECT:()=>hv,Rotation_EQJ_EQD:()=>sh,Rotation_EQJ_GAL:()=>pv,Rotation_EQJ_HOR:()=>dv,Rotation_GAL_EQJ:()=>mv,Rotation_HOR_ECL:()=>fv,Rotation_HOR_EQD:()=>Qp,Rotation_HOR_EQJ:()=>jp,Search:()=>Ve,SearchAltitude:()=>Jy,SearchGlobalSolarEclipse:()=>lm,SearchHourAngle:()=>Zy,SearchLocalSolarEclipse:()=>um,SearchLunarApsis:()=>Yp,SearchLunarEclipse:()=>om,SearchMaxElongation:()=>tv,SearchMoonNode:()=>pm,SearchMoonPhase:()=>Yi,SearchMoonQuarter:()=>Wp,SearchPeakMagnitude:()=>ev,SearchPlanetApsis:()=>Jp,SearchRelativeLongitude:()=>Ur,SearchRiseSet:()=>L0,SearchSunLongitude:()=>Hp,SearchTransit:()=>dm,SeasonInfo:()=>Nl,Seasons:()=>jy,SetDeltaTFunction:()=>yy,SiderealTime:()=>Op,SphereFromVector:()=>U0,Spherical:()=>Xi,StateVector:()=>Ie,SunPosition:()=>th,TransitInfo:()=>Hl,Vector:()=>fe,VectorFromHorizon:()=>cv,VectorFromSphere:()=>eh,VectorObserver:()=>Iy,e_tilt:()=>$i});function l0(n){switch(n){case F.Sun:return Ha;case F.Mercury:return a0;case F.Venus:return o0;case F.Earth:return Fa;case F.Moon:return Ml;case F.EMB:return Fa+Ml;case F.Mars:return c0;case F.Jupiter:return Tr;case F.Saturn:return Er;case F.Uranus:return Rr;case F.Neptune:return Cr;case F.Pluto:return fy;default:throw`Do not know mass product for body: ${n}`}}function Sl(n){if(n!==!0&&n!==!1)throw console.trace(),`Value is not boolean: ${n}`;return n}function ue(n){if(!Number.isFinite(n))throw console.trace(),`Value is not a finite number: ${n}`;return n}function xr(n){return n-Math.floor(n)}function Yl(n,t){let e=n.x*n.x+n.y*n.y+n.z*n.z;if(Math.abs(e)<1e-8)throw"AngleBetween: first vector is too short.";let i=t.x*t.x+t.y*t.y+t.z*t.z;if(Math.abs(i)<1e-8)throw"AngleBetween: second vector is too short.";let s=(n.x*t.x+n.y*t.y+n.z*t.z)/Math.sqrt(e*i);return s<=-1?180:s>=1?0:Ce*Math.acos(s)}function Ip(n){let t=py.indexOf(n);return t>=0?my[t]:null}function Jl(n){let t=Ip(n);return t&&t.dist>0?t:null}function gy(n,t,e,i){let s=Ip(n);if(!s)throw`Invalid star body: ${n}`;if(ue(t),ue(e),ue(i),t<0||t>=24)throw`Invalid right ascension for star: ${t}`;if(e<-90||e>90)throw`Invalid declination for star: ${e}`;if(i<1)throw`Invalid star distance: ${i}`;s.ra=t,s.dec=e,s.dist=i*bp}function _y(n){if(n in ri)return ri[n].OrbitalPeriod;throw`Unknown orbital period for: ${n}`}function w0(n){var t,e,i,s,r,a,c;let o=2e3+(n-14)/wp;return o<-500?(t=(o-1820)/100,-20+32*t*t):o<500?(t=o/100,e=t*t,i=t*e,s=e*e,r=e*i,a=i*i,10583.6-1014.41*t+33.78311*e-5.952053*i-.1798452*s+.022174192*r+.0090316521*a):o<1600?(t=(o-1e3)/100,e=t*t,i=t*e,s=e*e,r=e*i,a=i*i,1574.2-556.01*t+71.23472*e+.319781*i-.8503463*s-.005050998*r+.0083572073*a):o<1700?(t=o-1600,e=t*t,i=t*e,120-.9808*t-.01532*e+i/7129):o<1800?(t=o-1700,e=t*t,i=t*e,s=e*e,8.83+.1603*t-.0059285*e+13336e-8*i-s/1174e3):o<1860?(t=o-1800,e=t*t,i=t*e,s=e*e,r=e*i,a=i*i,c=i*s,13.72-.332447*t+.0068612*e+.0041116*i-37436e-8*s+121272e-10*r-1699e-10*a+875e-12*c):o<1900?(t=o-1860,e=t*t,i=t*e,s=e*e,r=e*i,7.62+.5737*t-.251754*e+.01680668*i-.0004473624*s+r/233174):o<1920?(t=o-1900,e=t*t,i=t*e,s=e*e,-2.79+1.494119*t-.0598939*e+.0061966*i-197e-6*s):o<1941?(t=o-1920,e=t*t,i=t*e,21.2+.84493*t-.0761*e+.0020936*i):o<1961?(t=o-1950,e=t*t,i=t*e,29.07+.407*t-e/233+i/2547):o<1986?(t=o-1975,e=t*t,i=t*e,45.45+1.067*t-e/260-i/718):o<2005?(t=o-2e3,e=t*t,i=t*e,s=e*e,r=e*i,63.86+.3345*t-.060374*e+.0017275*i+651814e-9*s+2373599e-11*r):o<2050?(t=o-2e3,62.92+.32217*t+.005589*t*t):o<2150?(t=(o-1820)/100,-20+32*t*t-.5628*(2150-o)):(t=(o-1820)/100,-20+32*t*t)}function xy(n){return w0(Math.min(n,17*wp))}function yy(n){Dp=n}function fp(n){return n+Dp(n)/86400}function vy(n,t,e){return new ai(n.ut+e*(t.ut-n.ut))}function Ot(n){return n instanceof ai?n:new ai(n)}function My(n){function t(d){return d%ey*vr}let e=n.tt/36525,i=t(128710479305e-5+e*1295965810481e-4),s=t(335779.526232+e*17395272628478e-4),r=t(107226070369e-5+e*1602961601209e-3),a=t(450160.398036-e*69628905431e-4),c=Math.sin(a),o=Math.cos(a),l=(-172064161-174666*e)*c+33386*o,h=(92052331+9086*e)*o+15377*c,u=2*(s-r+a);return c=Math.sin(u),o=Math.cos(u),l+=(-13170906-1675*e)*c-13696*o,h+=(5730336-3015*e)*o-4587*c,u=2*(s+a),c=Math.sin(u),o=Math.cos(u),l+=(-2276413-234*e)*c+2796*o,h+=(978459-485*e)*o+1374*c,u=2*a,c=Math.sin(u),o=Math.cos(u),l+=(2074554+207*e)*c-698*o,h+=(-897492+470*e)*o-291*c,c=Math.sin(i),o=Math.cos(i),l+=(1475877-3633*e)*c+11817*o,h+=(73871-184*e)*o-1924*c,{dpsi:-135e-6+l*1e-7,deps:388e-6+h*1e-7}}function Lp(n){var t=n.tt/36525,e=((((-434e-10*t-576e-9)*t+.0020034)*t-1831e-7)*t-46.836769)*t+84381.406;return e/3600}function $i(n){if(!fl||Math.abs(fl.tt-n.tt)>1e-6){let t=My(n),e=Lp(n),i=e+t.deps/3600;fl={tt:n.tt,dpsi:t.dpsi,deps:t.deps,ee:t.dpsi*Math.cos(e*ct)/15,mobl:e,tobl:i}}return fl}function Np(n,t){let e=n*ct,i=Math.cos(e),s=Math.sin(e);return[t[0],t[1]*i-t[2]*s,t[1]*s+t[2]*i]}function Sy(n,t){return Np(Lp(n),t)}function Wi(n){++Up;let t=n.tt/36525;function e(Rt,Bt){let Dt=[],Yt;for(Yt=0;Yt<=Bt-Rt;++Yt)Dt.push(0);return{min:Rt,array:Dt}}function i(Rt,Bt,Dt,Yt){let Qt=[];for(let Ee=0;Ee<=Bt-Rt;++Ee)Qt.push(e(Dt,Yt));return{min:Rt,array:Qt}}function s(Rt,Bt,Dt){let Yt=Rt.array[Bt-Rt.min];return Yt.array[Dt-Yt.min]}function r(Rt,Bt,Dt,Yt){let Qt=Rt.array[Bt-Rt.min];Qt.array[Dt-Qt.min]=Yt}let a,c,o,l,h,u,d,p,m,y,f,g,M,T,w,E,A,_,b,D,R,N,k,L=i(-6,6,1,4),B=i(-6,6,1,4);function W(Rt,Bt){return s(L,Rt,Bt)}function Z(Rt,Bt){return s(B,Rt,Bt)}function z(Rt,Bt,Dt){return r(L,Rt,Bt,Dt)}function tt(Rt,Bt,Dt){return r(B,Rt,Bt,Dt)}function q(Rt,Bt,Dt,Yt,Qt){Qt(Rt*Dt-Bt*Yt,Bt*Dt+Rt*Yt)}function $(Rt){return Math.sin(Vn*Rt)}d=t*t,m=0,k=0,f=0,g=3422.7;var ht=$(.19833+.05611*t),St=$(.27869+.04508*t),jt=$(.16827-.36903*t),Y=$(.34734-5.37261*t),gt=$(.10498-5.37899*t),bt=$(.42681-.41855*t),Ut=$(.14943-5.37511*t);for(_=.84*ht+.31*St+14.27*jt+7.26*Y+.28*gt+.24*bt,b=2.94*ht+.31*St+14.27*jt+9.34*Y+1.12*gt+.83*bt,D=-6.4*ht-1.89*bt,R=.21*ht+.31*St+14.27*jt-88.7*Y-15.3*gt+.24*bt-1.86*Ut,N=_-D,p=-3332e-9*$(.59734-5.37261*t)-539e-9*$(.35498-5.37899*t)-64e-9*$(.39943-5.37511*t),M=Vn*xr(.60643382+1336.85522467*t-313e-8*d)+_/Hi,T=Vn*xr(.37489701+1325.55240982*t+2565e-8*d)+b/Hi,w=Vn*xr(.99312619+99.99735956*t-44e-8*d)+D/Hi,E=Vn*xr(.25909118+1342.2278298*t-892e-8*d)+R/Hi,A=Vn*xr(.82736186+1236.85308708*t-397e-8*d)+N/Hi,h=1;h<=4;++h){switch(h){case 1:o=T,c=4,l=1.000002208;break;case 2:o=w,c=3,l=.997504612-.002495388*t;break;case 3:o=E,c=4,l=1.000002708+139.978*p;break;case 4:o=A,c=6,l=1;break;default:throw`Internal error: I = ${h}`}for(z(0,h,1),z(1,h,Math.cos(o)*l),tt(0,h,0),tt(1,h,Math.sin(o)*l),u=2;u<=c;++u)q(W(u-1,h),Z(u-1,h),W(1,h),Z(1,h),(Rt,Bt)=>(z(u,h,Rt),tt(u,h,Bt)));for(u=1;u<=c;++u)z(-u,h,W(u,h)),tt(-u,h,-Z(u,h))}function _t(Rt,Bt,Dt,Yt){for(var Qt={x:1,y:0},Ee=[0,Rt,Bt,Dt,Yt],le=1;le<=4;++le)Ee[le]!==0&&q(Qt.x,Qt.y,W(Ee[le],le),Z(Ee[le],le),(at,K)=>(Qt.x=at,Qt.y=K));return Qt}function H(Rt,Bt,Dt,Yt,Qt,Ee,le,at){var K=_t(Qt,Ee,le,at);m+=Rt*K.y,k+=Bt*K.y,f+=Dt*K.x,g+=Yt*K.x}H(13.902,14.06,-.001,.2607,0,0,0,4),H(.403,-4.01,.394,.0023,0,0,0,3),H(2369.912,2373.36,.601,28.2333,0,0,0,2),H(-125.154,-112.79,-.725,-.9781,0,0,0,1),H(1.979,6.98,-.445,.0433,1,0,0,4),H(191.953,192.72,.029,3.0861,1,0,0,2),H(-8.466,-13.51,.455,-.1093,1,0,0,1),H(22639.5,22609.07,.079,186.5398,1,0,0,0),H(18.609,3.59,-.094,.0118,1,0,0,-1),H(-4586.465,-4578.13,-.077,34.3117,1,0,0,-2),H(3.215,5.44,.192,-.0386,1,0,0,-3),H(-38.428,-38.64,.001,.6008,1,0,0,-4),H(-.393,-1.43,-.092,.0086,1,0,0,-6),H(-.289,-1.59,.123,-.0053,0,1,0,4),H(-24.42,-25.1,.04,-.3,0,1,0,2),H(18.023,17.93,.007,.1494,0,1,0,1),H(-668.146,-126.98,-1.302,-.3997,0,1,0,0),H(.56,.32,-.001,-.0037,0,1,0,-1),H(-165.145,-165.06,.054,1.9178,0,1,0,-2),H(-1.877,-6.46,-.416,.0339,0,1,0,-4),H(.213,1.02,-.074,.0054,2,0,0,4),H(14.387,14.78,-.017,.2833,2,0,0,2),H(-.586,-1.2,.054,-.01,2,0,0,1),H(769.016,767.96,.107,10.1657,2,0,0,0),H(1.75,2.01,-.018,.0155,2,0,0,-1),H(-211.656,-152.53,5.679,-.3039,2,0,0,-2),H(1.225,.91,-.03,-.0088,2,0,0,-3),H(-30.773,-34.07,-.308,.3722,2,0,0,-4),H(-.57,-1.4,-.074,.0109,2,0,0,-6),H(-2.921,-11.75,.787,-.0484,1,1,0,2),H(1.267,1.52,-.022,.0164,1,1,0,1),H(-109.673,-115.18,.461,-.949,1,1,0,0),H(-205.962,-182.36,2.056,1.4437,1,1,0,-2),H(.233,.36,.012,-.0025,1,1,0,-3),H(-4.391,-9.66,-.471,.0673,1,1,0,-4),H(.283,1.53,-.111,.006,1,-1,0,4),H(14.577,31.7,-1.54,.2302,1,-1,0,2),H(147.687,138.76,.679,1.1528,1,-1,0,0),H(-1.089,.55,.021,0,1,-1,0,-1),H(28.475,23.59,-.443,-.2257,1,-1,0,-2),H(-.276,-.38,-.006,-.0036,1,-1,0,-3),H(.636,2.27,.146,-.0102,1,-1,0,-4),H(-.189,-1.68,.131,-.0028,0,2,0,2),H(-7.486,-.66,-.037,-.0086,0,2,0,0),H(-8.096,-16.35,-.74,.0918,0,2,0,-2),H(-5.741,-.04,0,-9e-4,0,0,2,2),H(.255,0,0,0,0,0,2,1),H(-411.608,-.2,0,-.0124,0,0,2,0),H(.584,.84,0,.0071,0,0,2,-1),H(-55.173,-52.14,0,-.1052,0,0,2,-2),H(.254,.25,0,-.0017,0,0,2,-3),H(.025,-1.67,0,.0031,0,0,2,-4),H(1.06,2.96,-.166,.0243,3,0,0,2),H(36.124,50.64,-1.3,.6215,3,0,0,0),H(-13.193,-16.4,.258,-.1187,3,0,0,-2),H(-1.187,-.74,.042,.0074,3,0,0,-4),H(-.293,-.31,-.002,.0046,3,0,0,-6),H(-.29,-1.45,.116,-.0051,2,1,0,2),H(-7.649,-10.56,.259,-.1038,2,1,0,0),H(-8.627,-7.59,.078,-.0192,2,1,0,-2),H(-2.74,-2.54,.022,.0324,2,1,0,-4),H(1.181,3.32,-.212,.0213,2,-1,0,2),H(9.703,11.67,-.151,.1268,2,-1,0,0),H(-.352,-.37,.001,-.0028,2,-1,0,-1),H(-2.494,-1.17,-.003,-.0017,2,-1,0,-2),H(.36,.2,-.012,-.0043,2,-1,0,-4),H(-1.167,-1.25,.008,-.0106,1,2,0,0),H(-7.412,-6.12,.117,.0484,1,2,0,-2),H(-.311,-.65,-.032,.0044,1,2,0,-4),H(.757,1.82,-.105,.0112,1,-2,0,2),H(2.58,2.32,.027,.0196,1,-2,0,0),H(2.533,2.4,-.014,-.0212,1,-2,0,-2),H(-.344,-.57,-.025,.0036,0,3,0,-2),H(-.992,-.02,0,0,1,0,2,2),H(-45.099,-.02,0,-.001,1,0,2,0),H(-.179,-9.52,0,-.0833,1,0,2,-2),H(-.301,-.33,0,.0014,1,0,2,-4),H(-6.382,-3.37,0,-.0481,1,0,-2,2),H(39.528,85.13,0,-.7136,1,0,-2,0),H(9.366,.71,0,-.0112,1,0,-2,-2),H(.202,.02,0,0,1,0,-2,-4),H(.415,.1,0,.0013,0,1,2,0),H(-2.152,-2.26,0,-.0066,0,1,2,-2),H(-1.44,-1.3,0,.0014,0,1,-2,2),H(.384,-.04,0,0,0,1,-2,-2),H(1.938,3.6,-.145,.0401,4,0,0,0),H(-.952,-1.58,.052,-.013,4,0,0,-2),H(-.551,-.94,.032,-.0097,3,1,0,0),H(-.482,-.57,.005,-.0045,3,1,0,-2),H(.681,.96,-.026,.0115,3,-1,0,0),H(-.297,-.27,.002,-9e-4,2,2,0,-2),H(.254,.21,-.003,0,2,-2,0,-2),H(-.25,-.22,.004,.0014,1,3,0,-2),H(-3.996,0,0,4e-4,2,0,2,0),H(.557,-.75,0,-.009,2,0,2,-2),H(-.459,-.38,0,-.0053,2,0,-2,2),H(-1.298,.74,0,4e-4,2,0,-2,0),H(.538,1.14,0,-.0141,2,0,-2,-2),H(.263,.02,0,0,1,1,2,0),H(.426,.07,0,-6e-4,1,1,-2,-2),H(-.304,.03,0,3e-4,1,-1,2,0),H(-.372,-.19,0,-.0027,1,-1,-2,2),H(.418,0,0,0,0,0,4,0),H(-.33,-.04,0,0,3,0,2,0);function de(Rt,Bt,Dt,Yt,Qt){return Rt*_t(Bt,Dt,Yt,Qt).y}y=0,y+=de(-526.069,0,0,1,-2),y+=de(-3.352,0,0,1,-4),y+=de(44.297,1,0,1,-2),y+=de(-6,1,0,1,-4),y+=de(20.599,-1,0,1,0),y+=de(-30.598,-1,0,1,-2),y+=de(-24.649,-2,0,1,0),y+=de(-2,-2,0,1,-2),y+=de(-22.571,0,1,1,-2),y+=de(10.985,0,-1,1,-2),m+=.82*$(.7736-62.5512*t)+.31*$(.0466-125.1025*t)+.35*$(.5785-25.1042*t)+.66*$(.4591+1335.8075*t)+.64*$(.313-91.568*t)+1.14*$(.148+1331.2898*t)+.21*$(.5918+1056.5859*t)+.44*$(.5784+1322.8595*t)+.24*$(.2275-5.7374*t)+.28*$(.2965+2.6929*t)+.33*$(.3132+6.3368*t),a=E+k/Hi;let kt=(1.000002708+139.978*p)*(18518.511+1.189+f)*Math.sin(a)-6.24*Math.sin(3*a)+y;return{geo_eclip_lon:Vn*xr((M+m/Hi)/Vn),geo_eclip_lat:Math.PI/(180*3600)*kt,distance_au:Hi*ry/(.999953253*g)}}function Ay(n){let t=Ot(n),e=t.tt/36525,i=e*e,s=i*e,r=i*i,a=Wi(t),c=a.geo_eclip_lon,o=a.geo_eclip_lat,l=a.distance_au*Me,h=ct*1.543,u=ct*yr(93.272095+483202.0175233*e-.0036539*i-s/3526e3+r/86331e4),d=ct*yr(125.0445479-1934.1362891*e+.0020754*i+s/467441-r/60616e3),p=ct*yr(357.5291092+35999.0502909*e-1536e-7*i+s/2449e4),m=ct*yr(134.9633964+477198.8675055*e+.0087414*i+s/69699-r/14712e3),y=ct*yr(297.8501921+445267.1114034*e-.0018819*i+s/545868-r/113065e3),f=1-.002516*e-74e-7*i,g=c-d,M=Math.atan2(Math.sin(g)*Math.cos(o)*Math.cos(h)-Math.sin(o)*Math.sin(h),Math.cos(g)*Math.cos(o)),T=Or(Ce*(M-u)),w=Math.asin(-Math.sin(g)*Math.cos(o)*Math.sin(h)-Math.sin(o)*Math.cos(h)),E=ct*(119.75+131.849*e),A=ct*(72.56+20.186*e),_=-.02752*Math.cos(m)+-.02245*Math.sin(u)+.00684*Math.cos(m-2*u)+-.00293*Math.cos(2*u)+-85e-5*Math.cos(2*u-2*y)+-54e-5*Math.cos(m-2*y)+-2e-4*Math.sin(m+u)+-2e-4*Math.cos(m+2*u)+-2e-4*Math.cos(m-u)+14e-5*Math.cos(m+2*u-2*y),b=-.02816*Math.sin(m)+.02244*Math.cos(u)+-.00682*Math.sin(m-2*u)+-.00279*Math.sin(2*u)+-83e-5*Math.sin(2*u-2*y)+69e-5*Math.sin(m-2*y)+4e-4*Math.cos(m+u)+-25e-5*Math.sin(2*m)+-23e-5*Math.sin(m+2*u)+2e-4*Math.cos(m-u)+19e-5*Math.sin(m-u)+13e-5*Math.sin(m+2*u-2*y)+-1e-4*Math.cos(m-3*u),R=-(.0252*f*Math.sin(p)+.00473*Math.sin(2*m-2*u)+-.00467*Math.sin(m)+.00396*Math.sin(E)+.00276*Math.sin(2*m-2*y)+.00196*Math.sin(d)+-.00183*Math.cos(m-u)+.00115*Math.sin(m-2*y)+-96e-5*Math.sin(m-y)+46e-5*Math.sin(2*u-2*y)+-39e-5*Math.sin(m-u)+-32e-5*Math.sin(m-p-y)+27e-5*Math.sin(2*m-p-2*y)+23e-5*Math.sin(A)+-14e-5*Math.sin(2*y)+14e-5*Math.cos(2*m-2*u)+-12e-5*Math.sin(m-2*u)+-12e-5*Math.sin(2*m)+11e-5*Math.sin(2*m-2*p-2*y))+(_*Math.cos(M)+b*Math.sin(M))*Math.tan(w),N=b*Math.cos(M)-_*Math.sin(M),k=2*Ce*Math.atan(Cn/Math.sqrt(l*l-Cn*Cn));return new Al(Ce*w+N,T+R,Ce*o,Ce*c,l,k)}function Fp(n,t){return[n.rot[0][0]*t[0]+n.rot[1][0]*t[1]+n.rot[2][0]*t[2],n.rot[0][1]*t[0]+n.rot[1][1]*t[1]+n.rot[2][1]*t[2],n.rot[0][2]*t[0]+n.rot[1][2]*t[1]+n.rot[2][2]*t[2]]}function Pr(n,t,e){let i=Kl(t,e);return Fp(i,n)}function pp(n,t,e){let i=Kl(t,e);return nh(i,n)}function Kl(n,t){let e=n.tt/36525,i=84381.406,s=((((-951e-10*e+132851e-9)*e-.00114045)*e-1.0790069)*e+5038.481507)*e,r=((((3337e-10*e-467e-9)*e-.00772503)*e+.0512623)*e-.025754)*e+i,a=((((-56e-9*e+170663e-9)*e-.00121197)*e-2.3814292)*e+10.556403)*e;i*=vr,s*=vr,r*=vr,a*=vr;let c=Math.sin(i),o=Math.cos(i),l=Math.sin(-s),h=Math.cos(-s),u=Math.sin(-r),d=Math.cos(-r),p=Math.sin(a),m=Math.cos(a),y=m*h-l*p*d,f=m*l*o+p*d*h*o-c*p*u,g=m*l*c+p*d*h*c+o*p*u,M=-p*h-l*m*d,T=-p*l*o+m*d*h*o-c*m*u,w=-p*l*c+m*d*h*c+o*m*u,E=l*u,A=-u*h*o-c*d,_=-u*h*c+d*o;if(t===we.Into2000)return new Ne([[y,f,g],[M,T,w],[E,A,_]]);if(t===we.From2000)return new Ne([[y,M,E],[f,T,A],[g,w,_]]);throw"Invalid precess direction"}function by(n){let t=.779057273264+.00273781191135448*n.ut,e=n.ut%1,i=360*((t+e)%1);return i<0&&(i+=360),i}function Ei(n){if(!pl||pl.tt!==n.tt){let t=n.tt/36525,e=15*$i(n).ee,i=by(n),r=((e+.014506+((((-368e-10*t-29956e-9)*t-44e-8)*t+1.3915817)*t+4612.156534)*t)/3600+i)%360/15;r<0&&(r+=24),pl={tt:n.tt,st:r}}return pl.st}function Op(n){let t=Ot(n);return Ei(t)}function wy(n,t){let e=n[0]*Me,i=n[1]*Me,s=n[2]*Me,r=Math.hypot(e,i),a,c,o;if(r<1e-6)a=0,c=s>0?90:-90,o=Math.abs(s)-ay;else{let l=Math.atan2(i,e);for(a=Ce*l-15*t;a<=-180;)a+=360;for(;a>180;)a-=360;let h=Math.atan2(s,r),u,d,p,m=0;for(;;){if(++m>10)throw"inverse_terra failed to converge.";u=Math.cos(h),d=Math.sin(h);let f=(Mr-1)*Ti,g=u*u,M=d*d,T=g+Mr*M;p=Math.sqrt(T);let w=f*d*u/p-s*u+r*d;if(Math.abs(w)<1e-8)break;let E=f*((g-M)/p-M*g*(Mr-1)/(f*T))+s*d+r*u;h-=w/E}c=Ce*h;let y=Ti/p;Math.abs(d)>Math.abs(u)?o=s/d-Mr*y:o=r/u-y}return new Es(c,a,1e3*o)}function T0(n,t){let e=n.latitude*ct,i=Math.sin(e),s=Math.cos(e),r=1/Math.hypot(s,ii*i),a=Mr*r,c=n.height/1e3,o=Ti*r+c,l=Ti*a+c,h=(15*t+n.longitude)*ct,u=Math.sin(h),d=Math.cos(h);return{pos:[o*s*d/Me,o*s*u/Me,l*i/Me],vel:[-dp*o*s*u*86400/Me,dp*o*s*d*86400/Me,0]}}function Ir(n,t,e){let i=Zl(t,e);return Fp(i,n)}function mp(n,t,e){let i=Zl(t,e);return nh(i,n)}function Zl(n,t){let e=$i(n),i=e.mobl*ct,s=e.tobl*ct,r=e.dpsi*vr,a=Math.cos(i),c=Math.sin(i),o=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r),d=h,p=-u*a,m=-u*c,y=u*o,f=h*a*o+c*l,g=h*c*o-a*l,M=u*l,T=h*a*l-c*o,w=h*c*l+a*o;if(t===we.From2000)return new Ne([[d,y,M],[p,f,T],[m,g,w]]);if(t===we.Into2000)return new Ne([[d,p,m],[y,f,g],[M,T,w]]);throw"Invalid precess direction"}function Ql(n,t,e){return e===we.Into2000?Pr(Ir(n,t,e),t,e):Ir(Pr(n,t,e),t,e)}function Ty(n,t,e){return e===we.Into2000?pp(mp(n,t,e),t,e):mp(pp(n,t,e),t,e)}function Bp(n,t){let e=Ei(n),i=T0(t,e).pos;return Ql(i,n,we.Into2000)}function Ey(n){if(!(n instanceof Array)||n.length!==3)return!1;for(let t=0;t<3;++t){if(!(n[t]instanceof Array)||n[t].length!==3)return!1;for(let e=0;e<3;++e)if(!Number.isFinite(n[t][e]))return!1}return!0}function Ry(n){if(!Ey(n))throw"Argument must be a [3][3] array of numbers";return new Ne(n)}function E0(n,t){return new fe(n[0],n[1],n[2],t)}function gp(n,t){let e=E0(n,t),i=e.x*e.x+e.y*e.y,s=Math.sqrt(i+e.z*e.z);if(i===0){if(e.z===0)throw"Indeterminate sky coordinates";return new Dr(0,e.z<0?-90:90,s,e)}let r=A0*Math.atan2(e.y,e.x);r<0&&(r+=24);let a=Ce*Math.atan2(n[2],Math.sqrt(i));return new Dr(r,a,s,e)}function br(n,t){let e=n*ct,i=Math.cos(e),s=Math.sin(e);return[i*t[0]+s*t[1],i*t[1]-s*t[0],t[2]]}function jl(n,t,e,i,s){let r=Ot(n);Fr(t),ue(e),ue(i);let a=Math.sin(t.latitude*ct),c=Math.cos(t.latitude*ct),o=Math.sin(t.longitude*ct),l=Math.cos(t.longitude*ct),h=Math.sin(i*ct),u=Math.cos(i*ct),d=Math.sin(e*r0),p=Math.cos(e*r0),m=[c*l,c*o,a],y=[-a*l,-a*o,c],f=[o,-l,0],g=-15*Ei(r),M=br(g,m),T=br(g,y),w=br(g,f),E=[u*p,u*d,h],A=E[0]*M[0]+E[1]*M[1]+E[2]*M[2],_=E[0]*T[0]+E[1]*T[1]+E[2]*T[2],b=E[0]*w[0]+E[1]*w[1]+E[2]*w[2],D=Math.hypot(_,b),R;D>0?(R=-Ce*Math.atan2(b,_),R<0&&(R+=360)):R=0;let N=Ce*Math.atan2(D,A),k=e,L=i;if(s){let B=N,W=Va(s,90-N);if(N-=W,W>0&&N>3e-4){let Z=Math.sin(N*ct),z=Math.cos(N*ct),tt=Math.sin(B*ct),q=Math.cos(B*ct),$=[];for(let ht=0;ht<3;++ht)$.push((E[ht]-q*M[ht])/tt*Z+M[ht]*z);D=Math.hypot($[0],$[1]),D>0?(k=A0*Math.atan2($[1],$[0]),k<0&&(k+=24)):k=0,L=Ce*Math.atan2($[2],D)}}return new bl(R,90-N,k,L)}function Fr(n){if(!(n instanceof Es))throw`Not an instance of the Observer class: ${n}`;if(ue(n.latitude),ue(n.longitude),ue(n.height),n.latitude<-90||n.latitude>90)throw`Latitude ${n.latitude} is out of range. Must be -90..+90.`;return n}function th(n){let t=Ot(n).AddDays(-1/ql),e=wr(an.Earth,t),i=[-e.x,-e.y,-e.z],[s,r,a]=Ql(i,t,we.From2000),c=ct*$i(t).tobl,o=Math.cos(c),l=Math.sin(c),h=new fe(s,r,a,t);return R0(h,o,l)}function Wa(n,t,e,i,s){Fr(e),Sl(i),Sl(s);let r=Ot(t),a=Bp(r,e),c=xn(n,r,s),o=[c.x-a[0],c.y-a[1],c.z-a[2]];if(!i)return gp(o,r);let l=Ql(o,r,we.From2000);return gp(l,r)}function Cy(n,t,e){let i=Ot(n),s=Ei(i),r=T0(t,s).pos;return e||(r=Ql(r,i,we.Into2000)),E0(r,i)}function Py(n,t,e){let i=Ot(n),s=Ei(i),r=T0(t,s),a=new Ie(r.pos[0],r.pos[1],r.pos[2],r.vel[0],r.vel[1],r.vel[2],i);return e?a:Ty(a,i,we.Into2000)}function Iy(n,t){let e=Ei(n.t),i=[n.x,n.y,n.z];return t||(i=Pr(i,n.t,we.From2000),i=Ir(i,n.t,we.From2000)),wy(i,e)}function Dy(n,t){let e=Math.sin(n*ct),i=e*e;return 9.7803253359*(1+.00193185265241*i)/Math.sqrt(1-.00669437999013*i)*(1-(315704e-12-210269e-14*i)*t+737452e-19*t*t)}function R0(n,t,e){let i=n.x,s=n.y*t+n.z*e,r=-n.y*e+n.z*t,a=Math.hypot(i,s),c=0;a>0&&(c=Ce*Math.atan2(s,i),c<0&&(c+=360));let o=Ce*Math.atan2(r,a),l=new fe(i,s,r,n.t);return new wl(l,o,c)}function Oa(n){let t=$i(n.t),e=[n.x,n.y,n.z],i=Pr(e,n.t,we.From2000),[s,r,a]=Ir(i,n.t,we.From2000),c=new fe(s,r,a,n.t),o=t.tobl*ct;return R0(c,Math.cos(o),Math.sin(o))}function hn(n){let t=Ot(n),e=Wi(t),i=e.distance_au*Math.cos(e.geo_eclip_lat),s=[i*Math.cos(e.geo_eclip_lon),i*Math.sin(e.geo_eclip_lon),e.distance_au*Math.sin(e.geo_eclip_lat)],r=Sy(t,s),a=Pr(r,t,we.Into2000);return new fe(a[0],a[1],a[2],t)}function As(n){let t=Ot(n),e=Wi(t),i=e.distance_au*Math.cos(e.geo_eclip_lat),s=[i*Math.cos(e.geo_eclip_lon),i*Math.sin(e.geo_eclip_lon),e.distance_au*Math.sin(e.geo_eclip_lat)],r=$i(t),a=Np(r.mobl,s),c=Ir(a,t,we.From2000),o=E0(c,t),l=r.tobl*ct,h=Math.cos(l),u=Math.sin(l),d=R0(o,h,u);return new Xi(d.elat,d.elon,e.distance_au)}function Xa(n){let t=Ot(n),e=1e-5,i=t.AddDays(-e),s=t.AddDays(+e),r=hn(i),a=hn(s);return new Ie((r.x+a.x)/2,(r.y+a.y)/2,(r.z+a.z)/2,(a.x-r.x)/(2*e),(a.y-r.y)/(2*e),(a.z-r.z)/(2*e),t)}function C0(n){let t=Ot(n),e=Xa(t),i=1+b0;return new Ie(e.x/i,e.y/i,e.z/i,e.vx/i,e.vy/i,e.vz/i,t)}function bs(n,t,e){let i=1,s=0;for(let r of n){let a=0;for(let[o,l,h]of r)a+=o*Math.cos(l+t*h);let c=i*a;e&&(c%=Vn),s+=c,i*=t}return s}function n0(n,t){let e=1,i=0,s=0,r=0;for(let a of n){let c=0,o=0;for(let[l,h,u]of a){let d=h+t*u;c+=l*u*Math.sin(d),r>0&&(o+=l*Math.cos(d))}s+=r*i*o-e*c,i=e,e*=t,++r}return s}function d0(n){return new He(n[0]+44036e-11*n[1]-190919e-12*n[2],-479966e-12*n[0]+.917482137087*n[1]-.397776982902*n[2],.397776982902*n[1]+.917482137087*n[2])}function zp(n,t,e){let i=e*Math.cos(t),s=Math.cos(n),r=Math.sin(n);return[i*s,i*r,e*Math.sin(t)]}function wr(n,t){let e=t.tt/Sr,i=bs(n[h0],e,!0),s=bs(n[u0],e,!1),r=bs(n[Tl],e,!1),a=zp(i,s,r);return d0(a).ToAstroVector(t)}function Ba(n,t){let e=t/Sr,i=bs(n[h0],e,!0),s=bs(n[u0],e,!1),r=bs(n[Tl],e,!1),a=n0(n[h0],e),c=n0(n[u0],e),o=n0(n[Tl],e),l=Math.cos(i),h=Math.sin(i),u=Math.cos(s),d=Math.sin(s),p=+(o*u*l)-r*d*l*c-r*u*h*a,m=+(o*u*h)-r*d*h*c+r*u*l*a,y=+(o*d)+r*u*c,f=zp(i,s,r),g=[p/Sr,m/Sr,y/Sr],M=d0(f),T=d0(g);return new wi(t,M,T)}function ml(n,t,e,i){let s=i/(i+Ha),r=wr(an[e],t);n.x+=s*r.x,n.y+=s*r.y,n.z+=s*r.z}function Ly(n){let t=new fe(0,0,0,n);return ml(t,n,F.Jupiter,Tr),ml(t,n,F.Saturn,Er),ml(t,n,F.Uranus,Rr),ml(t,n,F.Neptune,Cr),t}function Uy(n){let[t,[e,i,s],[r,a,c]]=n;return new wi(t,new He(e,i,s),new He(r,a,c))}function Rn(n,t,e,i){let s=i/(i+Ha),r=Ba(an[e],t);return n.r.incr(r.r.mul(s)),n.v.incr(r.v.mul(s)),r}function Na(n,t,e){let i=e.sub(n),s=i.quadrature();return i.mul(t/(s*Math.sqrt(s)))}function Lr(n,t,e,i){return new He(t.x+n*(e.x+n*i.x/2),t.y+n*(e.y+n*i.y/2),t.z+n*(e.z+n*i.z/2))}function p0(n,t,e){return new He(t.x+n*e.x,t.y+n*e.y,t.z+n*e.z)}function m0(n,t){let e=n-t.tt,i=new Rs(n),s=Lr(e,t.r,t.v,t.a),r=i.Acceleration(s).mean(t.a),a=Lr(e,t.r,t.v,r),c=t.v.add(r.mul(e)),o=i.Acceleration(a),l=new za(n,a,c,o);return new El(i,l)}function kp(n,t){let e=Math.floor(n);return e<0?0:e>=t?t-1:e}function g0(n){let t=Uy(n),e=new Rs(t.tt),i=t.r.add(e.Sun.r),s=t.v.add(e.Sun.v),r=e.Acceleration(i),a=new za(t.tt,i,s,r);return new El(e,a)}function Oy(n,t){let e=Ss[0][0];if(t<e||t>Ss[f0-1][0])return null;let i=kp((t-e)/Ny,f0-1);if(!n[i]){let r=n[i]=[];r[0]=g0(Ss[i]).grav,r[Ai-1]=g0(Ss[i+1]).grav;let a,c=r[0].tt;for(a=1;a<Ai-1;++a)r[a]=m0(c+=Ar,r[a-1]).grav;c=r[Ai-1].tt;var s=[];for(s[Ai-1]=r[Ai-1],a=Ai-2;a>0;--a)s[a]=m0(c-=Ar,s[a+1]).grav;for(a=Ai-2;a>0;--a){let o=a/(Ai-1);r[a].r=r[a].r.mul(1-o).add(s[a].r.mul(o)),r[a].v=r[a].v.mul(1-o).add(s[a].v.mul(o)),r[a].a=r[a].a.mul(1-o).add(s[a].a.mul(o))}}return n[i]}function _p(n,t,e){let i=g0(n),s=Math.ceil((t-i.grav.tt)/e);for(let r=0;r<s;++r)i=m0(r+1===s?t:i.grav.tt+e,i.grav);return i}function P0(n,t){let e,i,s,r=Oy(Fy,n.tt);if(r){let a=kp((n.tt-r[0].tt)/Ar,Ai-1),c=r[a],o=r[a+1],l=c.a.mean(o.a),h=Lr(n.tt-c.tt,c.r,c.v,l),u=p0(n.tt-c.tt,c.v,l),d=Lr(n.tt-o.tt,o.r,o.v,l),p=p0(n.tt-o.tt,o.v,l),m=(n.tt-c.tt)/Ar;e=h.mul(1-m).add(d.mul(m)),i=u.mul(1-m).add(p.mul(m))}else{let a;n.tt<Ss[0][0]?a=_p(Ss[0],n.tt,-Ar):a=_p(Ss[f0-1],n.tt,+Ar),e=a.grav.r,i=a.grav.v,s=a.bary}return t&&(s||(s=new Rs(n.tt)),e=e.sub(s.Sun.r),i=i.sub(s.Sun.v)),new Ie(e.x,e.y,e.z,i.x,i.y,i.z,n)}function zy(n,t,e){let i=e[0],s=e[1],r=e[2],a=e[3],c=e[4],o=e[5],l=Math.sqrt(t/(i*i*i)),h,u,d,p=s+r*Math.sin(s)-a*Math.cos(s);do h=Math.cos(p),u=Math.sin(p),d=(s-p+r*u-a*h)/(1-r*h-a*u),p+=d;while(Math.abs(d)>=1e-12);h=Math.cos(p),u=Math.sin(p);let m=a*h-r*u,y=-r*h-a*u,f=1/(1+y),M=1/(1+Math.sqrt(1-r*r-a*a)),T=i*(h-r-M*a*m),w=i*(u-a+M*r*m),E=l*f*i*(-u-M*a*y),A=l*f*i*(+h+M*r*y),_=2*Math.sqrt(1-c*c-o*o),b=1-2*o*o,D=1-2*c*c,R=2*o*c;return new Ie(T*b+w*R,T*R+w*D,(c*w-T*o)*_,E*b+A*R,E*R+A*D,(c*A-E*o)*_,n)}function _l(n,t){let e=n.tt+18262.5,i=[0,t.al[0]+e*t.al[1],0,0,0,0];for(let[r,a,c]of t.a)i[0]+=r*Math.cos(a+e*c);for(let[r,a,c]of t.l)i[1]+=r*Math.sin(a+e*c);i[1]%=Vn,i[1]<0&&(i[1]+=Vn);for(let[r,a,c]of t.z){let o=a+e*c;i[2]+=r*Math.cos(o),i[3]+=r*Math.sin(o)}for(let[r,a,c]of t.zeta){let o=a+e*c;i[4]+=r*Math.cos(o),i[5]+=r*Math.sin(o)}let s=zy(n,t.mu,i);return nh(By,s)}function ky(n){let t=new ai(n);return new Rl(_l(t,gl[0]),_l(t,gl[1]),_l(t,gl[2]),_l(t,gl[3]))}function si(n,t){var e=Ot(t);if(n in an)return wr(an[n],e);if(n===F.Pluto){let a=P0(e,!0);return new fe(a.x,a.y,a.z,e)}if(n===F.Sun)return new fe(0,0,0,e);if(n===F.Moon){var i=wr(an.Earth,e),s=hn(e);return new fe(i.x+s.x,i.y+s.y,i.z+s.z,e)}if(n===F.EMB){let a=wr(an.Earth,e),c=hn(e),o=1+b0;return new fe(a.x+c.x/o,a.y+c.y/o,a.z+c.z/o,e)}if(n===F.SSB)return Ly(e);let r=Jl(n);if(r){let a=new Xi(r.dec,15*r.ra,r.dist);return eh(a,e)}throw`HelioVector: Unknown body "${n}"`}function ws(n,t){let e=Jl(n);if(e)return e.dist;let i=Ot(t);return n in an?bs(an[n][Tl],i.tt/Sr,!1):si(n,i).Length()}function Vp(n,t){let e=t,i=0;for(let s=0;s<10;++s){let r=n(e),a=r.Length()/ql;if(a>1)throw"Object is too distant for light-travel solver.";let c=t.AddDays(-a);if(i=Math.abs(c.tt-e.tt),i<1e-9)return r;e=c}throw`Light-travel time solver did not converge: dt = ${i}`}function Gp(n,t,e,i){Sl(i);let s=Ot(n);if(Jl(e)){let c=si(e,s);if(i){let l=Cl(t,s),h=new fe(c.x-l.x,c.y-l.y,c.z-l.z,s),u=ql/h.Length();return new fe(h.x+l.vx/u,h.y+l.vy/u,h.z+l.vz/u,s)}let o=si(t,s);return new fe(c.x-o.x,c.y-o.y,c.z-o.z,s)}let r;i?r=new fe(0,0,0,s):r=si(t,s);let a=new _0(t,e,i,r);return Vp(c=>a.Position(c),s)}function xn(n,t,e){Sl(e);let i=Ot(t);switch(n){case F.Earth:return new fe(0,0,0,i);case F.Moon:return hn(i);default:let s=Gp(i,F.Earth,n,e);return s.t=i,s}}function Ms(n,t){return new Ie(n.r.x,n.r.y,n.r.z,n.v.x,n.v.y,n.v.z,t)}function Vy(n,t){let e=Ot(t);if(n===F.SSB)return new Ie(0,0,0,0,0,0,e);if(n===F.Pluto)return P0(e,!1);let i=new Rs(e.tt);switch(n){case F.Sun:return Ms(i.Sun,e);case F.Jupiter:return Ms(i.Jupiter,e);case F.Saturn:return Ms(i.Saturn,e);case F.Uranus:return Ms(i.Uranus,e);case F.Neptune:return Ms(i.Neptune,e);case F.Moon:case F.EMB:let s=Ba(an[F.Earth],e.tt),r=n===F.Moon?Xa(e):C0(e);return new Ie(r.x+i.Sun.r.x+s.r.x,r.y+i.Sun.r.y+s.r.y,r.z+i.Sun.r.z+s.r.z,r.vx+i.Sun.v.x+s.v.x,r.vy+i.Sun.v.y+s.v.y,r.vz+i.Sun.v.z+s.v.z,e)}if(n in an){let s=Ba(an[n],e.tt);return new Ie(i.Sun.r.x+s.r.x,i.Sun.r.y+s.r.y,i.Sun.r.z+s.r.z,i.Sun.v.x+s.v.x,i.Sun.v.y+s.v.y,i.Sun.v.z+s.v.z,e)}throw`BaryState: Unsupported body "${n}"`}function Cl(n,t){let e=Ot(t);switch(n){case F.Sun:return new Ie(0,0,0,0,0,0,e);case F.SSB:let i=new Rs(e.tt);return new Ie(-i.Sun.r.x,-i.Sun.r.y,-i.Sun.r.z,-i.Sun.v.x,-i.Sun.v.y,-i.Sun.v.z,e);case F.Mercury:case F.Venus:case F.Earth:case F.Mars:case F.Jupiter:case F.Saturn:case F.Uranus:case F.Neptune:let s=Ba(an[n],e.tt);return Ms(s,e);case F.Pluto:return P0(e,!0);case F.Moon:case F.EMB:let r=Ba(an.Earth,e.tt),a=n==F.Moon?Xa(e):C0(e);return new Ie(a.x+r.r.x,a.y+r.r.y,a.z+r.r.z,a.vx+r.v.x,a.vy+r.v.y,a.vz+r.v.z,e);default:if(Jl(n)){let c=si(n,e);return new Ie(c.x,c.y,c.z,0,0,0,e)}throw`HelioState: Unsupported body "${n}"`}}function Gy(n,t,e,i,s){let r=(s+e)/2-i,a=(s-e)/2,c=i,o;if(r==0){if(a==0||(o=-c/a,o<-1||o>1))return null}else{let u=a*a-4*r*c;if(u<=0)return null;let d=Math.sqrt(u),p=(-a+d)/(2*r),m=(-a-d)/(2*r);if(-1<=p&&p<=1){if(-1<=m&&m<=1)return null;o=p}else if(-1<=m&&m<=1)o=m;else return null}let l=n+o*t,h=(2*r*o+a)/t;return{t:l,df_dt:h}}function Ve(n,t,e,i){let s=ue(i&&i.dt_tolerance_seconds||1),r=Math.abs(s/$l),a=i&&i.init_f1||n(t),c=i&&i.init_f2||n(e),o=NaN,l=0,h=i&&i.iter_limit||20,u=!0;for(;;){if(++l>h)throw"Excessive iteration in Search()";let d=vy(t,e,.5),p=d.ut-t.ut;if(Math.abs(p)<r)return d;u?o=n(d):u=!0;let m=Gy(d.ut,e.ut-d.ut,a,o,c);if(m){let y=Ot(m.t),f=n(y);if(m.df_dt!==0){if(Math.abs(f/m.df_dt)<r)return y;let g=1.2*Math.abs(f/m.df_dt);if(g<p/10){let M=y.AddDays(-g),T=y.AddDays(+g);if((M.ut-t.ut)*(M.ut-e.ut)<0&&(T.ut-t.ut)*(T.ut-e.ut)<0){let w=n(M),E=n(T);if(w<0&&E>=0){a=w,c=E,t=M,e=T,o=f,u=!1;continue}}}}}if(a<0&&o>=0){e=d,c=o;continue}if(o<0&&c>=0){t=d,a=o;continue}return null}}function Or(n){let t=n;for(;t<=-180;)t+=360;for(;t>180;)t-=360;return t}function yr(n){for(;n<0;)n+=360;for(;n>=360;)n-=360;return n}function Hp(n,t,e){function i(a){let c=th(a);return Or(c.elon-n)}ue(n),ue(e);let s=Ot(t),r=s.AddDays(e);return Ve(i,s,r,{dt_tolerance_seconds:.01})}function I0(n,t,e){if(n===F.Earth||t===F.Earth)throw"The Earth does not have a longitude as seen from itself.";let i=Ot(e),s=xn(n,i,!1),r=Oa(s),a=xn(t,i,!1),c=Oa(a);return yr(r.elon-c.elon)}function Nr(n,t){if(n==F.Earth)throw"The Earth does not have an angle as seen from itself.";let e=Ot(t),i=xn(F.Sun,e,!0),s=xn(n,e,!0);return Yl(i,s)}function Cs(n,t){if(n===F.Sun)throw"Cannot calculate heliocentric longitude of the Sun.";let e=si(n,t);return Oa(e).elon}function Hy(n,t,e,i){let s,r=0,a=0,c=0;switch(n){case F.Mercury:s=-.6,r=4.98,a=-4.88,c=3.02;break;case F.Venus:t<163.6?(s=-4.47,r=1.03,a=.57,c=.13):(s=.98,r=-1.02);break;case F.Mars:s=-1.52,r=1.6;break;case F.Jupiter:s=-9.4,r=.5;break;case F.Uranus:s=-7.19,r=.25;break;case F.Neptune:s=-6.87;break;case F.Pluto:s=-1,r=4;break;default:throw`VisualMagnitude: unsupported body ${n}`}let o=t/100,l=s+o*(r+o*(a+o*c));return l+=5*Math.log10(e*i),l}function Wy(n,t,e,i,s){let r=Oa(i),a=ct*28.06,c=ct*(169.51+382e-7*s.tt),o=ct*r.elat,l=ct*r.elon,h=Math.asin(Math.sin(o)*Math.cos(a)-Math.cos(o)*Math.sin(a)*Math.sin(l-c)),u=Math.sin(Math.abs(h)),d=-9+.044*n;return d+=u*(-2.6+1.2*u),d+=5*Math.log10(t*e),{mag:d,ring_tilt:Ce*h}}function Xy(n,t,e){let i=n*ct,s=i*i,r=s*s,a=-12.717+1.49*Math.abs(i)+.0431*r,c=385000.6/Me,o=e/c;return a+=5*Math.log10(t*o),a}function yl(n,t){if(n===F.Earth)throw"The illumination of the Earth is not defined.";let e=Ot(t),i=wr(an.Earth,e),s,r,a,c;n===F.Sun?(a=new fe(-i.x,-i.y,-i.z,e),r=new fe(0,0,0,e),s=0):(n===F.Moon?(a=hn(e),r=new fe(i.x+a.x,i.y+a.y,i.z+a.z,e)):(r=si(n,t),a=new fe(r.x-i.x,r.y-i.y,r.z-i.z,e)),s=Yl(a,r));let o=a.Length(),l=r.Length(),h;if(n===F.Sun)c=iy+5*Math.log10(o);else if(n===F.Moon)c=Xy(s,l,o);else if(n===F.Saturn){let u=Wy(s,l,o,a,e);c=u.mag,h=u.ring_tilt}else c=Hy(n,s,l,o);return new Pl(e,c,s,l,o,a,r,h)}function ka(n){if(n===F.Earth)throw"The Earth does not have a synodic period as seen from itself.";if(n===F.Moon)return vl;let t=ri[n];if(!t)throw`Not a valid planet name: ${n}`;let e=ri.Earth.OrbitalPeriod,i=t.OrbitalPeriod;return Math.abs(e/(e/i-1))}function Ur(n,t,e){ue(t);let i=ri[n];if(!i)throw`Cannot search relative longitude because body is not a planet: ${n}`;if(n===F.Earth)throw"Cannot search relative longitude for the Earth (it is always 0)";let s=i.OrbitalPeriod>ri.Earth.OrbitalPeriod?1:-1;function r(l){let h=Cs(n,l),u=Cs(F.Earth,l),d=s*(u-h);return Or(d-t)}let a=ka(n),c=Ot(e),o=r(c);o>0&&(o-=360);for(let l=0;l<100;++l){let h=-o/360*a;if(c=c.AddDays(h),Math.abs(h)*$l<1)return c;let u=o;if(o=r(c),Math.abs(u)<30&&u!==o){let d=u/(u-o);d>.5&&d<2&&(a*=d)}}throw`Relative longitude search failed to converge for ${n} near ${c.toString()} (error_angle = ${o}).`}function D0(n){return I0(F.Moon,F.Sun,n)}function Yi(n,t,e){function i(d){let p=D0(d);return Or(p-n)}ue(n),ue(e);let s=1.5,r=Ot(t),a=i(r),c,o,l;if(e<0){if(a<0&&(a+=360),c=-(vl*a)/360,l=c+s,l<e)return null;o=Math.max(e,c-s)}else{if(a>0&&(a-=360),c=-(vl*a)/360,o=c-s,o>e)return null;l=Math.min(e,c+s)}let h=r.AddDays(o),u=r.AddDays(l);return Ve(i,h,u,{dt_tolerance_seconds:.1})}function Wp(n){let t=D0(n),i=(Math.floor(t/90)+1)%4,s=Yi(90*i,n,10);if(!s)throw"Cannot find moon quarter";return new Il(i,s)}function qy(n){let t=new Date(n.time.date.getTime()+6*sy);return Wp(t)}function Xp(n){if(!Number.isFinite(n)||n<-500||n>1e5)throw`Invalid elevation: ${n}`;let s,r;n<=11e3?(s=288.15-.0065*n,r=101325*Math.pow(288.15/s,-5.25577)):n<=2e4?(s=216.65,r=22632*Math.exp(-.00015768832*(n-11e3))):(s=216.65+.001*(n-2e4),r=5474.87*Math.pow(216.65/s,34.16319));let a=r/s/(101325/288.15);return new Dl(r,s,a)}function $y(n,t){let e=n.latitude*ct,i=Math.sin(e),s=Math.cos(e),r=1/Math.hypot(s,i*ii),a=r*(ii*ii),c=(n.height-t)/1e3,o=Ti*r+c,l=Ti*a+c,h=1e3*Math.hypot(o*s,l*i),u=.175*Math.pow(1-.0065/283.15*(n.height-2/3*t),3.256);return Ce*-(Math.sqrt(2*(1-u)*t/h)/(1-u))}function Yy(n){switch(n){case F.Sun:return Rp;case F.Moon:return hy;default:return 0}}function L0(n,t,e,i,s,r=0){if(!Number.isFinite(r)||r<0)throw`Invalid value for metersAboveGround: ${r}`;let a=Yy(n),c=Xp(t.height-r),l=$y(t,r)-dy*c.density;return qp(n,t,e,i,s,a,l)}function Jy(n,t,e,i,s,r){if(!Number.isFinite(r)||r<-90||r>90)throw`Invalid altitude angle: ${r}`;return qp(n,t,e,i,s,0,r)}function y0(n,t,e,i,s,r,a){if(r<0&&a>=0)return new x0(i,s,r,a);if(r>=0&&a<0)return null;if(n>17)throw"Excessive recursion in rise/set ascent search.";let c=s.ut-i.ut;if(c*$l<1||Math.min(Math.abs(r),Math.abs(a))>e*(c/2))return null;let l=new ai((i.ut+s.ut)/2),h=t(l);return y0(1+n,t,e,i,l,r,h)||y0(1+n,t,e,l,s,h,a)}function Ky(n,t){if(t<-90||t>90)throw`Invalid geographic latitude: ${t}`;let e,i;switch(n){case F.Moon:e=4.5,i=8.2;break;case F.Sun:e=.8,i=.5;break;case F.Mercury:e=-1.6,i=1;break;case F.Venus:e=-.8,i=.6;break;case F.Mars:e=-.5,i=.4;break;case F.Jupiter:case F.Saturn:case F.Uranus:case F.Neptune:case F.Pluto:e=-.2,i=.2;break;case F.Star1:case F.Star2:case F.Star3:case F.Star4:case F.Star5:case F.Star6:case F.Star7:case F.Star8:e=-.008,i=.008;break;default:throw`Body not allowed for altitude search: ${n}`}let s=ct*t;return Math.abs((360/Ep-e)*Math.cos(s))+Math.abs(i*Math.sin(s))}function qp(n,t,e,i,s,r,a){if(Fr(t),ue(s),ue(r),ue(a),a<-90||a>90)throw`Invalid target altitude angle: ${a}`;let c=.42,o=Ky(n,t.latitude);function l(y){let f=Wa(n,y,t,!0,!0),M=jl(y,t,f.ra,f.dec).altitude+Ce*Math.asin(r/f.dist);return e*(M-a)}let h=Ot(i),u=h,d=h,p=l(u),m=p;for(;;){s<0?(u=d.AddDays(-c),p=l(u)):(d=u.AddDays(+c),m=l(d));let y=y0(0,l,o,u,d,p,m);if(y){let f=Ve(l,y.tx,y.ty,{dt_tolerance_seconds:.1,init_f1:y.ax,init_f2:y.ay});if(f){if(s<0){if(f.ut<h.ut+s)return null}else if(f.ut>h.ut+s)return null;return f}throw`Rise/set search failed after finding ascent: t1=${u}, t2=${d}, a1=${p}, a2=${m}`}if(s<0){if(u.ut<h.ut+s)return null;d=u,m=p}else{if(d.ut>h.ut+s)return null;u=d,p=m}}}function Zy(n,t,e,i,s=1){Fr(t);let r=Ot(i),a=0;if(n===F.Earth)throw"Cannot search for hour angle of the Earth.";if(ue(e),e<0||e>=24)throw`Invalid hour angle ${e}`;if(ue(s),s===0)throw"Direction must be positive or negative.";for(;;){++a;let c=Ei(r),o=Wa(n,r,t,!0,!0),l=(e+o.ra-t.longitude/15-c)%24;if(a===1?s>0?l<0&&(l+=24):l>0&&(l-=24):l<-12?l+=24:l>12&&(l-=24),Math.abs(l)*3600<.1){let u=jl(r,t,o.ra,o.dec,"normal");return new Ll(r,u)}let h=l/24*Ep;r=r.AddDays(h)}}function Qy(n,t,e){let i=Ot(t),s=Op(i),r=Wa(n,i,e,!0,!0),a=(e.longitude/15+s-r.ra)%24;return a<0&&(a+=24),a}function jy(n){function t(a,c,o){let l=new Date(Date.UTC(n,c-1,o)),h=Hp(a,l,20);if(!h)throw`Cannot find season change near ${l.toISOString()}`;return h}if(n instanceof Date&&Number.isFinite(n.getTime())&&(n=n.getUTCFullYear()),!Number.isSafeInteger(n))throw`Cannot calculate seasons because year argument ${n} is neither a Date nor a safe integer.`;let e=t(0,3,10),i=t(90,6,10),s=t(180,9,10),r=t(270,12,10);return new Nl(e,i,s,r)}function $p(n,t){let e=Ot(t),i=I0(n,F.Sun,e),s;i>180?(s="morning",i=360-i):s="evening";let r=Nr(n,e);return new Ul(e,s,r,i)}function tv(n,t){function i(o){let l=o.AddDays(-.005),h=o.AddDays(.01/2),u=Nr(n,l),d=Nr(n,h);return(u-d)/.01}let s=Ot(t),a={Mercury:{s1:50,s2:85},Venus:{s1:40,s2:50}}[n];if(!a)throw"SearchMaxElongation works for Mercury and Venus only.";let c=0;for(;++c<=2;){let o=Cs(n,s),l=Cs(F.Earth,s),h=Or(o-l),u,d,p;h>=-a.s1&&h<+a.s1?(p=0,u=+a.s1,d=+a.s2):h>=+a.s2||h<-a.s2?(p=0,u=-a.s2,d=-a.s1):h>=0?(p=-ka(n)/4,u=+a.s1,d=+a.s2):(p=-ka(n)/4,u=-a.s2,d=-a.s1);let m=s.AddDays(p),y=Ur(n,u,m),f=Ur(n,d,y),g=i(y);if(g>=0)throw`SearchMaxElongation: internal error: m1 = ${g}`;let M=i(f);if(M<=0)throw`SearchMaxElongation: internal error: m2 = ${M}`;let T=Ve(i,y,f,{init_f1:g,init_f2:M,dt_tolerance_seconds:10});if(!T)throw`SearchMaxElongation: failed search iter ${c} (t1=${y.toString()}, t2=${f.toString()})`;if(T.tt>=s.tt)return $p(n,T);s=f.AddDays(1)}throw"SearchMaxElongation: failed to find event after 2 tries."}function ev(n,t){if(n!==F.Venus)throw"SearchPeakMagnitude currently works for Venus only.";let e=.01;function i(o){let l=o.AddDays(-e/2),h=o.AddDays(+e/2),u=yl(n,l).mag;return(yl(n,h).mag-u)/e}let s=Ot(t),r=10,a=30,c=0;for(;++c<=2;){let o=Cs(n,s),l=Cs(F.Earth,s),h=Or(o-l),u,d,p;h>=-r&&h<+r?(p=0,u=+r,d=+a):h>=+a||h<-a?(p=0,u=-a,d=-r):h>=0?(p=-ka(n)/4,u=+r,d=+a):(p=-ka(n)/4,u=-a,d=-r);let m=s.AddDays(p),y=Ur(n,u,m),f=Ur(n,d,y),g=i(y);if(g>=0)throw`SearchPeakMagnitude: internal error: m1 = ${g}`;let M=i(f);if(M<=0)throw`SearchPeakMagnitude: internal error: m2 = ${M}`;let T=Ve(i,y,f,{init_f1:g,init_f2:M,dt_tolerance_seconds:10});if(!T)throw`SearchPeakMagnitude: failed search iter ${c} (t1=${y.toString()}, t2=${f.toString()})`;if(T.tt>=s.tt)return yl(n,T);s=f.AddDays(1)}throw"SearchPeakMagnitude: failed to find event after 2 tries."}function Yp(n){function e(o){let l=o.AddDays(-5e-4),h=o.AddDays(.001/2),u=Wi(l).distance_au;return(Wi(h).distance_au-u)/.001}function i(o){return-e(o)}let s=Ot(n),r=e(s),a=5;for(var c=0;c*a<2*vl;++c){let o=s.AddDays(a),l=e(o);if(r*l<=0){if(r<0||l>0){let h=Ve(e,s,o,{init_f1:r,init_f2:l});if(!h)throw"SearchLunarApsis INTERNAL ERROR: perigee search failed!";let u=Wi(h).distance_au;return new Ps(h,0,u)}if(r>0||l<0){let h=Ve(i,s,o,{init_f1:-r,init_f2:-l});if(!h)throw"SearchLunarApsis INTERNAL ERROR: apogee search failed!";let u=Wi(h).distance_au;return new Ps(h,1,u)}throw"SearchLunarApsis INTERNAL ERROR: cannot classify apsis event!"}s=o,r=l}throw"SearchLunarApsis INTERNAL ERROR: could not find apsis within 2 synodic months of start date."}function nv(n){let e=Yp(n.time.AddDays(11));if(e.kind+n.kind!==1)throw`NextLunarApsis INTERNAL ERROR: did not find alternating apogee/perigee: prev=${n.kind} @ ${n.time.toString()}, next=${e.kind} @ ${e.time.toString()}`;return e}function xp(n,t,e,i){let s=t===qi.Apocenter?1:-1,r=10;for(;;){let a=i/(r-1);if(a<1/1440){let l=e.AddDays(a/2),h=ws(n,l);return new Ps(l,t,h)}let c=-1,o=0;for(let l=0;l<r;++l){let h=e.AddDays(l*a),u=s*ws(n,h);(l==0||u>o)&&(c=l,o=u)}e=e.AddDays((c-1)*a),i=2*a}}function iv(n,t){let i=t.AddDays(ri[n].OrbitalPeriod*-.08333333333333333),s=t.AddDays(ri[n].OrbitalPeriod*(270/360)),r=i,a=i,c=-1,o=-1,l=(s.ut-i.ut)/99;for(let d=0;d<100;++d){let p=i.AddDays(d*l),m=ws(n,p);d===0?o=c=m:(m>o&&(o=m,a=p),m<c&&(c=m,r=p))}let h=xp(n,0,r.AddDays(-2*l),4*l),u=xp(n,1,a.AddDays(-2*l),4*l);if(h.time.tt>=t.tt)return u.time.tt>=t.tt&&u.time.tt<h.time.tt?u:h;if(u.time.tt>=t.tt)return u;throw"Internal error: failed to find Neptune apsis."}function Jp(n,t){if(t=Ot(t),n===F.Neptune||n===F.Pluto)return iv(n,t);function e(o){let h=o.AddDays(-5e-4),u=o.AddDays(.001/2),d=ws(n,h);return(ws(n,u)-d)/.001}function i(o){return-e(o)}let s=ri[n].OrbitalPeriod,r=s/6,a=t,c=e(a);for(let o=0;o*r<2*s;++o){let l=a.AddDays(r),h=e(l);if(c*h<=0){let u,d;if(c<0||h>0)u=e,d=qi.Pericenter;else if(c>0||h<0)u=i,d=qi.Apocenter;else throw"Internal error with slopes in SearchPlanetApsis";let p=Ve(u,a,l);if(!p)throw"Failed to find slope transition in planetary apsis search.";let m=ws(n,p);return new Ps(p,d,m)}a=l,c=h}throw"Internal error: should have found planetary apsis within 2 orbital periods."}function sv(n,t){if(t.kind!==qi.Pericenter&&t.kind!==qi.Apocenter)throw`Invalid apsis kind: ${t.kind}`;let e=.25*ri[n].OrbitalPeriod,i=t.time.AddDays(e),s=Jp(n,i);if(s.kind+t.kind!==1)throw`Internal error: previous apsis was ${t.kind}, but found ${s.kind} for next apsis.`;return s}function Br(n){return new Ne([[n.rot[0][0],n.rot[1][0],n.rot[2][0]],[n.rot[0][1],n.rot[1][1],n.rot[2][1]],[n.rot[0][2],n.rot[1][2],n.rot[2][2]]])}function Ji(n,t){return new Ne([[t.rot[0][0]*n.rot[0][0]+t.rot[1][0]*n.rot[0][1]+t.rot[2][0]*n.rot[0][2],t.rot[0][1]*n.rot[0][0]+t.rot[1][1]*n.rot[0][1]+t.rot[2][1]*n.rot[0][2],t.rot[0][2]*n.rot[0][0]+t.rot[1][2]*n.rot[0][1]+t.rot[2][2]*n.rot[0][2]],[t.rot[0][0]*n.rot[1][0]+t.rot[1][0]*n.rot[1][1]+t.rot[2][0]*n.rot[1][2],t.rot[0][1]*n.rot[1][0]+t.rot[1][1]*n.rot[1][1]+t.rot[2][1]*n.rot[1][2],t.rot[0][2]*n.rot[1][0]+t.rot[1][2]*n.rot[1][1]+t.rot[2][2]*n.rot[1][2]],[t.rot[0][0]*n.rot[2][0]+t.rot[1][0]*n.rot[2][1]+t.rot[2][0]*n.rot[2][2],t.rot[0][1]*n.rot[2][0]+t.rot[1][1]*n.rot[2][1]+t.rot[2][1]*n.rot[2][2],t.rot[0][2]*n.rot[2][0]+t.rot[1][2]*n.rot[2][1]+t.rot[2][2]*n.rot[2][2]]])}function rv(){return new Ne([[1,0,0],[0,1,0],[0,0,1]])}function av(n,t,e){if(t!==0&&t!==1&&t!==2)throw`Invalid axis ${t}. Must be [0, 1, 2].`;let i=ue(e)*ct,s=Math.cos(i),r=Math.sin(i),a=(t+1)%3,c=(t+2)%3,o=t,l=[[0,0,0],[0,0,0],[0,0,0]];return l[a][a]=s*n.rot[a][a]-r*n.rot[a][c],l[a][c]=r*n.rot[a][a]+s*n.rot[a][c],l[a][o]=n.rot[a][o],l[c][a]=s*n.rot[c][a]-r*n.rot[c][c],l[c][c]=r*n.rot[c][a]+s*n.rot[c][c],l[c][o]=n.rot[c][o],l[o][a]=s*n.rot[o][a]-r*n.rot[o][c],l[o][c]=r*n.rot[o][a]+s*n.rot[o][c],l[o][o]=n.rot[o][o],new Ne(l)}function eh(n,t){t=Ot(t);let e=n.lat*ct,i=n.lon*ct,s=n.dist*Math.cos(e);return new fe(s*Math.cos(i),s*Math.sin(i),n.dist*Math.sin(e),t)}function N0(n){let t=U0(n);return new Dr(t.lon/15,t.lat,t.dist,n)}function U0(n){let t=n.x*n.x+n.y*n.y,e=Math.sqrt(t+n.z*n.z),i,s;if(t===0){if(n.z===0)throw"Zero-length vector not allowed.";s=0,i=n.z<0?-90:90}else s=Ce*Math.atan2(n.y,n.x),s<0&&(s+=360),i=Ce*Math.atan2(n.z,Math.sqrt(t));return new Xi(i,s,e)}function Kp(n){return n=360-n,n>=360?n-=360:n<0&&(n+=360),n}function ov(n,t){let e=U0(n);return e.lon=Kp(e.lon),e.lat+=Va(t,e.lat),e}function cv(n,t,e){t=Ot(t);let i=Kp(n.lon),s=n.lat+Zp(e,n.lat),r=new Xi(s,i,n.dist);return eh(r,t)}function Va(n,t){let e;if(ue(t),t<-90||t>90)return 0;if(n==="normal"||n==="jplhor"){let i=t;i<-1&&(i=-1),e=1.02/Math.tan((i+10.3/(i+5.11))*ct)/60,n==="normal"&&t<-1&&(e*=(t+90)/89)}else if(!n)e=0;else throw`Invalid refraction option: ${n}`;return e}function Zp(n,t){if(t<-90||t>90)return 0;let e=t-Va(n,t);for(;;){let i=e+Va(n,e)-t;if(Math.abs(i)<1e-14)return e-t;e-=i}}function Ts(n,t){return new fe(n.rot[0][0]*t.x+n.rot[1][0]*t.y+n.rot[2][0]*t.z,n.rot[0][1]*t.x+n.rot[1][1]*t.y+n.rot[2][1]*t.z,n.rot[0][2]*t.x+n.rot[1][2]*t.y+n.rot[2][2]*t.z,t.t)}function nh(n,t){return new Ie(n.rot[0][0]*t.x+n.rot[1][0]*t.y+n.rot[2][0]*t.z,n.rot[0][1]*t.x+n.rot[1][1]*t.y+n.rot[2][1]*t.z,n.rot[0][2]*t.x+n.rot[1][2]*t.y+n.rot[2][2]*t.z,n.rot[0][0]*t.vx+n.rot[1][0]*t.vy+n.rot[2][0]*t.vz,n.rot[0][1]*t.vx+n.rot[1][1]*t.vy+n.rot[2][1]*t.vz,n.rot[0][2]*t.vx+n.rot[1][2]*t.vy+n.rot[2][2]*t.vz,t.t)}function ih(){let n=.9174821430670688,t=.3977769691083922;return new Ne([[1,0,0],[0,+n,-t],[0,+t,+n]])}function lv(){let n=.9174821430670688,t=.3977769691083922;return new Ne([[1,0,0],[0,+n,+t],[0,-t,+n]])}function sh(n){n=Ot(n);let t=Kl(n,we.From2000),e=Zl(n,we.From2000);return Ji(t,e)}function hv(n){let t=Ot(n),e=sh(t),i=sm(t);return Ji(e,i)}function uv(n){let t=Ot(n),e=im(t),i=rh(t);return Ji(e,i)}function rh(n){n=Ot(n);let t=Zl(n,we.Into2000),e=Kl(n,we.Into2000);return Ji(t,e)}function F0(n,t){n=Ot(n);let e=Math.sin(t.latitude*ct),i=Math.cos(t.latitude*ct),s=Math.sin(t.longitude*ct),r=Math.cos(t.longitude*ct),a=[i*r,i*s,e],c=[-e*r,-e*s,i],o=[s,-r,0],l=-15*Ei(n),h=br(l,a),u=br(l,c),d=br(l,o);return new Ne([[u[0],d[0],h[0]],[u[1],d[1],h[1]],[u[2],d[2],h[2]]])}function Qp(n,t){let e=F0(n,t);return Br(e)}function jp(n,t){n=Ot(n);let e=Qp(n,t),i=rh(n);return Ji(e,i)}function dv(n,t){let e=jp(n,t);return Br(e)}function tm(n){let t=rh(n),e=ih();return Ji(t,e)}function em(n){let t=tm(n);return Br(t)}function nm(n,t){n=Ot(n);let e=em(n),i=F0(n,t);return Ji(e,i)}function fv(n,t){let e=nm(n,t);return Br(e)}function pv(){return new Ne([[-.0548624779711344,.4941095946388765,-.8676668813529025],[-.8734572784246782,-.4447938112296831,-.1980677870294097],[-.483800052994852,.7470034631630423,.4559861124470794]])}function mv(){return new Ne([[-.0548624779711344,-.8734572784246782,-.483800052994852],[.4941095946388765,-.4447938112296831,.7470034631630423],[-.8676668813529025,-.1980677870294097,.4559861124470794]])}function im(n){let e=$i(Ot(n)).tobl*ct,i=Math.cos(e),s=Math.sin(e);return new Ne([[1,0,0],[0,+i,+s],[0,-s,+i]])}function sm(n){let e=$i(Ot(n)).tobl*ct,i=Math.cos(e),s=Math.sin(e);return new Ne([[1,0,0],[0,+i,-s],[0,+s,+i]])}function xv(n,t){if(ue(n),ue(t),t<-90||t>90)throw"Invalid declination angle. Must be -90..+90.";n%=24,n<0&&(n+=24),i0||(i0=sh(new ai(-45655.74141261017)),yp=new ai(0));let e=new Xi(t,15*n,1),i=eh(e,yp),s=Ts(i0,i),r=N0(s),a=10/240,c=a/15;for(let o of _v){let l=o[3]*a,h=o[1]*c,u=o[2]*c;if(l<=r.dec&&h<=r.ra&&r.ra<u){let d=gv[o[0]];return new Fl(d[0],d[1],r.ra,r.dec)}}throw"Unable to find constellation for given coordinates."}function qa(n,t,e,i){let s=(i.x*e.x+i.y*e.y+i.z*e.z)/(i.x*i.x+i.y*i.y+i.z*i.z),r=s*i.x-e.x,a=s*i.y-e.y,c=s*i.z-e.z,o=Me*Math.hypot(r,a,c),l=+Ua-(1+s)*(Ua-n),h=-Ua+(1+s)*(Ua+n);return new v0(t,s,o,l,h,e,i)}function Bl(n){let t=xn(F.Sun,n,!0),e=new fe(-t.x,-t.y,-t.z,t.t),i=hn(n);return qa(cy,n,i,e)}function vp(n){let t=xn(F.Sun,n,!0),e=hn(n),i=new fe(-e.x,-e.y,-e.z,e.t);return e.x-=t.x,e.y-=t.y,e.z-=t.z,qa(Cn,n,i,e)}function M0(n,t){let e=Bp(n,t),i=xn(F.Sun,n,!0),s=hn(n),r=new fe(e[0]-s.x,e[1]-s.y,e[2]-s.z,n);return s.x-=i.x,s.y-=i.y,s.z-=i.z,qa(Cn,n,r,s)}function zl(n,t,e){let i=xn(n,e,!0),s=xn(F.Sun,e,!0),r=new fe(i.x-s.x,i.y-s.y,i.z-s.z,e);return s.x=-i.x,s.y=-i.y,s.z=-i.z,qa(t,e,s,r)}function O0(n,t){let e=11574074074074073e-21,i=t.AddDays(-e),s=t.AddDays(+e),r=n(i);return(n(s).r-r.r)/e}function yv(n,t,e){let i=11574074074074073e-21,s=zl(n,t,e.AddDays(-i));return(zl(n,t,e.AddDays(+i)).r-s.r)/i}function vv(n){let e=n.AddDays(-.03),i=n.AddDays(.03),s=Ve(r=>O0(Bl,r),e,i);if(!s)throw"Failed to find peak Earth shadow time.";return Bl(s)}function Mv(n){let e=n.AddDays(-.03),i=n.AddDays(.03),s=Ve(r=>O0(vp,r),e,i);if(!s)throw"Failed to find peak Moon shadow time.";return vp(s)}function Sv(n,t,e){let s=e.AddDays(-1),r=e.AddDays(1),a=Ve(c=>yv(n,t,c),s,r);if(!a)throw"Failed to find peak planet shadow time.";return zl(n,t,a)}function Av(n,t){let i=n.AddDays(-.2),s=n.AddDays(.2);function r(c){return M0(c,t)}let a=Ve(c=>O0(r,c),i,s);if(!a)throw`PeakLocalMoonShadow: search failure for search_center_time = ${n}`;return M0(a,t)}function s0(n,t,e){let i=e/1440,s=n.AddDays(-i),r=n.AddDays(+i),a=Ve(o=>-(Bl(o).r-t),s,n),c=Ve(o=>+(Bl(o).r-t),n,r);if(!a||!c)throw"Failed to find shadow semiduration";return(c.ut-a.ut)*(1440/2)}function B0(n){let t=Wi(n);return Ce*t.geo_eclip_lat}function rm(n,t,e){if(n<=0)throw"Radius of first disc must be positive.";if(t<=0)throw"Radius of second disc must be positive.";if(e<0)throw"Distance between discs is not allowed to be negative.";if(e>=n+t)return 0;if(e==0)return n<=t?1:t*t/(n*n);let i=(n*n-t*t+e*e)/(2*e),s=n*n-i*i;if(s<=0)return n<=t?1:t*t/(n*n);let r=Math.sqrt(s),a=n*n*Math.acos(i/n)-i*r,c=t*t*Math.acos((e-i)/t)-(e-i)*r;return(a+c)/(Math.PI*n*n)}function am(n,t){let e=new fe(n.x+t.x,n.y+t.y,n.z+t.z,n.t),i=Math.asin(Rp/e.Length()),s=Math.asin(uy/t.Length()),r=Yl(t,e),a=rm(i,s,r*ct);return Math.min(.9999,a)}function om(n){let e=Ot(n);for(let i=0;i<12;++i){let s=Yi(180,e,40);if(!s)throw"Cannot find full moon.";let r=B0(s);if(Math.abs(r)<1.8){let a=vv(s);if(a.r<a.p+Cn){let c=Pn.Penumbral,o=0,l=0,h=0,u=s0(a.time,a.p+Cn,200);return a.r<a.k+Cn&&(c=Pn.Partial,h=s0(a.time,a.k+Cn,u),a.r+Cn<a.k?(c=Pn.Total,o=1,l=s0(a.time,a.k-Cn,h)):o=rm(Cn,a.k,a.r)),new Ol(c,o,a.time,u,h,l)}}e=s.AddDays(10)}throw"Failed to find lunar eclipse within 12 full moons."}function cm(n){return n>.014?Pn.Total:Pn.Annular}function bv(n){let t=Pn.Partial,e=n.time,i=n.r,s,r,a=sh(n.time),c=Ts(a,n.dir),o=Ts(a,n.target);c.x*=Me,c.y*=Me,c.z*=Me/ii,o.x*=Me,o.y*=Me,o.z*=Me/ii;let l=Ti,h=c.x*c.x+c.y*c.y+c.z*c.z,u=-2*(c.x*o.x+c.y*o.y+c.z*o.z),d=o.x*o.x+o.y*o.y+o.z*o.z-l*l,p=u*u-4*h*d,m;if(p>0){let y=(-u-Math.sqrt(p))/(2*h),f=y*c.x-o.x,g=y*c.y-o.y,M=(y*c.z-o.z)*ii,T=Math.hypot(f,g)*Mr;T==0?s=M>0?90:-90:s=Ce*Math.atan(M/T);let w=Ei(e);r=(Ce*Math.atan2(g,f)-15*w)%360,r<=-180?r+=360:r>180&&(r-=360);let E=Br(a),A=new fe(f/Me,g/Me,M/Me,n.time);A=Ts(E,A),A.x+=n.target.x,A.y+=n.target.y,A.z+=n.target.z;let _=qa(Pp,n.time,A,n.dir);if(_.r>1e-9||_.r<0)throw`Unexpected shadow distance from geoid intersection = ${_.r}`;t=cm(_.k),m=t===Pn.Total?1:am(n.dir,A)}else m=void 0;return new kl(t,m,e,i,s,r)}function wv(n){n=Ot(n);let t=n.AddDays(10);return om(t)}function lm(n){n=Ot(n);let t=1.8,e=n,i;for(i=0;i<12;++i){let s=Yi(0,e,40);if(!s)throw"Cannot find new moon";let r=B0(s);if(Math.abs(r)<t){let a=Mv(s);if(a.r<a.p+Cp)return bv(a)}e=s.AddDays(10)}throw"Failed to find solar eclipse within 12 full moons."}function Tv(n){n=Ot(n);let t=n.AddDays(10);return lm(t)}function Mp(n){return n.p-n.r}function Sp(n){return Math.abs(n.k)-n.r}function Ev(n,t){let s=hm(t,n.time),r=n.time.AddDays(-.2),a=n.time.AddDays(.2),c=xl(t,1,Mp,r,n.time),o=xl(t,-1,Mp,n.time,a),l,h,u;n.r<Math.abs(n.k)?(r=n.time.AddDays(-.01),a=n.time.AddDays(.01),l=xl(t,1,Sp,r,n.time),h=xl(t,-1,Sp,n.time,a),u=cm(n.k)):u=Pn.Partial;let d=u===Pn.Total?1:am(n.dir,n.target);return new Gl(u,d,c,l,s,h,o)}function xl(n,t,e,i,s){function r(c){let o=M0(c,n);return t*e(o)}let a=Ve(r,i,s);if(!a)throw"Local eclipse transition search failed.";return hm(n,a)}function hm(n,t){let e=Rv(t,n);return new Vl(t,e)}function Rv(n,t){let e=Wa(F.Sun,n,t,!0,!0);return jl(n,t,e.ra,e.dec,"normal").altitude}function um(n,t){n=Ot(n),Fr(t);let e=1.8,i=n;for(;;){let s=Yi(0,i,40);if(!s)throw"Cannot find next new moon";let r=B0(s);if(Math.abs(r)<e){let a=Av(s,t);if(a.r<a.p){let c=Ev(a,t);if(c.partial_begin.altitude>0||c.partial_end.altitude>0)return c}}i=s.AddDays(10)}}function Cv(n,t){n=Ot(n);let e=n.AddDays(10);return um(e,t)}function Pv(n,t,e,i){let s=zl(t,e,n);return i*(s.r-s.p)}function Ap(n,t,e,i,s){let r=Ve(a=>Pv(a,n,t,s),e,i);if(!r)throw"Planet transit boundary search failed";return r}function dm(n,t){t=Ot(t);let e=.4,i=1,s;switch(n){case F.Mercury:s=2439.7;break;case F.Venus:s=6051.8;break;default:throw`Invalid body: ${n}`}let r=t;for(;;){let a=Ur(n,0,r);if(Nr(n,a)<e){let o=Sv(n,s,a);if(o.r<o.p){let l=o.time.AddDays(-i),h=Ap(n,s,l,o.time,-1),u=o.time.AddDays(+i),d=Ap(n,s,o.time,u,1),p=60*Nr(n,o.time);return new Hl(h,o.time,d,p)}}r=a.AddDays(10)}}function Iv(n,t){t=Ot(t);let e=t.AddDays(100);return dm(n,e)}function pm(n){let t=Ot(n),e=As(t);for(;;){let i=t.AddDays(fm),s=As(i);if(e.lat*s.lat<=0){let r=s.lat>e.lat?bi.Ascending:bi.Descending,a=Ve(c=>r*As(c).lat,t,i);if(!a)throw"Could not find moon node.";return new Wl(r,a)}t=i,e=s}}function Dv(n){let t=n.time.AddDays(fm),e=pm(t);switch(n.kind){case bi.Ascending:if(e.kind!==bi.Descending)throw`Internal error: previous node was ascending, but this node was: ${e.kind}`;break;case bi.Descending:if(e.kind!==bi.Ascending)throw`Internal error: previous node was descending, but this node was: ${e.kind}`;break;default:throw`Previous node has an invalid node kind: ${n.kind}`}return e}function Lv(n){let t=Ir([0,0,1],n,we.Into2000),e=Pr(t,n,we.Into2000),i=new fe(e[0],e[1],e[2],n),s=N0(i),r=190.41375788700253+360.9856122880876*n.ut;return new Ga(s.ra,s.dec,r,i)}function z0(n,t){let e=Ot(t),i=e.tt,s=i/36525,r,a,c;switch(n){case F.Sun:r=286.13,a=63.87,c=84.176+14.1844*i;break;case F.Mercury:r=281.0103-.0328*s,a=61.4155-.0049*s,c=329.5988+6.1385108*i+.01067257*Math.sin(ct*(174.7910857+4.092335*i))-.00112309*Math.sin(ct*(349.5821714+8.18467*i))-1104e-7*Math.sin(ct*(164.3732571+12.277005*i))-2539e-8*Math.sin(ct*(339.1643429+16.36934*i))-571e-8*Math.sin(ct*(153.9554286+20.461675*i));break;case F.Venus:r=272.76,a=67.16,c=160.2-1.4813688*i;break;case F.Earth:return Lv(e);case F.Moon:let d=ct*(125.045-.0529921*i),p=ct*(250.089-.1059842*i),m=ct*(260.008+13.0120009*i),y=ct*(176.625+13.3407154*i),f=ct*(357.529+.9856003*i),g=ct*(311.589+26.4057084*i),M=ct*(134.963+13.064993*i),T=ct*(276.617+.3287146*i),w=ct*(34.226+1.7484877*i),E=ct*(15.134-.1589763*i),A=ct*(119.743+.0036096*i),_=ct*(239.961+.1643573*i),b=ct*(25.053+12.9590088*i);r=269.9949+.0031*s-3.8787*Math.sin(d)-.1204*Math.sin(p)+.07*Math.sin(m)-.0172*Math.sin(y)+.0072*Math.sin(g)-.0052*Math.sin(E)+.0043*Math.sin(b),a=66.5392+.013*s+1.5419*Math.cos(d)+.0239*Math.cos(p)-.0278*Math.cos(m)+.0068*Math.cos(y)-.0029*Math.cos(g)+9e-4*Math.cos(M)+8e-4*Math.cos(E)-9e-4*Math.cos(b),c=38.3213+(13.17635815-14e-13*i)*i+3.561*Math.sin(d)+.1208*Math.sin(p)-.0642*Math.sin(m)+.0158*Math.sin(y)+.0252*Math.sin(f)-.0066*Math.sin(g)-.0047*Math.sin(M)-.0046*Math.sin(T)+.0028*Math.sin(w)+.0052*Math.sin(E)+.004*Math.sin(A)+.0019*Math.sin(_)-.0044*Math.sin(b);break;case F.Mars:r=317.269202-.10927547*s+68e-6*Math.sin(ct*(198.991226+19139.4819985*s))+238e-6*Math.sin(ct*(226.292679+38280.8511281*s))+52e-6*Math.sin(ct*(249.663391+57420.7251593*s))+9e-6*Math.sin(ct*(266.18351+76560.636795*s))+.419057*Math.sin(ct*(79.398797+.5042615*s)),a=54.432516-.05827105*s+51e-6*Math.cos(ct*(122.433576+19139.9407476*s))+141e-6*Math.cos(ct*(43.058401+38280.8753272*s))+31e-6*Math.cos(ct*(57.663379+57420.7517205*s))+5e-6*Math.cos(ct*(79.476401+76560.6495004*s))+1.591274*Math.cos(ct*(166.325722+.5042615*s)),c=176.049863+350.891982443297*i+145e-6*Math.sin(ct*(129.071773+19140.0328244*s))+157e-6*Math.sin(ct*(36.352167+38281.0473591*s))+4e-5*Math.sin(ct*(56.668646+57420.929536*s))+1e-6*Math.sin(ct*(67.364003+76560.2552215*s))+1e-6*Math.sin(ct*(104.79268+95700.4387578*s))+.584542*Math.sin(ct*(95.391654+.5042615*s));break;case F.Jupiter:let D=ct*(99.360714+4850.4046*s),R=ct*(175.895369+1191.9605*s),N=ct*(300.323162+262.5475*s),k=ct*(114.012305+6070.2476*s),L=ct*(49.511251+64.3*s);r=268.056595-.006499*s+117e-6*Math.sin(D)+938e-6*Math.sin(R)+.001432*Math.sin(N)+3e-5*Math.sin(k)+.00215*Math.sin(L),a=64.495303+.002413*s+5e-5*Math.cos(D)+404e-6*Math.cos(R)+617e-6*Math.cos(N)-13e-6*Math.cos(k)+926e-6*Math.cos(L),c=284.95+870.536*i;break;case F.Saturn:r=40.589-.036*s,a=83.537-.004*s,c=38.9+810.7939024*i;break;case F.Uranus:r=257.311,a=-15.175,c=203.81-501.1600928*i;break;case F.Neptune:let B=ct*(357.85+52.316*s);r=299.36+.7*Math.sin(B),a=43.46-.51*Math.cos(B),c=249.978+541.1397757*i-.48*Math.sin(B);break;case F.Pluto:r=132.993,a=-6.163,c=302.695+56.3625225*i;break;default:throw`Invalid body: ${n}`}let o=a*ct,l=r*ct,h=Math.cos(o),u=new fe(h*Math.cos(l),h*Math.sin(l),Math.sin(o),e);return new Ga(r/15,a,c,u)}function Nv(n,t,e,i){let s=Ot(t),r=l0(e),a=l0(i),c,o;return e===F.Earth&&i===F.Moon?(c=new Ie(0,0,0,0,0,0,s),o=Xa(s)):(c=Cl(e,s),o=Cl(i,s)),mm(n,c,r,o,a)}function mm(n,t,e,i,s){let a=.8660254037844386;if(n<1||n>5)throw`Invalid lagrange point ${n}`;if(!Number.isFinite(e)||e<=0)throw"Major mass must be a positive number.";if(!Number.isFinite(s)||s<=0)throw"Minor mass must be a negative number.";let c=i.x-t.x,o=i.y-t.y,l=i.z-t.z,h=c*c+o*o+l*l,u=Math.sqrt(h),d=i.vx-t.vx,p=i.vy-t.vy,m=i.vz-t.vz,y;if(n===4||n===5){let f=o*m-l*p,g=l*d-c*m,M=c*p-o*d,T=g*l-M*o,w=M*c-f*l,E=f*o-g*c,A=Math.sqrt(T*T+w*w+E*E);T/=A,w/=A,E/=A,c/=u,o/=u,l/=u;let _=n==4?+a:-a,b=.5*c+_*T,D=.5*o+_*w,R=.5*l+_*E,N=.5*T-_*c,k=.5*w-_*o,L=.5*E-_*l,B=u*b,W=u*D,Z=u*R,z=d*c+p*o+m*l,tt=d*T+p*w+m*E,q=z*b+tt*N,$=z*D+tt*k,ht=z*R+tt*L;y=new Ie(B,W,Z,q,$,ht,t.t)}else{let f=-u*(s/(e+s)),g=+u*(e/(e+s)),M=(e+s)/(h*u),T,w,E;if(n===1||n===2)T=e/(e+s)*Math.cbrt(s/(3*e)),w=-e,n==1?(T=1-T,E=+s):(T=1+T,E=-s);else if(n===3)T=(7/12*s-e)/(s+e),w=+e,E=+s;else throw`Invalid Langrage point ${n}. Must be an integer 1..5.`;let A=u*T-f,_;do{let b=A-f,D=A-g,R=M*A+w/(b*b)+E/(D*D),N=M-2*w/(b*b*b)-2*E/(D*D*D);_=R/N,A-=_}while(Math.abs(_/u)>1e-14);T=(A-f)/u,y=new Ie(T*c,T*o,T*l,T*d,T*p,T*m,t.t)}return y}var ql,Me,bp,ct,r0,Ce,A0,Y3,J3,K3,Z3,Q3,j3,ty,wp,up,Vn,Hi,vr,Tp,ey,dp,ny,iy,vl,$l,sy,Ep,Ua,Rp,ii,Mr,Ti,ry,ay,Cp,oy,cy,ly,hy,Cn,Pp,uy,dy,b0,Ha,a0,o0,Fa,c0,Tr,Er,Rr,Cr,fy,Ml,F,py,my,we,ri,an,Dp,ai,fl,Up,Al,pl,fe,Ie,Xi,Dr,Ne,bl,wl,Es,Sr,h0,u0,Tl,f0,Ny,Ar,Ai,Ss,He,wi,Rs,za,El,Fy,By,gl,Rl,_0,Pl,Il,Dl,x0,Ll,Nl,Ul,qi,Ps,gv,_v,i0,yp,Fl,Pn,Ol,v0,kl,Vl,Gl,Hl,bi,Wl,fm,Ga,S0,Xl,$a=g1(()=>{"use strict";ql=173.1446326846693,Me=14959787069098932e-8,bp=63241.07708807546,ct=.017453292519943295,r0=.26179938779914946,Ce=57.29577951308232,A0=3.819718634205488,Y3=71492,J3=66854,K3=69911,Z3=1821.6,Q3=1560.8,j3=2631.2,ty=2410.3,wp=365.24217,up=new Date("2000-01-01T12:00:00Z"),Vn=2*Math.PI,Hi=3600*(180/Math.PI),vr=484813681109536e-20,Tp=10800*60,ey=2*Tp,dp=7292115e-11,ny=Tp/Math.PI,iy=-.17-5*Math.log10(ny),vl=29.530588,$l=24*3600,sy=$l*1e3,Ep=.9972695717592592,Ua=695700,Rp=Ua/Me,ii=.996647180302104,Mr=ii*ii,Ti=6378.1366,ry=Ti/Me,ay=Ti*ii,Cp=6371,oy=88,cy=Cp+oy,ly=1738.1,hy=ly/Me,Cn=1737.4,Pp=1736,uy=Pp/Me,dy=34/60,b0=81.30056,Ha=.0002959122082855911,a0=4912547451450812e-26,o0=7243452486162703e-25,Fa=8887692390113509e-25,c0=9549535105779258e-26,Tr=2825345909524226e-22,Er=8459715185680659e-23,Rr=1292024916781969e-23,Cr=1524358900784276e-23,fy=218869976542597e-26,Ml=Fa/b0;(function(n){n.Sun="Sun",n.Moon="Moon",n.Mercury="Mercury",n.Venus="Venus",n.Earth="Earth",n.Mars="Mars",n.Jupiter="Jupiter",n.Saturn="Saturn",n.Uranus="Uranus",n.Neptune="Neptune",n.Pluto="Pluto",n.SSB="SSB",n.EMB="EMB",n.Star1="Star1",n.Star2="Star2",n.Star3="Star3",n.Star4="Star4",n.Star5="Star5",n.Star6="Star6",n.Star7="Star7",n.Star8="Star8"})(F||(F={}));py=[F.Star1,F.Star2,F.Star3,F.Star4,F.Star5,F.Star6,F.Star7,F.Star8],my=[{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0}];(function(n){n[n.From2000=0]="From2000",n[n.Into2000=1]="Into2000"})(we||(we={}));ri={Mercury:{OrbitalPeriod:87.969},Venus:{OrbitalPeriod:224.701},Earth:{OrbitalPeriod:365.256},Mars:{OrbitalPeriod:686.98},Jupiter:{OrbitalPeriod:4332.589},Saturn:{OrbitalPeriod:10759.22},Uranus:{OrbitalPeriod:30685.4},Neptune:{OrbitalPeriod:60189},Pluto:{OrbitalPeriod:90560}};an={Mercury:[[[[4.40250710144,0,0],[.40989414977,1.48302034195,26087.9031415742],[.050462942,4.47785489551,52175.8062831484],[.00855346844,1.16520322459,78263.70942472259],[.00165590362,4.11969163423,104351.61256629678],[.00034561897,.77930768443,130439.51570787099],[7583476e-11,3.71348404924,156527.41884944518]],[[26087.90313685529,0,0],[.01131199811,6.21874197797,26087.9031415742],[.00292242298,3.04449355541,52175.8062831484],[.00075775081,6.08568821653,78263.70942472259],[.00019676525,2.80965111777,104351.61256629678]]],[[[.11737528961,1.98357498767,26087.9031415742],[.02388076996,5.03738959686,52175.8062831484],[.01222839532,3.14159265359,0],[.0054325181,1.79644363964,78263.70942472259],[.0012977877,4.83232503958,104351.61256629678],[.00031866927,1.58088495658,130439.51570787099],[7963301e-11,4.60972126127,156527.41884944518]],[[.00274646065,3.95008450011,26087.9031415742],[.00099737713,3.14159265359,0]]],[[[.39528271651,0,0],[.07834131818,6.19233722598,26087.9031415742],[.00795525558,2.95989690104,52175.8062831484],[.00121281764,6.01064153797,78263.70942472259],[.00021921969,2.77820093972,104351.61256629678],[4354065e-11,5.82894543774,130439.51570787099]],[[.0021734774,4.65617158665,26087.9031415742],[.00044141826,1.42385544001,52175.8062831484]]]],Venus:[[[[3.17614666774,0,0],[.01353968419,5.59313319619,10213.285546211],[.00089891645,5.30650047764,20426.571092422],[5477194e-11,4.41630661466,7860.4193924392],[3455741e-11,2.6996444782,11790.6290886588],[2372061e-11,2.99377542079,3930.2096962196],[1317168e-11,5.18668228402,26.2983197998],[1664146e-11,4.25018630147,1577.3435424478],[1438387e-11,4.15745084182,9683.5945811164],[1200521e-11,6.15357116043,30639.856638633]],[[10213.28554621638,0,0],[.00095617813,2.4640651111,10213.285546211],[7787201e-11,.6247848222,20426.571092422]]],[[[.05923638472,.26702775812,10213.285546211],[.00040107978,1.14737178112,20426.571092422],[.00032814918,3.14159265359,0]],[[.00287821243,1.88964962838,10213.285546211]]],[[[.72334820891,0,0],[.00489824182,4.02151831717,10213.285546211],[1658058e-11,4.90206728031,20426.571092422],[1378043e-11,1.12846591367,11790.6290886588],[1632096e-11,2.84548795207,7860.4193924392],[498395e-11,2.58682193892,9683.5945811164],[221985e-11,2.01346696541,19367.1891622328],[237454e-11,2.55136053886,15720.8387848784]],[[.00034551041,.89198706276,10213.285546211]]]],Earth:[[[[1.75347045673,0,0],[.03341656453,4.66925680415,6283.0758499914],[.00034894275,4.62610242189,12566.1516999828],[3417572e-11,2.82886579754,3.523118349],[3497056e-11,2.74411783405,5753.3848848968],[3135899e-11,3.62767041756,77713.7714681205],[2676218e-11,4.41808345438,7860.4193924392],[2342691e-11,6.13516214446,3930.2096962196],[1273165e-11,2.03709657878,529.6909650946],[1324294e-11,.74246341673,11506.7697697936],[901854e-11,2.04505446477,26.2983197998],[1199167e-11,1.10962946234,1577.3435424478],[857223e-11,3.50849152283,398.1490034082],[779786e-11,1.17882681962,5223.6939198022],[99025e-10,5.23268072088,5884.9268465832],[753141e-11,2.53339052847,5507.5532386674],[505267e-11,4.58292599973,18849.2275499742],[492392e-11,4.20505711826,775.522611324],[356672e-11,2.91954114478,.0673103028],[284125e-11,1.89869240932,796.2980068164],[242879e-11,.34481445893,5486.777843175],[317087e-11,5.84901948512,11790.6290886588],[271112e-11,.31486255375,10977.078804699],[206217e-11,4.80646631478,2544.3144198834],[205478e-11,1.86953770281,5573.1428014331],[202318e-11,2.45767790232,6069.7767545534],[126225e-11,1.08295459501,20.7753954924],[155516e-11,.83306084617,213.299095438]],[[6283.0758499914,0,0],[.00206058863,2.67823455808,6283.0758499914],[4303419e-11,2.63512233481,12566.1516999828]],[[8721859e-11,1.07253635559,6283.0758499914]]],[[],[[.00227777722,3.4137662053,6283.0758499914],[3805678e-11,3.37063423795,12566.1516999828]]],[[[1.00013988784,0,0],[.01670699632,3.09846350258,6283.0758499914],[.00013956024,3.05524609456,12566.1516999828],[308372e-10,5.19846674381,77713.7714681205],[1628463e-11,1.17387558054,5753.3848848968],[1575572e-11,2.84685214877,7860.4193924392],[924799e-11,5.45292236722,11506.7697697936],[542439e-11,4.56409151453,3930.2096962196],[47211e-10,3.66100022149,5884.9268465832],[85831e-11,1.27079125277,161000.6857376741],[57056e-11,2.01374292245,83996.84731811189],[55736e-11,5.2415979917,71430.69561812909],[174844e-11,3.01193636733,18849.2275499742],[243181e-11,4.2734953079,11790.6290886588]],[[.00103018607,1.10748968172,6283.0758499914],[1721238e-11,1.06442300386,12566.1516999828]],[[4359385e-11,5.78455133808,6283.0758499914]]]],Mars:[[[[6.20347711581,0,0],[.18656368093,5.0503710027,3340.6124266998],[.01108216816,5.40099836344,6681.2248533996],[.00091798406,5.75478744667,10021.8372800994],[.00027744987,5.97049513147,3.523118349],[.00010610235,2.93958560338,2281.2304965106],[.00012315897,.84956094002,2810.9214616052],[8926784e-11,4.15697846427,.0172536522],[8715691e-11,6.11005153139,13362.4497067992],[6797556e-11,.36462229657,398.1490034082],[7774872e-11,3.33968761376,5621.8429232104],[3575078e-11,1.6618650571,2544.3144198834],[4161108e-11,.22814971327,2942.4634232916],[3075252e-11,.85696614132,191.4482661116],[2628117e-11,.64806124465,3337.0893083508],[2937546e-11,6.07893711402,.0673103028],[2389414e-11,5.03896442664,796.2980068164],[2579844e-11,.02996736156,3344.1355450488],[1528141e-11,1.14979301996,6151.533888305],[1798806e-11,.65634057445,529.6909650946],[1264357e-11,3.62275122593,5092.1519581158],[1286228e-11,3.06796065034,2146.1654164752],[1546404e-11,2.91579701718,1751.539531416],[1024902e-11,3.69334099279,8962.4553499102],[891566e-11,.18293837498,16703.062133499],[858759e-11,2.4009381194,2914.0142358238],[832715e-11,2.46418619474,3340.5951730476],[83272e-10,4.49495782139,3340.629680352],[712902e-11,3.66335473479,1059.3819301892],[748723e-11,3.82248614017,155.4203994342],[723861e-11,.67497311481,3738.761430108],[635548e-11,2.92182225127,8432.7643848156],[655162e-11,.48864064125,3127.3133312618],[550474e-11,3.81001042328,.9803210682],[55275e-10,4.47479317037,1748.016413067],[425966e-11,.55364317304,6283.0758499914],[415131e-11,.49662285038,213.299095438],[472167e-11,3.62547124025,1194.4470102246],[306551e-11,.38052848348,6684.7479717486],[312141e-11,.99853944405,6677.7017350506],[293198e-11,4.22131299634,20.7753954924],[302375e-11,4.48618007156,3532.0606928114],[274027e-11,.54222167059,3340.545116397],[281079e-11,5.88163521788,1349.8674096588],[231183e-11,1.28242156993,3870.3033917944],[283602e-11,5.7688543494,3149.1641605882],[236117e-11,5.75503217933,3333.498879699],[274033e-11,.13372524985,3340.6797370026],[299395e-11,2.78323740866,6254.6266625236]],[[3340.61242700512,0,0],[.01457554523,3.60433733236,3340.6124266998],[.00168414711,3.92318567804,6681.2248533996],[.00020622975,4.26108844583,10021.8372800994],[3452392e-11,4.7321039319,3.523118349],[2586332e-11,4.60670058555,13362.4497067992],[841535e-11,4.45864030426,2281.2304965106]],[[.00058152577,2.04961712429,3340.6124266998],[.00013459579,2.45738706163,6681.2248533996]]],[[[.03197134986,3.76832042431,3340.6124266998],[.00298033234,4.10616996305,6681.2248533996],[.00289104742,0,0],[.00031365539,4.4465105309,10021.8372800994],[34841e-9,4.7881254926,13362.4497067992]],[[.00217310991,6.04472194776,3340.6124266998],[.00020976948,3.14159265359,0],[.00012834709,1.60810667915,6681.2248533996]]],[[[1.53033488271,0,0],[.1418495316,3.47971283528,3340.6124266998],[.00660776362,3.81783443019,6681.2248533996],[.00046179117,4.15595316782,10021.8372800994],[8109733e-11,5.55958416318,2810.9214616052],[7485318e-11,1.77239078402,5621.8429232104],[5523191e-11,1.3643630377,2281.2304965106],[382516e-10,4.49407183687,13362.4497067992],[2306537e-11,.09081579001,2544.3144198834],[1999396e-11,5.36059617709,3337.0893083508],[2484394e-11,4.9254563992,2942.4634232916],[1960195e-11,4.74249437639,3344.1355450488],[1167119e-11,2.11260868341,5092.1519581158],[1102816e-11,5.00908403998,398.1490034082],[899066e-11,4.40791133207,529.6909650946],[992252e-11,5.83861961952,6151.533888305],[807354e-11,2.10217065501,1059.3819301892],[797915e-11,3.44839203899,796.2980068164],[740975e-11,1.49906336885,2146.1654164752]],[[.01107433345,2.03250524857,3340.6124266998],[.00103175887,2.37071847807,6681.2248533996],[128772e-9,0,0],[.0001081588,2.70888095665,10021.8372800994]],[[.00044242249,.47930604954,3340.6124266998],[8138042e-11,.86998389204,6681.2248533996]]]],Jupiter:[[[[.59954691494,0,0],[.09695898719,5.06191793158,529.6909650946],[.00573610142,1.44406205629,7.1135470008],[.00306389205,5.41734730184,1059.3819301892],[.00097178296,4.14264726552,632.7837393132],[.00072903078,3.64042916389,522.5774180938],[.00064263975,3.41145165351,103.0927742186],[.00039806064,2.29376740788,419.4846438752],[.00038857767,1.27231755835,316.3918696566],[.00027964629,1.7845459182,536.8045120954],[.0001358973,5.7748104079,1589.0728952838],[8246349e-11,3.5822792584,206.1855484372],[8768704e-11,3.63000308199,949.1756089698],[7368042e-11,5.0810119427,735.8765135318],[626315e-10,.02497628807,213.299095438],[6114062e-11,4.51319998626,1162.4747044078],[4905396e-11,1.32084470588,110.2063212194],[5305285e-11,1.30671216791,14.2270940016],[5305441e-11,4.18625634012,1052.2683831884],[4647248e-11,4.69958103684,3.9321532631],[3045023e-11,4.31676431084,426.598190876],[2609999e-11,1.56667394063,846.0828347512],[2028191e-11,1.06376530715,3.1813937377],[1764763e-11,2.14148655117,1066.49547719],[1722972e-11,3.88036268267,1265.5674786264],[1920945e-11,.97168196472,639.897286314],[1633223e-11,3.58201833555,515.463871093],[1431999e-11,4.29685556046,625.6701923124],[973272e-11,4.09764549134,95.9792272178]],[[529.69096508814,0,0],[.00489503243,4.2208293947,529.6909650946],[.00228917222,6.02646855621,7.1135470008],[.00030099479,4.54540782858,1059.3819301892],[.0002072092,5.45943156902,522.5774180938],[.00012103653,.16994816098,536.8045120954],[6067987e-11,4.42422292017,103.0927742186],[5433968e-11,3.98480737746,419.4846438752],[4237744e-11,5.89008707199,14.2270940016]],[[.00047233601,4.32148536482,7.1135470008],[.00030649436,2.929777887,529.6909650946],[.00014837605,3.14159265359,0]]],[[[.02268615702,3.55852606721,529.6909650946],[.00109971634,3.90809347197,1059.3819301892],[.00110090358,0,0],[8101428e-11,3.60509572885,522.5774180938],[6043996e-11,4.25883108339,1589.0728952838],[6437782e-11,.30627119215,536.8045120954]],[[.00078203446,1.52377859742,529.6909650946]]],[[[5.20887429326,0,0],[.25209327119,3.49108639871,529.6909650946],[.00610599976,3.84115365948,1059.3819301892],[.00282029458,2.57419881293,632.7837393132],[.00187647346,2.07590383214,522.5774180938],[.00086792905,.71001145545,419.4846438752],[.00072062974,.21465724607,536.8045120954],[.00065517248,5.9799588479,316.3918696566],[.00029134542,1.67759379655,103.0927742186],[.00030135335,2.16132003734,949.1756089698],[.00023453271,3.54023522184,735.8765135318],[.00022283743,4.19362594399,1589.0728952838],[.00023947298,.2745803748,7.1135470008],[.00013032614,2.96042965363,1162.4747044078],[970336e-10,1.90669633585,206.1855484372],[.00012749023,2.71550286592,1052.2683831884],[7057931e-11,2.18184839926,1265.5674786264],[6137703e-11,6.26418240033,846.0828347512],[2616976e-11,2.00994012876,1581.959348283]],[[.0127180152,2.64937512894,529.6909650946],[.00061661816,3.00076460387,1059.3819301892],[.00053443713,3.89717383175,522.5774180938],[.00031185171,4.88276958012,536.8045120954],[.00041390269,0,0]]]],Saturn:[[[[.87401354025,0,0],[.11107659762,3.96205090159,213.299095438],[.01414150957,4.58581516874,7.1135470008],[.00398379389,.52112032699,206.1855484372],[.00350769243,3.30329907896,426.598190876],[.00206816305,.24658372002,103.0927742186],[792713e-9,3.84007056878,220.4126424388],[.00023990355,4.66976924553,110.2063212194],[.00016573588,.43719228296,419.4846438752],[.00014906995,5.76903183869,316.3918696566],[.0001582029,.93809155235,632.7837393132],[.00014609559,1.56518472,3.9321532631],[.00013160301,4.44891291899,14.2270940016],[.00015053543,2.71669915667,639.897286314],[.00013005299,5.98119023644,11.0457002639],[.00010725067,3.12939523827,202.2533951741],[5863206e-11,.23656938524,529.6909650946],[5227757e-11,4.20783365759,3.1813937377],[6126317e-11,1.76328667907,277.0349937414],[5019687e-11,3.17787728405,433.7117378768],[459255e-10,.61977744975,199.0720014364],[4005867e-11,2.24479718502,63.7358983034],[2953796e-11,.98280366998,95.9792272178],[387367e-10,3.22283226966,138.5174968707],[2461186e-11,2.03163875071,735.8765135318],[3269484e-11,.77492638211,949.1756089698],[1758145e-11,3.2658010994,522.5774180938],[1640172e-11,5.5050445305,846.0828347512],[1391327e-11,4.02333150505,323.5054166574],[1580648e-11,4.37265307169,309.2783226558],[1123498e-11,2.83726798446,415.5524906121],[1017275e-11,3.71700135395,227.5261894396],[848642e-11,3.1915017083,209.3669421749]],[[213.2990952169,0,0],[.01297370862,1.82834923978,213.299095438],[.00564345393,2.88499717272,7.1135470008],[.00093734369,1.06311793502,426.598190876],[.00107674962,2.27769131009,206.1855484372],[.00040244455,2.04108104671,220.4126424388],[.00019941774,1.2795439047,103.0927742186],[.00010511678,2.7488034213,14.2270940016],[6416106e-11,.38238295041,639.897286314],[4848994e-11,2.43037610229,419.4846438752],[4056892e-11,2.92133209468,110.2063212194],[3768635e-11,3.6496533078,3.9321532631]],[[.0011644133,1.17988132879,7.1135470008],[.00091841837,.0732519584,213.299095438],[.00036661728,0,0],[.00015274496,4.06493179167,206.1855484372]]],[[[.04330678039,3.60284428399,213.299095438],[.00240348302,2.85238489373,426.598190876],[.00084745939,0,0],[.00030863357,3.48441504555,220.4126424388],[.00034116062,.57297307557,206.1855484372],[.0001473407,2.11846596715,639.897286314],[9916667e-11,5.79003188904,419.4846438752],[6993564e-11,4.7360468972,7.1135470008],[4807588e-11,5.43305312061,316.3918696566]],[[.00198927992,4.93901017903,213.299095438],[.00036947916,3.14159265359,0],[.00017966989,.5197943111,426.598190876]]],[[[9.55758135486,0,0],[.52921382865,2.39226219573,213.299095438],[.01873679867,5.2354960466,206.1855484372],[.01464663929,1.64763042902,426.598190876],[.00821891141,5.93520042303,316.3918696566],[.00547506923,5.0153261898,103.0927742186],[.0037168465,2.27114821115,220.4126424388],[.00361778765,3.13904301847,7.1135470008],[.00140617506,5.70406606781,632.7837393132],[.00108974848,3.29313390175,110.2063212194],[.00069006962,5.94099540992,419.4846438752],[.00061053367,.94037691801,639.897286314],[.00048913294,1.55733638681,202.2533951741],[.00034143772,.19519102597,277.0349937414],[.00032401773,5.47084567016,949.1756089698],[.00020936596,.46349251129,735.8765135318],[9796004e-11,5.20477537945,1265.5674786264],[.00011993338,5.98050967385,846.0828347512],[208393e-9,1.52102476129,433.7117378768],[.00015298404,3.0594381494,529.6909650946],[6465823e-11,.17732249942,1052.2683831884],[.00011380257,1.7310542704,522.5774180938],[3419618e-11,4.94550542171,1581.959348283]],[[.0618298134,.2584351148,213.299095438],[.00506577242,.71114625261,206.1855484372],[.00341394029,5.79635741658,426.598190876],[.00188491195,.47215589652,220.4126424388],[.00186261486,3.14159265359,0],[.00143891146,1.40744822888,7.1135470008]],[[.00436902572,4.78671677509,213.299095438]]]],Uranus:[[[[5.48129294297,0,0],[.09260408234,.89106421507,74.7815985673],[.01504247898,3.6271926092,1.4844727083],[.00365981674,1.89962179044,73.297125859],[.00272328168,3.35823706307,149.5631971346],[.00070328461,5.39254450063,63.7358983034],[.00068892678,6.09292483287,76.2660712756],[.00061998615,2.26952066061,2.9689454166],[.00061950719,2.85098872691,11.0457002639],[.0002646877,3.14152083966,71.8126531507],[.00025710476,6.11379840493,454.9093665273],[.0002107885,4.36059339067,148.0787244263],[.00017818647,1.74436930289,36.6485629295],[.00014613507,4.73732166022,3.9321532631],[.00011162509,5.8268179635,224.3447957019],[.0001099791,.48865004018,138.5174968707],[9527478e-11,2.95516862826,35.1640902212],[7545601e-11,5.236265824,109.9456887885],[4220241e-11,3.23328220918,70.8494453042],[40519e-9,2.277550173,151.0476698429],[3354596e-11,1.0654900738,4.4534181249],[2926718e-11,4.62903718891,9.5612275556],[349034e-10,5.48306144511,146.594251718],[3144069e-11,4.75199570434,77.7505439839],[2922333e-11,5.35235361027,85.8272988312],[2272788e-11,4.36600400036,70.3281804424],[2051219e-11,1.51773566586,.1118745846],[2148602e-11,.60745949945,38.1330356378],[1991643e-11,4.92437588682,277.0349937414],[1376226e-11,2.04283539351,65.2203710117],[1666902e-11,3.62744066769,380.12776796],[1284107e-11,3.11347961505,202.2533951741],[1150429e-11,.93343589092,3.1813937377],[1533221e-11,2.58594681212,52.6901980395],[1281604e-11,.54271272721,222.8603229936],[1372139e-11,4.19641530878,111.4301614968],[1221029e-11,.1990065003,108.4612160802],[946181e-11,1.19253165736,127.4717966068],[1150989e-11,4.17898916639,33.6796175129]],[[74.7815986091,0,0],[.00154332863,5.24158770553,74.7815985673],[.00024456474,1.71260334156,1.4844727083],[9258442e-11,.4282973235,11.0457002639],[8265977e-11,1.50218091379,63.7358983034],[915016e-10,1.41213765216,149.5631971346]]],[[[.01346277648,2.61877810547,74.7815985673],[623414e-9,5.08111189648,149.5631971346],[.00061601196,3.14159265359,0],[9963722e-11,1.61603805646,76.2660712756],[992616e-10,.57630380333,73.297125859]],[[.00034101978,.01321929936,74.7815985673]]],[[[19.21264847206,0,0],[.88784984413,5.60377527014,74.7815985673],[.03440836062,.32836099706,73.297125859],[.0205565386,1.7829515933,149.5631971346],[.0064932241,4.52247285911,76.2660712756],[.00602247865,3.86003823674,63.7358983034],[.00496404167,1.40139935333,454.9093665273],[.00338525369,1.58002770318,138.5174968707],[.00243509114,1.57086606044,71.8126531507],[.00190522303,1.99809394714,1.4844727083],[.00161858838,2.79137786799,148.0787244263],[.00143706183,1.38368544947,11.0457002639],[.00093192405,.17437220467,36.6485629295],[.00071424548,4.24509236074,224.3447957019],[.00089806014,3.66105364565,109.9456887885],[.00039009723,1.66971401684,70.8494453042],[.00046677296,1.39976401694,35.1640902212],[.00039025624,3.36234773834,277.0349937414],[.00036755274,3.88649278513,146.594251718],[.00030348723,.70100838798,151.0476698429],[.00029156413,3.180563367,77.7505439839],[.00022637073,.72518687029,529.6909650946],[.00011959076,1.7504339214,984.6003316219],[.00025620756,5.25656086672,380.12776796]],[[.01479896629,3.67205697578,74.7815985673]]]],Neptune:[[[[5.31188633046,0,0],[.0179847553,2.9010127389,38.1330356378],[.01019727652,.48580922867,1.4844727083],[.00124531845,4.83008090676,36.6485629295],[.00042064466,5.41054993053,2.9689454166],[.00037714584,6.09221808686,35.1640902212],[.00033784738,1.24488874087,76.2660712756],[.00016482741,7727998e-11,491.5579294568],[9198584e-11,4.93747051954,39.6175083461],[899425e-10,.27462171806,175.1660598002]],[[38.13303563957,0,0],[.00016604172,4.86323329249,1.4844727083],[.00015744045,2.27887427527,38.1330356378]]],[[[.03088622933,1.44104372644,38.1330356378],[.00027780087,5.91271884599,76.2660712756],[.00027623609,0,0],[.00015355489,2.52123799551,36.6485629295],[.00015448133,3.50877079215,39.6175083461]]],[[[30.07013205828,0,0],[.27062259632,1.32999459377,38.1330356378],[.01691764014,3.25186135653,36.6485629295],[.00807830553,5.18592878704,1.4844727083],[.0053776051,4.52113935896,35.1640902212],[.00495725141,1.5710564165,491.5579294568],[.00274571975,1.84552258866,175.1660598002],[.0001201232,1.92059384991,1021.2488945514],[.00121801746,5.79754470298,76.2660712756],[.00100896068,.3770272493,73.297125859],[.00135134092,3.37220609835,39.6175083461],[7571796e-11,1.07149207335,388.4651552382]]]]};Dp=w0;ai=class n{constructor(t){if(t instanceof n){this.date=t.date,this.ut=t.ut,this.tt=t.tt;return}let e=1e3*3600*24;if(t instanceof Date&&Number.isFinite(t.getTime())){this.date=t,this.ut=(t.getTime()-up.getTime())/e,this.tt=fp(this.ut);return}if(Number.isFinite(t)){this.date=new Date(up.getTime()+t*e),this.ut=t,this.tt=fp(this.ut);return}throw"Argument must be a Date object, an AstroTime object, or a numeric UTC Julian date."}static FromTerrestrialTime(t){let e=new n(t);for(;;){let i=t-e.tt;if(Math.abs(i)<1e-12)return e;e=e.AddDays(i)}}toString(){return this.date.toISOString()}AddDays(t){return new n(this.ut+t)}};Up=0;Al=class{constructor(t,e,i,s,r,a){this.elat=t,this.elon=e,this.mlat=i,this.mlon=s,this.dist_km=r,this.diam_deg=a}};fe=class{constructor(t,e,i,s){this.x=t,this.y=e,this.z=i,this.t=s}Length(){return Math.hypot(this.x,this.y,this.z)}},Ie=class{constructor(t,e,i,s,r,a,c){this.x=t,this.y=e,this.z=i,this.vx=s,this.vy=r,this.vz=a,this.t=c}},Xi=class{constructor(t,e,i){this.lat=ue(t),this.lon=ue(e),this.dist=ue(i)}},Dr=class{constructor(t,e,i,s){this.ra=ue(t),this.dec=ue(e),this.dist=ue(i),this.vec=s}};Ne=class{constructor(t){this.rot=t}};bl=class{constructor(t,e,i,s){this.azimuth=ue(t),this.altitude=ue(e),this.ra=ue(i),this.dec=ue(s)}},wl=class{constructor(t,e,i){this.vec=t,this.elat=ue(e),this.elon=ue(i)}};Es=class{constructor(t,e,i){this.latitude=t,this.longitude=e,this.height=i,Fr(this)}};Sr=365250,h0=0,u0=1,Tl=2;f0=51,Ny=29200,Ar=146,Ai=201,Ss=[[-73e4,[-26.118207232108,-14.376168177825,3.384402515299],[.0016339372163656,-.0027861699588508,-.0013585880229445]],[-700800,[41.974905202127,-.448502952929,-12.770351505989],[.00073458569351457,.0022785014891658,.00048619778602049]],[-671600,[14.706930780744,44.269110540027,9.353698474772],[-.00210001479998,.00022295915939915,.00070143443551414]],[-642400,[-29.441003929957,-6.43016153057,6.858481011305],[.00084495803960544,-.0030783914758711,-.0012106305981192]],[-613200,[39.444396946234,-6.557989760571,-13.913760296463],[.0011480029005873,.0022400006880665,.00035168075922288]],[-584e3,[20.2303809507,43.266966657189,7.382966091923],[-.0019754081700585,.00053457141292226,.00075929169129793]],[-554800,[-30.65832536462,2.093818874552,9.880531138071],[61010603013347e-18,-.0031326500935382,-.00099346125151067]],[-525600,[35.737703251673,-12.587706024764,-14.677847247563],[.0015802939375649,.0021347678412429,.00019074436384343]],[-496400,[25.466295188546,41.367478338417,5.216476873382],[-.0018054401046468,.0008328308359951,.00080260156912107]],[-467200,[-29.847174904071,10.636426313081,12.297904180106],[-.00063257063052907,-.0029969577578221,-.00074476074151596]],[-438e3,[30.774692107687,-18.236637015304,-14.945535879896],[.0020113162005465,.0019353827024189,-20937793168297e-19]],[-408800,[30.243153324028,38.656267888503,2.938501750218],[-.0016052508674468,.0011183495337525,.00083333973416824]],[-379600,[-27.288984772533,18.643162147874,14.023633623329],[-.0011856388898191,-.0027170609282181,-.00049015526126399]],[-350400,[24.519605196774,-23.245756064727,-14.626862367368],[.0024322321483154,.0016062008146048,-.00023369181613312]],[-321200,[34.505274805875,35.125338586954,.557361475637],[-.0013824391637782,.0013833397561817,.00084823598806262]],[-292e3,[-23.275363915119,25.818514298769,15.055381588598],[-.0016062295460975,-.0023395961498533,-.00024377362639479]],[-262800,[17.050384798092,-27.180376290126,-13.608963321694],[.0028175521080578,.0011358749093955,-.00049548725258825]],[-233600,[38.093671910285,30.880588383337,-1.843688067413],[-.0011317697153459,.0016128814698472,.00084177586176055]],[-204400,[-18.197852930878,31.932869934309,15.438294826279],[-.0019117272501813,-.0019146495909842,-19657304369835e-18]],[-175200,[8.528924039997,-29.618422200048,-11.805400994258],[.0031034370787005,.0005139363329243,-.00077293066202546]],[-146e3,[40.94685725864,25.904973592021,-4.256336240499],[-.00083652705194051,.0018129497136404,.0008156422827306]],[-116800,[-12.326958895325,36.881883446292,15.217158258711],[-.0021166103705038,-.001481442003599,.00017401209844705]],[-87600,[-.633258375909,-30.018759794709,-9.17193287495],[.0032016994581737,-.00025279858672148,-.0010411088271861]],[-58400,[42.936048423883,20.344685584452,-6.588027007912],[-.00050525450073192,.0019910074335507,.00077440196540269]],[-29200,[-5.975910552974,40.61180995846,14.470131723673],[-.0022184202156107,-.0010562361130164,.00033652250216211]],[0,[-9.875369580774,-27.978926224737,-5.753711824704],[.0030287533248818,-.0011276087003636,-.0012651326732361]],[29200,[43.958831986165,14.214147973292,-8.808306227163],[-.00014717608981871,.0021404187242141,.00071486567806614]],[58400,[.67813676352,43.094461639362,13.243238780721],[-.0022358226110718,-.00063233636090933,.00047664798895648]],[87600,[-18.282602096834,-23.30503958666,-1.766620508028],[.0025567245263557,-.0019902940754171,-.0013943491701082]],[116800,[43.873338744526,7.700705617215,-10.814273666425],[.00023174803055677,.0022402163127924,.00062988756452032]],[146e3,[7.392949027906,44.382678951534,11.629500214854],[-.002193281545383,-.00021751799585364,.00059556516201114]],[175200,[-24.981690229261,-16.204012851426,2.466457544298],[.001819398914958,-.0026765419531201,-.0013848283502247]],[204400,[42.530187039511,.845935508021,-12.554907527683],[.00065059779150669,.0022725657282262,.00051133743202822]],[233600,[13.999526486822,44.462363044894,9.669418486465],[-.0021079296569252,.00017533423831993,.00069128485798076]],[262800,[-29.184024803031,-7.371243995762,6.493275957928],[.00093581363109681,-.0030610357109184,-.0012364201089345]],[292e3,[39.831980671753,-6.078405766765,-13.909815358656],[.0011117769689167,.0022362097830152,.00036230548231153]],[321200,[20.294955108476,43.417190420251,7.450091985932],[-.0019742157451535,.00053102050468554,.00075938408813008]],[350400,[-30.66999230216,2.318743558955,9.973480913858],[45605107450676e-18,-.0031308219926928,-.00099066533301924]],[379600,[35.626122155983,-12.897647509224,-14.777586508444],[.0016015684949743,.0021171931182284,.00018002516202204]],[408800,[26.133186148561,41.232139187599,5.00640132622],[-.0017857704419579,.00086046232702817,.00080614690298954]],[438e3,[-29.57674022923,11.863535943587,12.631323039872],[-.00072292830060955,-.0029587820140709,-.000708242964503]],[467200,[29.910805787391,-19.159019294,-15.013363865194],[.0020871080437997,.0018848372554514,-38528655083926e-18]],[496400,[31.375957451819,38.050372720763,2.433138343754],[-.0015546055556611,.0011699815465629,.00083565439266001]],[525600,[-26.360071336928,20.662505904952,14.414696258958],[-.0013142373118349,-.0026236647854842,-.00042542017598193]],[554800,[22.599441488648,-24.508879898306,-14.484045731468],[.0025454108304806,.0014917058755191,-.00030243665086079]],[584e3,[35.877864013014,33.894226366071,-.224524636277],[-.0012941245730845,.0014560427668319,.00084762160640137]],[613200,[-21.538149762417,28.204068269761,15.321973799534],[-.001731211740901,-.0021939631314577,-.0001631691327518]],[642400,[13.971521374415,-28.339941764789,-13.083792871886],[.0029334630526035,.00091860931752944,-.00059939422488627]],[671600,[39.526942044143,28.93989736011,-2.872799527539],[-.0010068481658095,.001702113288809,.00083578230511981]],[700800,[-15.576200701394,34.399412961275,15.466033737854],[-.0020098814612884,-.0017191109825989,70414782780416e-18]],[73e4,[4.24325283709,-30.118201690825,-10.707441231349],[.0031725847067411,.0001609846120227,-.00090672150593868]]],He=class n{constructor(t,e,i){this.x=t,this.y=e,this.z=i}clone(){return new n(this.x,this.y,this.z)}ToAstroVector(t){return new fe(this.x,this.y,this.z,t)}static zero(){return new n(0,0,0)}quadrature(){return this.x*this.x+this.y*this.y+this.z*this.z}add(t){return new n(this.x+t.x,this.y+t.y,this.z+t.z)}sub(t){return new n(this.x-t.x,this.y-t.y,this.z-t.z)}incr(t){this.x+=t.x,this.y+=t.y,this.z+=t.z}decr(t){this.x-=t.x,this.y-=t.y,this.z-=t.z}mul(t){return new n(t*this.x,t*this.y,t*this.z)}div(t){return new n(this.x/t,this.y/t,this.z/t)}mean(t){return new n((this.x+t.x)/2,(this.y+t.y)/2,(this.z+t.z)/2)}neg(){return new n(-this.x,-this.y,-this.z)}},wi=class n{constructor(t,e,i){this.tt=t,this.r=e,this.v=i}clone(){return new n(this.tt,this.r,this.v)}sub(t){return new n(this.tt,this.r.sub(t.r),this.v.sub(t.v))}};Rs=class{constructor(t){let e=new wi(t,new He(0,0,0),new He(0,0,0));this.Jupiter=Rn(e,t,F.Jupiter,Tr),this.Saturn=Rn(e,t,F.Saturn,Er),this.Uranus=Rn(e,t,F.Uranus,Rr),this.Neptune=Rn(e,t,F.Neptune,Cr),this.Jupiter.r.decr(e.r),this.Jupiter.v.decr(e.v),this.Saturn.r.decr(e.r),this.Saturn.v.decr(e.v),this.Uranus.r.decr(e.r),this.Uranus.v.decr(e.v),this.Neptune.r.decr(e.r),this.Neptune.v.decr(e.v),this.Sun=new wi(t,e.r.mul(-1),e.v.mul(-1))}Acceleration(t){let e=Na(t,Ha,this.Sun.r);return e.incr(Na(t,Tr,this.Jupiter.r)),e.incr(Na(t,Er,this.Saturn.r)),e.incr(Na(t,Rr,this.Uranus.r)),e.incr(Na(t,Cr,this.Neptune.r)),e}},za=class n{constructor(t,e,i,s){this.tt=t,this.r=e,this.v=i,this.a=s}clone(){return new n(this.tt,this.r.clone(),this.v.clone(),this.a.clone())}},El=class{constructor(t,e){this.bary=t,this.grav=e}};Fy=[];By=new Ne([[.999432765338654,-.0336771074697641,0],[.0303959428906285,.902057912352809,.430543388542295],[-.0144994559663353,-.430299169409101,.902569881273754]]),gl=[{mu:282489428433814e-21,al:[1.446213296021224,3.5515522861824],a:[[.0028210960212903,0,0]],l:[[-.0001925258348666,4.9369589722645,.01358483658305],[-970803596076e-16,4.3188796477322,.01303413843243],[-8988174165e-14,1.9080016428617,.00305064867158],[-553101050262e-16,1.4936156681569,.01293892891155]],z:[[.0041510849668155,4.089939635545,-.01290686414666],[.0006260521444113,1.446188898627,3.5515522949802],[352747346169e-16,2.1256287034578,.00012727416567]],zeta:[[.0003142172466014,2.7964219722923,-.002315096098],[904169207946e-16,1.0477061879627,-.00056920638196]]},{mu:282483274392893e-21,al:[-.3735263437471362,1.76932271112347],a:[[.0044871037804314,0,0],[4324367498e-16,1.819645606291,1.7822295777568]],l:[[.0008576433172936,4.3188693178264,.01303413830805],[.0004549582875086,1.4936531751079,.01293892881962],[.0003248939825174,1.8196494533458,1.7822295777568],[-.0003074250079334,4.9377037005911,.01358483286724],[.0001982386144784,1.907986905476,.00305101212869],[.0001834063551804,2.1402853388529,.00145009789338],[-.0001434383188452,5.622214036663,.89111478887838],[-771939140944e-16,4.300272437235,2.6733443704266]],z:[[-.0093589104136341,4.0899396509039,-.01290686414666],[.0002988994545555,5.9097265185595,1.7693227079462],[.000213903639035,2.1256289300016,.00012727418407],[.0001980963564781,2.743516829265,.00067797343009],[.0001210388158965,5.5839943711203,320566149e-13],[837042048393e-16,1.6094538368039,-.90402165808846],[823525166369e-16,1.4461887708689,3.5515522949802]],zeta:[[.0040404917832303,1.0477063169425,-.0005692064054],[.0002200421034564,3.3368857864364,-.00012491307307],[.0001662544744719,2.4134862374711,0],[590282470983e-16,5.9719930968366,-3056160225e-14]]},{mu:282498184184723e-21,al:[.2874089391143348,.878207923589328],a:[[.0071566594572575,0,0],[1393029911e-15,1.1586745884981,2.6733443704266]],l:[[.0002310797886226,2.1402987195942,.00145009784384],[-.0001828635964118,4.3188672736968,.01303413828263],[.0001512378778204,4.9373102372298,.01358483481252],[-.0001163720969778,4.300265986149,2.6733443704266],[-955478069846e-16,1.4936612842567,.01293892879857],[815246854464e-16,5.6222137132535,.89111478887838],[-801219679602e-16,1.2995922951532,1.0034433456729],[-607017260182e-16,.64978769669238,.50172167043264]],z:[[.0014289811307319,2.1256295942739,.00012727413029],[.000771093122676,5.5836330003496,320643411e-13],[.0005925911780766,4.0899396636448,-.01290686414666],[.0002045597496146,5.2713683670372,-.12523544076106],[.0001785118648258,.28743156721063,.8782079244252],[.0001131999784893,1.4462127277818,3.5515522949802],[-65877816921e-15,2.2702423990985,-1.7951364394537],[497058888328e-16,5.9096792204858,1.7693227129285]],zeta:[[.0015932721570848,3.3368862796665,-.00012491307058],[.0008533093128905,2.4133881688166,0],[.0003513347911037,5.9720789850127,-3056101771e-14],[-.0001441929255483,1.0477061764435,-.00056920632124]]},{mu:282492144889909e-21,al:[-.3620341291375704,.376486233433828],a:[[.0125879701715314,0,0],[3595204947e-15,.64965776007116,.50172168165034],[27580210652e-16,1.808423578151,3.1750660413359]],l:[[.0005586040123824,2.1404207189815,.00145009793231],[-.0003805813868176,2.7358844897853,2972965062e-14],[.0002205152863262,.649796525964,.5017216724358],[.0001877895151158,1.8084787604005,3.1750660413359],[766916975242e-16,6.2720114319755,1.3928364636651],[747056855106e-16,1.2995916202344,1.0034433456729]],z:[[.0073755808467977,5.5836071576084,3206509914e-14],[.0002065924169942,5.9209831565786,.37648624194703],[.0001589869764021,.28744006242623,.8782079244252],[-.0001561131605348,2.1257397865089,.00012727441285],[.0001486043380971,1.4462134301023,3.5515522949802],[635073108731e-16,5.9096803285954,1.7693227129285],[599351698525e-16,4.1125517584798,-2.7985797954589],[540660842731e-16,5.5390350845569,.00286834082283],[-489596900866e-16,4.6218149483338,-.62695712529519]],zeta:[[.0038422977898495,2.4133922085557,0],[.0022453891791894,5.9721736773277,-3056125525e-14],[-.0002604479450559,3.3368746306409,-.00012491309972],[33211214323e-15,5.5604137742337,.00290037688507]]}],Rl=class{constructor(t,e,i,s){this.io=t,this.europa=e,this.ganymede=i,this.callisto=s}};_0=class{constructor(t,e,i,s){this.observerBody=t,this.targetBody=e,this.aberration=i,this.observerPos=s}Position(t){this.aberration&&(this.observerPos=si(this.observerBody,t));let e=si(this.targetBody,t);return new fe(e.x-this.observerPos.x,e.y-this.observerPos.y,e.z-this.observerPos.z,t)}};Pl=class{constructor(t,e,i,s,r,a,c,o){this.time=t,this.mag=e,this.phase_angle=i,this.helio_dist=s,this.geo_dist=r,this.gc=a,this.hc=c,this.ring_tilt=o,this.phase_fraction=(1+Math.cos(ct*i))/2}};Il=class{constructor(t,e){this.quarter=t,this.time=e}};Dl=class{constructor(t,e,i){this.pressure=t,this.temperature=e,this.density=i}};x0=class{constructor(t,e,i,s){this.tx=t,this.ty=e,this.ax=i,this.ay=s}};Ll=class{constructor(t,e){this.time=t,this.hor=e}};Nl=class{constructor(t,e,i,s){this.mar_equinox=t,this.jun_solstice=e,this.sep_equinox=i,this.dec_solstice=s}};Ul=class{constructor(t,e,i,s){this.time=t,this.visibility=e,this.elongation=i,this.ecliptic_separation=s}};(function(n){n[n.Pericenter=0]="Pericenter",n[n.Apocenter=1]="Apocenter"})(qi||(qi={}));Ps=class{constructor(t,e,i){this.time=t,this.kind=e,this.dist_au=i,this.dist_km=i*Me}};gv=[["And","Andromeda"],["Ant","Antila"],["Aps","Apus"],["Aql","Aquila"],["Aqr","Aquarius"],["Ara","Ara"],["Ari","Aries"],["Aur","Auriga"],["Boo","Bootes"],["Cae","Caelum"],["Cam","Camelopardis"],["Cap","Capricornus"],["Car","Carina"],["Cas","Cassiopeia"],["Cen","Centaurus"],["Cep","Cepheus"],["Cet","Cetus"],["Cha","Chamaeleon"],["Cir","Circinus"],["CMa","Canis Major"],["CMi","Canis Minor"],["Cnc","Cancer"],["Col","Columba"],["Com","Coma Berenices"],["CrA","Corona Australis"],["CrB","Corona Borealis"],["Crt","Crater"],["Cru","Crux"],["Crv","Corvus"],["CVn","Canes Venatici"],["Cyg","Cygnus"],["Del","Delphinus"],["Dor","Dorado"],["Dra","Draco"],["Equ","Equuleus"],["Eri","Eridanus"],["For","Fornax"],["Gem","Gemini"],["Gru","Grus"],["Her","Hercules"],["Hor","Horologium"],["Hya","Hydra"],["Hyi","Hydrus"],["Ind","Indus"],["Lac","Lacerta"],["Leo","Leo"],["Lep","Lepus"],["Lib","Libra"],["LMi","Leo Minor"],["Lup","Lupus"],["Lyn","Lynx"],["Lyr","Lyra"],["Men","Mensa"],["Mic","Microscopium"],["Mon","Monoceros"],["Mus","Musca"],["Nor","Norma"],["Oct","Octans"],["Oph","Ophiuchus"],["Ori","Orion"],["Pav","Pavo"],["Peg","Pegasus"],["Per","Perseus"],["Phe","Phoenix"],["Pic","Pictor"],["PsA","Pisces Austrinus"],["Psc","Pisces"],["Pup","Puppis"],["Pyx","Pyxis"],["Ret","Reticulum"],["Scl","Sculptor"],["Sco","Scorpius"],["Sct","Scutum"],["Ser","Serpens"],["Sex","Sextans"],["Sge","Sagitta"],["Sgr","Sagittarius"],["Tau","Taurus"],["Tel","Telescopium"],["TrA","Triangulum Australe"],["Tri","Triangulum"],["Tuc","Tucana"],["UMa","Ursa Major"],["UMi","Ursa Minor"],["Vel","Vela"],["Vir","Virgo"],["Vol","Volans"],["Vul","Vulpecula"]],_v=[[83,0,8640,2112],[83,2880,5220,2076],[83,7560,8280,2068],[83,6480,7560,2064],[15,0,2880,2040],[10,3300,3840,1968],[15,0,1800,1920],[10,3840,5220,1920],[83,6300,6480,1920],[33,7260,7560,1920],[15,0,1263,1848],[10,4140,4890,1848],[83,5952,6300,1800],[15,7260,7440,1800],[10,2868,3300,1764],[33,3300,4080,1764],[83,4680,5952,1680],[13,1116,1230,1632],[33,7350,7440,1608],[33,4080,4320,1596],[15,0,120,1584],[83,5040,5640,1584],[15,8490,8640,1584],[33,4320,4860,1536],[33,4860,5190,1512],[15,8340,8490,1512],[10,2196,2520,1488],[33,7200,7350,1476],[15,7393.2,7416,1462],[10,2520,2868,1440],[82,2868,3030,1440],[33,7116,7200,1428],[15,7200,7393.2,1428],[15,8232,8340,1418],[13,0,876,1404],[33,6990,7116,1392],[13,612,687,1380],[13,876,1116,1368],[10,1116,1140,1368],[15,8034,8232,1350],[10,1800,2196,1344],[82,5052,5190,1332],[33,5190,6990,1332],[10,1140,1200,1320],[15,7968,8034,1320],[15,7416,7908,1316],[13,0,612,1296],[50,2196,2340,1296],[82,4350,4860,1272],[33,5490,5670,1272],[15,7908,7968,1266],[10,1200,1800,1260],[13,8232,8400,1260],[33,5670,6120,1236],[62,735,906,1212],[33,6120,6564,1212],[13,0,492,1200],[62,492,600,1200],[50,2340,2448,1200],[13,8400,8640,1200],[82,4860,5052,1164],[13,0,402,1152],[13,8490,8640,1152],[39,6543,6564,1140],[33,6564,6870,1140],[30,6870,6900,1140],[62,600,735,1128],[82,3030,3300,1128],[13,60,312,1104],[82,4320,4350,1080],[50,2448,2652,1068],[30,7887,7908,1056],[30,7875,7887,1050],[30,6900,6984,1044],[82,3300,3660,1008],[82,3660,3882,960],[8,5556,5670,960],[39,5670,5880,960],[50,3330,3450,954],[0,0,906,882],[62,906,924,882],[51,6969,6984,876],[62,1620,1689,864],[30,7824,7875,864],[44,7875,7920,864],[7,2352,2652,852],[50,2652,2790,852],[0,0,720,840],[44,7920,8214,840],[44,8214,8232,828],[0,8232,8460,828],[62,924,978,816],[82,3882,3960,816],[29,4320,4440,816],[50,2790,3330,804],[48,3330,3558,804],[0,258,507,792],[8,5466,5556,792],[0,8460,8550,770],[29,4440,4770,768],[0,8550,8640,752],[29,5025,5052,738],[80,870,978,736],[62,978,1620,736],[7,1620,1710,720],[51,6543,6969,720],[82,3960,4320,696],[30,7080,7530,696],[7,1710,2118,684],[48,3558,3780,684],[29,4770,5025,684],[0,0,24,672],[80,507,600,672],[7,2118,2352,672],[37,2838,2880,672],[30,7530,7824,672],[30,6933,7080,660],[80,690,870,654],[25,5820,5880,648],[8,5430,5466,624],[25,5466,5820,624],[51,6612,6792,624],[48,3870,3960,612],[51,6792,6933,612],[80,600,690,600],[66,258,306,570],[48,3780,3870,564],[87,7650,7710,564],[77,2052,2118,548],[0,24,51,528],[73,5730,5772,528],[37,2118,2238,516],[87,7140,7290,510],[87,6792,6930,506],[0,51,306,504],[87,7290,7404,492],[37,2811,2838,480],[87,7404,7650,468],[87,6930,7140,460],[6,1182,1212,456],[75,6792,6840,444],[59,2052,2076,432],[37,2238,2271,420],[75,6840,7140,388],[77,1788,1920,384],[39,5730,5790,384],[75,7140,7290,378],[77,1662,1788,372],[77,1920,2016,372],[23,4620,4860,360],[39,6210,6570,344],[23,4272,4620,336],[37,2700,2811,324],[39,6030,6210,308],[61,0,51,300],[77,2016,2076,300],[37,2520,2700,300],[61,7602,7680,300],[37,2271,2496,288],[39,6570,6792,288],[31,7515,7578,284],[61,7578,7602,284],[45,4146,4272,264],[59,2247,2271,240],[37,2496,2520,240],[21,2811,2853,240],[61,8580,8640,240],[6,600,1182,238],[31,7251,7308,204],[8,4860,5430,192],[61,8190,8580,180],[21,2853,3330,168],[45,3330,3870,168],[58,6570,6718.4,150],[3,6718.4,6792,150],[31,7500,7515,144],[20,2520,2526,132],[73,6570,6633,108],[39,5790,6030,96],[58,6570,6633,72],[61,7728,7800,66],[66,0,720,48],[73,6690,6792,48],[31,7308,7500,48],[34,7500,7680,48],[61,7680,7728,48],[61,7920,8190,48],[61,7800,7920,42],[20,2526,2592,36],[77,1290,1662,0],[59,1662,1680,0],[20,2592,2910,0],[85,5280,5430,0],[58,6420,6570,0],[16,954,1182,-42],[77,1182,1290,-42],[73,5430,5856,-78],[59,1680,1830,-96],[59,2100,2247,-96],[73,6420,6468,-96],[73,6570,6690,-96],[3,6690,6792,-96],[66,8190,8580,-96],[45,3870,4146,-144],[85,4146,4260,-144],[66,0,120,-168],[66,8580,8640,-168],[85,5130,5280,-192],[58,5730,5856,-192],[3,7200,7392,-216],[4,7680,7872,-216],[58,6180,6468,-240],[54,2100,2910,-264],[35,1770,1830,-264],[59,1830,2100,-264],[41,2910,3012,-264],[74,3450,3870,-264],[85,4260,4620,-264],[58,6330,6360,-280],[3,6792,7200,-288.8],[35,1740,1770,-348],[4,7392,7680,-360],[73,6180,6570,-384],[72,6570,6792,-384],[41,3012,3090,-408],[58,5856,5895,-438],[41,3090,3270,-456],[26,3870,3900,-456],[71,5856,5895,-462],[47,5640,5730,-480],[28,4530,4620,-528],[85,4620,5130,-528],[41,3270,3510,-576],[16,600,954,-585.2],[35,954,1350,-585.2],[26,3900,4260,-588],[28,4260,4530,-588],[47,5130,5370,-588],[58,5856,6030,-590],[16,0,600,-612],[11,7680,7872,-612],[4,7872,8580,-612],[16,8580,8640,-612],[41,3510,3690,-636],[35,1692,1740,-654],[46,1740,2202,-654],[11,7200,7680,-672],[41,3690,3810,-700],[41,4530,5370,-708],[47,5370,5640,-708],[71,5640,5760,-708],[35,1650,1692,-720],[58,6030,6336,-720],[76,6336,6420,-720],[41,3810,3900,-748],[19,2202,2652,-792],[41,4410,4530,-792],[41,3900,4410,-840],[36,1260,1350,-864],[68,3012,3372,-882],[35,1536,1650,-888],[76,6420,6900,-888],[65,7680,8280,-888],[70,8280,8400,-888],[36,1080,1260,-950],[1,3372,3960,-954],[70,0,600,-960],[36,600,1080,-960],[35,1392,1536,-960],[70,8400,8640,-960],[14,5100,5370,-1008],[49,5640,5760,-1008],[71,5760,5911.5,-1008],[9,1740,1800,-1032],[22,1800,2370,-1032],[67,2880,3012,-1032],[35,1230,1392,-1056],[71,5911.5,6420,-1092],[24,6420,6900,-1092],[76,6900,7320,-1092],[53,7320,7680,-1092],[35,1080,1230,-1104],[9,1620,1740,-1116],[49,5520,5640,-1152],[63,0,840,-1156],[35,960,1080,-1176],[40,1470,1536,-1176],[9,1536,1620,-1176],[38,7680,7920,-1200],[67,2160,2880,-1218],[84,2880,2940,-1218],[35,870,960,-1224],[40,1380,1470,-1224],[63,0,660,-1236],[12,2160,2220,-1260],[84,2940,3042,-1272],[40,1260,1380,-1276],[32,1380,1440,-1276],[63,0,570,-1284],[35,780,870,-1296],[64,1620,1800,-1296],[49,5418,5520,-1296],[84,3042,3180,-1308],[12,2220,2340,-1320],[14,4260,4620,-1320],[49,5100,5418,-1320],[56,5418,5520,-1320],[32,1440,1560,-1356],[84,3180,3960,-1356],[14,3960,4050,-1356],[5,6300,6480,-1368],[78,6480,7320,-1368],[38,7920,8400,-1368],[40,1152,1260,-1380],[64,1800,1980,-1380],[12,2340,2460,-1392],[63,0,480,-1404],[35,480,780,-1404],[63,8400,8640,-1404],[32,1560,1650,-1416],[56,5520,5911.5,-1440],[43,7320,7680,-1440],[64,1980,2160,-1464],[18,5460,5520,-1464],[5,5911.5,5970,-1464],[18,5370,5460,-1526],[5,5970,6030,-1526],[64,2160,2460,-1536],[12,2460,3252,-1536],[14,4050,4260,-1536],[27,4260,4620,-1536],[14,4620,5232,-1536],[18,4860,4920,-1560],[5,6030,6060,-1560],[40,780,1152,-1620],[69,1152,1650,-1620],[18,5310,5370,-1620],[5,6060,6300,-1620],[60,6300,6480,-1620],[81,7920,8400,-1620],[32,1650,2370,-1680],[18,4920,5310,-1680],[79,5310,6120,-1680],[81,0,480,-1800],[42,1260,1650,-1800],[86,2370,3252,-1800],[12,3252,4050,-1800],[55,4050,4920,-1800],[60,6480,7680,-1800],[43,7680,8400,-1800],[81,8400,8640,-1800],[81,270,480,-1824],[42,0,1260,-1980],[17,2760,4920,-1980],[2,4920,6480,-1980],[52,1260,2760,-2040],[57,0,8640,-2160]],Fl=class{constructor(t,e,i,s){this.symbol=t,this.name=e,this.ra1875=i,this.dec1875=s}};(function(n){n.Penumbral="penumbral",n.Partial="partial",n.Annular="annular",n.Total="total"})(Pn||(Pn={}));Ol=class{constructor(t,e,i,s,r,a){this.kind=t,this.obscuration=e,this.peak=i,this.sd_penum=s,this.sd_partial=r,this.sd_total=a}},v0=class{constructor(t,e,i,s,r,a,c){this.time=t,this.u=e,this.r=i,this.k=s,this.p=r,this.target=a,this.dir=c}};kl=class{constructor(t,e,i,s,r,a){this.kind=t,this.obscuration=e,this.peak=i,this.distance=s,this.latitude=r,this.longitude=a}};Vl=class{constructor(t,e){this.time=t,this.altitude=e}},Gl=class{constructor(t,e,i,s,r,a,c){this.kind=t,this.obscuration=e,this.partial_begin=i,this.total_begin=s,this.peak=r,this.total_end=a,this.partial_end=c}};Hl=class{constructor(t,e,i,s){this.start=t,this.peak=e,this.finish=i,this.separation=s}};(function(n){n[n.Invalid=0]="Invalid",n[n.Ascending=1]="Ascending",n[n.Descending=-1]="Descending"})(bi||(bi={}));Wl=class{constructor(t,e){this.kind=t,this.time=e}},fm=10;Ga=class{constructor(t,e,i,s){this.ra=t,this.dec=e,this.spin=i,this.north=s}};S0=class n{constructor(t,e,i){let s=Ot(e);this.originBody=t;for(let o of i)if(o.t.tt!==s.tt)throw"Inconsistent times in bodyStates";let r=[],a=n.CalcSolarSystem(s);this.curr=new Xl(s,a,r);let c=this.InternalBodyState(t);for(let o of i){let l=new He(o.x+c.r.x,o.y+c.r.y,o.z+c.r.z),h=new He(o.vx+c.v.x,o.vy+c.v.y,o.vz+c.v.z),u=He.zero();r.push(new za(s.tt,l,h,u))}this.CalcBodyAccelerations(),this.prev=this.Duplicate()}get OriginBody(){return this.originBody}get Time(){return this.curr.time}Update(t){let e=Ot(t),i=e.tt-this.curr.time.tt;if(i===0)this.prev=this.Duplicate();else{this.Swap(),this.curr.time=e,this.curr.gravitators=n.CalcSolarSystem(e);for(let a=0;a<this.curr.bodies.length;++a){let c=this.prev.bodies[a];this.curr.bodies[a].r=Lr(i,c.r,c.v,c.a)}this.CalcBodyAccelerations();for(let a=0;a<this.curr.bodies.length;++a){let c=this.prev.bodies[a],o=this.curr.bodies[a],l=c.a.mean(o.a);o.tt=e.tt,o.r=Lr(i,c.r,c.v,l),o.v=p0(i,c.v,l)}this.CalcBodyAccelerations()}let s=[],r=this.InternalBodyState(this.originBody);for(let a of this.curr.bodies)s.push(new Ie(a.r.x-r.r.x,a.r.y-r.r.y,a.r.z-r.r.z,a.v.x-r.v.x,a.v.y-r.v.y,a.v.z-r.v.z,e));return s}Swap(){let t=this.curr;this.curr=this.prev,this.prev=t}SolarSystemBodyState(t){let e=this.InternalBodyState(t),i=this.InternalBodyState(this.originBody);return Ms(e.sub(i),this.curr.time)}InternalBodyState(t){if(t===F.SSB)return new wi(this.curr.time.tt,He.zero(),He.zero());let e=this.curr.gravitators[t];if(e)return e;throw`Invalid body: ${t}`}static CalcSolarSystem(t){let e={},i=new wi(t.tt,He.zero(),He.zero());e[F.Mercury]=Rn(i,t.tt,F.Mercury,a0),e[F.Venus]=Rn(i,t.tt,F.Venus,o0),e[F.Earth]=Rn(i,t.tt,F.Earth,Fa+Ml),e[F.Mars]=Rn(i,t.tt,F.Mars,c0),e[F.Jupiter]=Rn(i,t.tt,F.Jupiter,Tr),e[F.Saturn]=Rn(i,t.tt,F.Saturn,Er),e[F.Uranus]=Rn(i,t.tt,F.Uranus,Rr),e[F.Neptune]=Rn(i,t.tt,F.Neptune,Cr);for(let s in e)e[s].r.decr(i.r),e[s].v.decr(i.v);return e[F.Sun]=new wi(t.tt,i.r.neg(),i.v.neg()),e}CalcBodyAccelerations(){for(let t of this.curr.bodies)t.a=He.zero(),n.AddAcceleration(t.a,t.r,this.curr.gravitators[F.Sun].r,Ha),n.AddAcceleration(t.a,t.r,this.curr.gravitators[F.Mercury].r,a0),n.AddAcceleration(t.a,t.r,this.curr.gravitators[F.Venus].r,o0),n.AddAcceleration(t.a,t.r,this.curr.gravitators[F.Earth].r,Fa+Ml),n.AddAcceleration(t.a,t.r,this.curr.gravitators[F.Mars].r,c0),n.AddAcceleration(t.a,t.r,this.curr.gravitators[F.Jupiter].r,Tr),n.AddAcceleration(t.a,t.r,this.curr.gravitators[F.Saturn].r,Er),n.AddAcceleration(t.a,t.r,this.curr.gravitators[F.Uranus].r,Rr),n.AddAcceleration(t.a,t.r,this.curr.gravitators[F.Neptune].r,Cr)}static AddAcceleration(t,e,i,s){let r=i.x-e.x,a=i.y-e.y,c=i.z-e.z,o=r*r+a*a+c*c,l=s/(o*Math.sqrt(o));t.x+=r*l,t.y+=a*l,t.z+=c*l}Duplicate(){let t={};for(let i in this.curr.gravitators)t[i]=this.curr.gravitators[i].clone();let e=[];for(let i of this.curr.bodies)e.push(i.clone());return new Xl(this.curr.time,t,e)}},Xl=class{constructor(t,e,i){this.time=t,this.gravitators=e,this.bodies=i}}});var Tm=_1(Ki=>{"use strict";Object.defineProperty(Ki,"__esModule",{value:!0});Ki.AYANAMSA_SYSTEMS=void 0;Ki.getNutationInLongitude=bm;Ki.getAyanamsaBySystem=wm;Ki.getAyanamsa=Kv;var Gn=($a(),v1(gm));Ki.AYANAMSA_SYSTEMS=["Lahiri","Raman","KP","SuryaSiddhanta","TrueChitra","TruePushya","DrikLahiri"];var Ov=23,Bv=-.023,zv=2451545,kv=24405875e-1,Vv=36525,ch=3600,Gv=23*3600+3060+25.532,Hv=5029.0966,Wv=1.11161,Xv={Raman:5206.685,KP:348.669,SuryaSiddhanta:10663.32};function Sm(n){return(n.getTime()/864e5+kv-zv)/Vv}function Am(n){let t=Sm(n);return(Gv+Hv*t+Wv*t*t)/ch}var qv={raDeg:(13+25/60+11.57937/3600)*15,decDeg:-(11+9/60+40.7501/3600),pmRa:-42.35,pmDec:-30.67,siderealLon:180},$v={raDeg:(8+44/60+41.09921/3600)*15,decDeg:18+9/60+15.5034/3600,pmRa:-17.67,pmDec:-229.26,siderealLon:106},kr=Math.PI/180;function Yv(n,t){let e=(0,Gn.MakeTime)(t),i=e.tt/365.25,s=n.decDeg*kr+n.pmDec*i/36e5*kr,r=n.raDeg*kr+n.pmRa*i/36e5/Math.cos(n.decDeg*kr)*kr,a=(0,Gn.BaryState)(Gn.Body.Earth,e),c=Math.cos(s)*Math.cos(r)+a.vx/Gn.C_AUDAY,o=Math.cos(s)*Math.sin(r)+a.vy/Gn.C_AUDAY,l=Math.sin(s)+a.vz/Gn.C_AUDAY,h=(0,Gn.RotateVector)((0,Gn.Rotation_EQJ_ECT)(e),new Gn.Vector(c,o,l,e));return(Math.atan2(h.y,h.x)/kr+360)%360}function Mm(n,t){return((Yv(t,n)-t.siderealLon)%360+360)%360}function bm(n){return(0,Gn.e_tilt)((0,Gn.MakeTime)(n)).dpsi/ch}function Jv(n,t){let e=Am(n);return t==="Lahiri"?e:e-Xv[t]/ch}function wm(n,t="Lahiri"){switch(t){case"TrueChitra":return Mm(n,qv);case"TruePushya":return Mm(n,$v);case"Lahiri":case"Raman":case"KP":case"SuryaSiddhanta":return Jv(n,t)+bm(n);case"DrikLahiri":{let e=Sm(n);return Am(n)+(Ov+Bv*e)/ch}default:throw new Error(`Unknown ayanamsa system '${String(t)}'. Supported: ${Ki.AYANAMSA_SYSTEMS.join(", ")}`)}}function Kv(n){return wm(n,"Lahiri")}});var Hd=0,ou=1,Wd=2;var Sa=1,Xd=2,dr=3,ki=0,rn=1,Qn=2,ms=0,fr=1,cu=2,lu=3,hu=4,qd=5;var gs=100,$d=101,Yd=102,Jd=103,Kd=104,Zd=200,Qd=201,jd=202,tf=203,uu=204,du=205,ef=206,nf=207,sf=208,rf=209,af=210,of=211,cf=212,lf=213,hf=214,Go=0,Ho=1,Wo=2,Zs=3,Xo=4,qo=5,$o=6,Yo=7,fu=0,uf=1,df=2,jn=0,pu=1,mu=2,gu=3,_u=4,xu=5,yu=6,vu=7;var Mu=300,Mi=301,Vi=302,Aa=303,ba=304,Qs=1e3,$n=1001,Jo=1002,Re=1003,vc=1004;var Su=1005;var sn=1006,ff=1007;var _s=1008;var _n=1009,Au=1010,bu=1011,pr=1012,Mc=1013,Bn=1014,En=1015,zn=1016,Sc=1017,Ac=1018,xs=1020,wu=35902,Tu=35899,Eu=1021,Ru=1022,kn=1023,Kn=1026,ti=1027,Cu=1028,bc=1029,Gi=1030,wc=1031;var Tc=1033,wa=33776,Ta=33777,Ea=33778,Ra=33779,Ec=35840,Rc=35841,Cc=35842,Pc=35843,Ic=36196,Dc=37492,Lc=37496,Nc=37488,Uc=37489,Ca=37490,Fc=37491,Oc=37808,Bc=37809,zc=37810,kc=37811,Vc=37812,Gc=37813,Hc=37814,Wc=37815,Xc=37816,qc=37817,$c=37818,Yc=37819,Jc=37820,Kc=37821,Zc=36492,Qc=36494,jc=36495,tl=36283,el=36284,Pa=36285,nl=36286;var na=2300,Ko=2301,zo=2302,jh=2303,tu=2400,eu=2401,nu=2402;var pf=3200;var Pu=0,mf=1,Si="",nn="srgb",ia="srgb-linear",sa="linear",_e="srgb";var ko=7680;var gf=519,_f=512,xf=513,yf=514,Iu=515,vf=516,Mf=517,Du=518,Lu=519,Nu=35044;var Uu="300 es",bn=2e3,ra=2001;function M1(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var S1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(S1.Float16Array=Float16Array);function A1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function js(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Sf(){let n=js("canvas");return n.style.display="block",n}var ud={},tr=null;function aa(...n){let t="THREE."+n.shift();tr?tr("log",t,...n):console.log(t,...n)}function Af(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function $t(...n){n=Af(n);let t="THREE."+n.shift();if(tr)tr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Ht(...n){n=Af(n);let t="THREE."+n.shift();if(tr)tr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Yn(...n){let t=n.join(" ");t in ud||(ud[t]=!0,$t(...n))}function bf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var wf={[Go]:Go,[Wo]:$o,[Xo]:Xo,[Zs]:qo,[Ho]:Ho,[$o]:Wo,[Yo]:Yo,[qo]:Zs},Zn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ch=Math.PI/180,Zo=180/Math.PI;function ys(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]).toLowerCase()}function ce(n,t,e){return Math.max(t,Math.min(e,n))}function b1(n,t){return(n%t+t)%t}function Ph(n,t,e){return(1-e)*n+e*t}function il(n){return Math.pow(2,Math.floor(Math.log2(n)))}function sl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=sl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Ef(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=sl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var ku=class ku{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ku.prototype.isVector2=!0;var Kt=ku,wn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,c){let o=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],p=r[a+1],m=r[a+2],y=r[a+3];if(u!==y||o!==d||l!==p||h!==m){let f=o*d+l*p+h*m+u*y;f<0&&(d=-d,p=-p,m=-m,y=-y,f=-f);let g=1-c;if(f<.9995){let M=Math.acos(f),T=Math.sin(M);g=Math.sin(g*M)/T,c=Math.sin(c*M)/T,o=o*g+d*c,l=l*g+p*c,h=h*g+m*c,u=u*g+y*c}else{o=o*g+d*c,l=l*g+p*c,h=h*g+m*c,u=u*g+y*c;let M=1/Math.sqrt(o*o+l*l+h*h+u*u);o*=M,l*=M,h*=M,u*=M}}t[e]=o,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let c=i[s],o=i[s+1],l=i[s+2],h=i[s+3],u=r[a],d=r[a+1],p=r[a+2],m=r[a+3];return t[e]=c*m+h*u+o*p-l*d,t[e+1]=o*m+h*d+l*u-c*p,t[e+2]=l*m+h*p+c*d-o*u,t[e+3]=h*m-c*u-o*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,c=Math.cos,o=Math.sin,l=c(i/2),h=c(s/2),u=c(r/2),d=o(i/2),p=o(s/2),m=o(r/2);switch(a){case"XYZ":this._x=d*h*u+l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u+d*p*m;break;case"YZX":this._x=d*h*u+l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u-d*p*m;break;case"XZY":this._x=d*h*u-l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u+d*p*m;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],c=e[5],o=e[9],l=e[2],h=e[6],u=e[10],d=i+c+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-o)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(i>c&&i>u){let p=2*Math.sqrt(1+i-c-u);this._w=(h-o)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(c>u){let p=2*Math.sqrt(1+c-i-u);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(o+h)/p}else{let p=2*Math.sqrt(1+u-i-c);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(o+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,c=e._x,o=e._y,l=e._z,h=e._w;return this._x=i*h+a*c+s*l-r*o,this._y=s*h+a*o+r*c-i*l,this._z=r*h+a*l+i*o-s*c,this._w=a*h-i*c-s*o-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,c=this.dot(t);c<0&&(i=-i,s=-s,r=-r,a=-a,c=-c);let o=1-e;if(c<.9995){let l=Math.acos(c),h=Math.sin(l);o=Math.sin(o*l)/h,e=Math.sin(e*l)/h,this._x=this._x*o+i*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+i*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Vu=class Vu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,c=t.z,o=t.w,l=2*(a*s-c*i),h=2*(c*e-r*s),u=2*(r*i-a*e);return this.x=e+o*l+a*u-c*h,this.y=i+o*h+c*l-r*u,this.z=s+o*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,c=e.y,o=e.z;return this.x=s*o-r*c,this.y=r*a-i*o,this.z=i*c-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ih.copy(this).projectOnVector(t),this.sub(Ih)}reflect(t){return this.sub(Ih.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Vu.prototype.isVector3=!0;var G=Vu,Ih=new G,dd=new wn,Gu=class Gu{constructor(t,e,i,s,r,a,c,o,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,c,o,l)}set(t,e,i,s,r,a,c,o,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=c,h[3]=e,h[4]=r,h[5]=o,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],c=i[3],o=i[6],l=i[1],h=i[4],u=i[7],d=i[2],p=i[5],m=i[8],y=s[0],f=s[3],g=s[6],M=s[1],T=s[4],w=s[7],E=s[2],A=s[5],_=s[8];return r[0]=a*y+c*M+o*E,r[3]=a*f+c*T+o*A,r[6]=a*g+c*w+o*_,r[1]=l*y+h*M+u*E,r[4]=l*f+h*T+u*A,r[7]=l*g+h*w+u*_,r[2]=d*y+p*M+m*E,r[5]=d*f+p*T+m*A,r[8]=d*g+p*w+m*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],c=t[5],o=t[6],l=t[7],h=t[8];return e*a*h-e*c*l-i*r*h+i*c*o+s*r*l-s*a*o}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],c=t[5],o=t[6],l=t[7],h=t[8],u=h*a-c*l,d=c*o-h*r,p=l*r-a*o,m=e*u+i*d+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=u*y,t[1]=(s*l-h*i)*y,t[2]=(c*i-s*a)*y,t[3]=d*y,t[4]=(h*e-s*o)*y,t[5]=(s*r-c*e)*y,t[6]=p*y,t[7]=(i*o-l*e)*y,t[8]=(a*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,c){let o=Math.cos(r),l=Math.sin(r);return this.set(i*o,i*l,-i*(o*a+l*c)+a+t,-s*l,s*o,-s*(-l*a+o*c)+c+e,0,0,1),this}scale(t,e){return Yn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dh.makeScale(t,e)),this}rotate(t){return Yn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dh.makeRotation(-t)),this}translate(t,e){return Yn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Gu.prototype.isMatrix3=!0;var Zt=Gu,Dh=new Zt,fd=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pd=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function w1(){let n={enabled:!0,workingColorSpace:ia,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_e&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_e&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Si?sa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ia]:{primaries:t,whitePoint:i,transfer:sa,toXYZ:fd,fromXYZ:pd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:t,whitePoint:i,transfer:_e,toXYZ:fd,fromXYZ:pd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),n}var oe=w1();function _i(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ks(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ds,Qo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ds===void 0&&(Ds=js("canvas")),Ds.width=t.width,Ds.height=t.height;let s=Ds.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ds}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=js("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_i(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(_i(e[i]/255)*255):e[i]=_i(e[i]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},T1=0,er=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:T1++}),this.uuid=ys(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,c=s.length;a<c;a++)s[a].isDataTexture?r.push(Lh(s[a].image)):r.push(Lh(s[a]))}else r=Lh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Lh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Qo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var E1=0,Nh=new G,Je=class n extends Zn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=$n,s=$n,r=sn,a=_s,c=kn,o=_n,l=n.DEFAULT_ANISOTROPY,h=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:E1++}),this.uuid=ys(),this.name="",this.source=new er(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=o,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Nh).x}get height(){return this.source.getSize(Nh).y}get depth(){return this.source.getSize(Nh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qs:t.x=t.x-Math.floor(t.x);break;case $n:t.x=t.x<0?0:1;break;case Jo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qs:t.y=t.y-Math.floor(t.y);break;case $n:t.y=t.y<0?0:1;break;case Jo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=Mu;Je.DEFAULT_ANISOTROPY=1;var Hu=class Hu{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ce(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,o=t.elements,l=o[0],h=o[4],u=o[8],d=o[1],p=o[5],m=o[9],y=o[2],f=o[6],g=o[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(m+f)<.1&&Math.abs(l+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(l+1)/2,w=(p+1)/2,E=(g+1)/2,A=(h+d)/4,_=(u+y)/4,b=(m+f)/4;return T>w&&T>E?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=A/i,r=_/i):w>E?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=A/s,r=b/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=_/r,s=b/r),this.set(i,s,r,e),this}let M=Math.sqrt((f-m)*(f-m)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(f-m)/M,this.y=(u-y)/M,this.z=(d-h)/M,this.w=Math.acos((l+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Hu.prototype.isVector4=!0;var be=Hu,jo=class extends Zn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Je({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let c=this.textures[r],o=c.images?c.images[0]:c.image;o.width=t,o.height=e,o.depth=i,c.isData3DTexture!==!0&&(c.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new er(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends jo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},oa=class extends Je{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var tc=class extends Je{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var yc=class yc{constructor(t,e,i,s,r,a,c,o,l,h,u,d,p,m,y,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,c,o,l,h,u,d,p,m,y,f)}set(t,e,i,s,r,a,c,o,l,h,u,d,p,m,y,f){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=c,g[13]=o,g[2]=l,g[6]=h,g[10]=u,g[14]=d,g[3]=p,g[7]=m,g[11]=y,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yc().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Ls.setFromMatrixColumn(t,0).length(),r=1/Ls.setFromMatrixColumn(t,1).length(),a=1/Ls.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),c=Math.sin(i),o=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*u,m=c*h,y=c*u;e[0]=o*h,e[4]=-o*u,e[8]=l,e[1]=p+m*l,e[5]=d-y*l,e[9]=-c*o,e[2]=y-d*l,e[6]=m+p*l,e[10]=a*o}else if(t.order==="YXZ"){let d=o*h,p=o*u,m=l*h,y=l*u;e[0]=d+y*c,e[4]=m*c-p,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-c,e[2]=p*c-m,e[6]=y+d*c,e[10]=a*o}else if(t.order==="ZXY"){let d=o*h,p=o*u,m=l*h,y=l*u;e[0]=d-y*c,e[4]=-a*u,e[8]=m+p*c,e[1]=p+m*c,e[5]=a*h,e[9]=y-d*c,e[2]=-a*l,e[6]=c,e[10]=a*o}else if(t.order==="ZYX"){let d=a*h,p=a*u,m=c*h,y=c*u;e[0]=o*h,e[4]=m*l-p,e[8]=d*l+y,e[1]=o*u,e[5]=y*l+d,e[9]=p*l-m,e[2]=-l,e[6]=c*o,e[10]=a*o}else if(t.order==="YZX"){let d=a*o,p=a*l,m=c*o,y=c*l;e[0]=o*h,e[4]=y-d*u,e[8]=m*u+p,e[1]=u,e[5]=a*h,e[9]=-c*h,e[2]=-l*h,e[6]=p*u+m,e[10]=d-y*u}else if(t.order==="XZY"){let d=a*o,p=a*l,m=c*o,y=c*l;e[0]=o*h,e[4]=-u,e[8]=l*h,e[1]=d*u+y,e[5]=a*h,e[9]=p*u-m,e[2]=m*u-p,e[6]=c*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(R1,t,C1)}lookAt(t,e,i){let s=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Ii.crossVectors(i,dn),Ii.lengthSq()===0&&(Math.abs(i.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Ii.crossVectors(i,dn)),Ii.normalize(),co.crossVectors(dn,Ii),s[0]=Ii.x,s[4]=co.x,s[8]=dn.x,s[1]=Ii.y,s[5]=co.y,s[9]=dn.y,s[2]=Ii.z,s[6]=co.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],c=i[4],o=i[8],l=i[12],h=i[1],u=i[5],d=i[9],p=i[13],m=i[2],y=i[6],f=i[10],g=i[14],M=i[3],T=i[7],w=i[11],E=i[15],A=s[0],_=s[4],b=s[8],D=s[12],R=s[1],N=s[5],k=s[9],L=s[13],B=s[2],W=s[6],Z=s[10],z=s[14],tt=s[3],q=s[7],$=s[11],ht=s[15];return r[0]=a*A+c*R+o*B+l*tt,r[4]=a*_+c*N+o*W+l*q,r[8]=a*b+c*k+o*Z+l*$,r[12]=a*D+c*L+o*z+l*ht,r[1]=h*A+u*R+d*B+p*tt,r[5]=h*_+u*N+d*W+p*q,r[9]=h*b+u*k+d*Z+p*$,r[13]=h*D+u*L+d*z+p*ht,r[2]=m*A+y*R+f*B+g*tt,r[6]=m*_+y*N+f*W+g*q,r[10]=m*b+y*k+f*Z+g*$,r[14]=m*D+y*L+f*z+g*ht,r[3]=M*A+T*R+w*B+E*tt,r[7]=M*_+T*N+w*W+E*q,r[11]=M*b+T*k+w*Z+E*$,r[15]=M*D+T*L+w*z+E*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],c=t[5],o=t[9],l=t[13],h=t[2],u=t[6],d=t[10],p=t[14],m=t[3],y=t[7],f=t[11],g=t[15],M=o*p-l*d,T=c*p-l*u,w=c*d-o*u,E=a*p-l*h,A=a*d-o*h,_=a*u-c*h;return e*(y*M-f*T+g*w)-i*(m*M-f*E+g*A)+s*(m*T-y*E+g*_)-r*(m*w-y*A+f*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],c=t[9],o=t[2],l=t[6],h=t[10];return e*(a*h-c*l)-i*(r*h-c*o)+s*(r*l-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],c=t[5],o=t[6],l=t[7],h=t[8],u=t[9],d=t[10],p=t[11],m=t[12],y=t[13],f=t[14],g=t[15],M=e*c-i*a,T=e*o-s*a,w=e*l-r*a,E=i*o-s*c,A=i*l-r*c,_=s*l-r*o,b=h*y-u*m,D=h*f-d*m,R=h*g-p*m,N=u*f-d*y,k=u*g-p*y,L=d*g-p*f,B=M*L-T*k+w*N+E*R-A*D+_*b;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/B;return t[0]=(c*L-o*k+l*N)*W,t[1]=(s*k-i*L-r*N)*W,t[2]=(y*_-f*A+g*E)*W,t[3]=(d*A-u*_-p*E)*W,t[4]=(o*R-a*L-l*D)*W,t[5]=(e*L-s*R+r*D)*W,t[6]=(f*w-m*_-g*T)*W,t[7]=(h*_-d*w+p*T)*W,t[8]=(a*k-c*R+l*b)*W,t[9]=(i*R-e*k-r*b)*W,t[10]=(m*A-y*w+g*M)*W,t[11]=(u*w-h*A-p*M)*W,t[12]=(c*D-a*N-o*b)*W,t[13]=(e*N-i*D+s*b)*W,t[14]=(y*T-m*E-f*M)*W,t[15]=(h*E-u*T+d*M)*W,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,c=t.y,o=t.z,l=r*a,h=r*c;return this.set(l*a+i,l*c-s*o,l*o+s*c,0,l*c+s*o,h*c+i,h*o-s*a,0,l*o-s*c,h*o+s*a,r*o*o+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,c=e._z,o=e._w,l=r+r,h=a+a,u=c+c,d=r*l,p=r*h,m=r*u,y=a*h,f=a*u,g=c*u,M=o*l,T=o*h,w=o*u,E=i.x,A=i.y,_=i.z;return s[0]=(1-(y+g))*E,s[1]=(p+w)*E,s[2]=(m-T)*E,s[3]=0,s[4]=(p-w)*A,s[5]=(1-(d+g))*A,s[6]=(f+M)*A,s[7]=0,s[8]=(m+T)*_,s[9]=(f-M)*_,s[10]=(1-(d+y))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Ls.set(s[0],s[1],s[2]).length(),c=Ls.set(s[4],s[5],s[6]).length(),o=Ls.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Nn.copy(this);let l=1/a,h=1/c,u=1/o;return Nn.elements[0]*=l,Nn.elements[1]*=l,Nn.elements[2]*=l,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=u,Nn.elements[9]*=u,Nn.elements[10]*=u,e.setFromRotationMatrix(Nn),i.x=a,i.y=c,i.z=o,this}makePerspective(t,e,i,s,r,a,c=bn,o=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),p=(i+s)/(i-s),m,y;if(o)m=r/(a-r),y=a*r/(a-r);else if(c===bn)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(c===ra)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,c=bn,o=!1){let l=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),p=-(i+s)/(i-s),m,y;if(o)m=1/(a-r),y=a/(a-r);else if(c===bn)m=-2/(a-r),y=-(a+r)/(a-r);else if(c===ra)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};yc.prototype.isMatrix4=!0;var ye=yc,Ls=new G,Nn=new ye,R1=new G(0,0,0),C1=new G(1,1,1),Ii=new G,co=new G,dn=new G,md=new ye,gd=new wn,Ui=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],c=s[8],o=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(c,p),this._z=Math.atan2(o,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(c,p));break;case"XZY":this._z=Math.asin(-ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return md.makeRotationFromQuaternion(t),this.setFromRotationMatrix(md,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gd.setFromEuler(this),this.setFromQuaternion(gd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ui.DEFAULT_ORDER="XYZ";var nr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},P1=0,_d=new G,Ns=new wn,di=new ye,lo=new G,Jr=new G,I1=new G,D1=new wn,xd=new G(1,0,0),yd=new G(0,1,0),vd=new G(0,0,1),Md={type:"added"},L1={type:"removed"},Us={type:"childadded",child:null},Uh={type:"childremoved",child:null},Fh=!0,Oh=!0,Tn=class n extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:P1++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new G,e=new Ui,i=new wn,s=new G(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new Zt}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=Fh,this.matrixWorldAutoUpdate=Oh,this.matrixWorldNeedsUpdate=!1,this.layers=new nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.premultiply(Ns),this}rotateX(t){return this.rotateOnAxis(xd,t)}rotateY(t){return this.rotateOnAxis(yd,t)}rotateZ(t){return this.rotateOnAxis(vd,t)}translateOnAxis(t,e){return _d.copy(t).applyQuaternion(this.quaternion),this.position.add(_d.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xd,t)}translateY(t){return this.translateOnAxis(yd,t)}translateZ(t){return this.translateOnAxis(vd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?lo.copy(t):lo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(Jr,lo,this.up):di.lookAt(lo,Jr,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),Ns.setFromRotationMatrix(di),this.quaternion.premultiply(Ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Md),Us.child=t,this.dispatchEvent(Us),Us.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(L1),Uh.child=t,this.dispatchEvent(Uh),Uh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Md),Us.child=t,this.dispatchEvent(Us),Us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,t,I1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,D1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,c=r.length;a<c;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(c,o){return c[o.uuid]===void 0&&(c[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let o=c.shapes;if(Array.isArray(o))for(let l=0,h=o.length;l<h;l++){let u=o[l];r(t.shapes,u)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let o=0,l=this.material.length;o<l;o++)c.push(r(t.materials,this.material[o]));s.material=c}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let o=this.animations[c];s.animations.push(r(t.animations,o))}}if(e){let c=a(t.geometries),o=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),m=a(t.nodes);c.length>0&&(i.geometries=c),o.length>0&&(i.materials=o),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(c){let o=[];for(let l in c){let h=c[l];delete h.metadata,o.push(h)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Oh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Oh=t}};Tn.DEFAULT_UP=new G(0,1,0);var Jn=class extends Tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},N1={type:"move"},ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,c=this._targetRay,o=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let y of t.hand.values()){let f=e.getJointPose(y,i),g=this._getHandJoint(l,y);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;l.inputState.pinching&&d>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));c!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(N1)))}return c!==null&&(c.visible=s!==null),o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Jn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Rf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},as={h:0,s:0,l:0};function Bh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var he=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=oe.workingColorSpace){if(t=b1(t,1),e=ce(e,0,1),i=ce(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Bh(a,r,t+1/3),this.g=Bh(a,r,t),this.b=Bh(a,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=nn){function i(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],c=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){let i=Rf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=Ks(t.r),this.g=Ks(t.g),this.b=Ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return oe.workingToColorSpace($e.copy(this),t),Math.round(ce($e.r*255,0,255))*65536+Math.round(ce($e.g*255,0,255))*256+Math.round(ce($e.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace($e.copy(this),e);let i=$e.r,s=$e.g,r=$e.b,a=Math.max(i,s,r),c=Math.min(i,s,r),o,l,h=(c+a)/2;if(c===a)o=0,l=0;else{let u=a-c;switch(l=h<=.5?u/(a+c):u/(2-a-c),a){case i:o=(s-r)/u+(s<r?6:0);break;case s:o=(r-i)/u+2;break;case r:o=(i-s)/u+4;break}o/=6}return t.h=o,t.s=l,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=nn){oe.workingToColorSpace($e.copy(this),t);let e=$e.r,i=$e.g,s=$e.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Un),this.setHSL(Un.h+t,Un.s+e,Un.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Un),t.getHSL(as),Un.s===0&&(Un.h=as.h),as.s===0&&(as.h=Un.h);let i=Ph(Un.h,as.h,e),s=Ph(Un.s,as.s,e),r=Ph(Un.l,as.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$e=new he;he.NAMES=Rf;var ca=class extends Tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ui,this.environmentIntensity=1,this.environmentRotation=new Ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fn=new G,fi=new G,zh=new G,pi=new G,Fs=new G,Os=new G,Sd=new G,kh=new G,Vh=new G,Gh=new G,Hh=new be,Wh=new be,Xh=new be,sr=class n{constructor(t=new G,e=new G,i=new G){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Fn.subVectors(t,e),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Fn.subVectors(s,e),fi.subVectors(i,e),zh.subVectors(t,e);let a=Fn.dot(Fn),c=Fn.dot(fi),o=Fn.dot(zh),l=fi.dot(fi),h=fi.dot(zh),u=a*l-c*c;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*o-c*h)*d,m=(a*h-c*o)*d;return r.set(1-p-m,m,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(t,e,i,s,r,a,c,o){return this.getBarycoord(t,e,i,s,pi)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,pi.x),o.addScaledVector(a,pi.y),o.addScaledVector(c,pi.z),o)}static getInterpolatedAttribute(t,e,i,s,r,a){return Hh.setScalar(0),Wh.setScalar(0),Xh.setScalar(0),Hh.fromBufferAttribute(t,e),Wh.fromBufferAttribute(t,i),Xh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Hh,r.x),a.addScaledVector(Wh,r.y),a.addScaledVector(Xh,r.z),a}static isFrontFacing(t,e,i,s){return Fn.subVectors(i,e),fi.subVectors(t,e),Fn.cross(fi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),Fn.cross(fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,c;Fs.subVectors(s,i),Os.subVectors(r,i),kh.subVectors(t,i);let o=Fs.dot(kh),l=Os.dot(kh);if(o<=0&&l<=0)return e.copy(i);Vh.subVectors(t,s);let h=Fs.dot(Vh),u=Os.dot(Vh);if(h>=0&&u<=h)return e.copy(s);let d=o*u-h*l;if(d<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),e.copy(i).addScaledVector(Fs,a);Gh.subVectors(t,r);let p=Fs.dot(Gh),m=Os.dot(Gh);if(m>=0&&p<=m)return e.copy(r);let y=p*l-o*m;if(y<=0&&l>=0&&m<=0)return c=l/(l-m),e.copy(i).addScaledVector(Os,c);let f=h*m-p*u;if(f<=0&&u-h>=0&&p-m>=0)return Sd.subVectors(r,s),c=(u-h)/(u-h+(p-m)),e.copy(s).addScaledVector(Sd,c);let g=1/(f+y+d);return a=y*g,c=d*g,e.copy(i).addScaledVector(Fs,a).addScaledVector(Os,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fi=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,c=r.count;a<c;a++)t.isMesh===!0?t.getVertexPosition(a,On):On.fromBufferAttribute(r,a),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ho.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ho.copy(i.boundingBox)),ho.applyMatrix4(t.matrixWorld),this.union(ho)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Kr),uo.subVectors(this.max,Kr),Bs.subVectors(t.a,Kr),zs.subVectors(t.b,Kr),ks.subVectors(t.c,Kr),!qh(U1,Bs,zs,ks,uo)))return!1;Di.subVectors(zs,Bs),Li.subVectors(ks,zs),os.subVectors(Bs,ks);let e=[0,-Di.z,Di.y,0,-Li.z,Li.y,0,-os.z,os.y,Di.z,0,-Di.x,Li.z,0,-Li.x,os.z,0,-os.x,-Di.y,Di.x,0,-Li.y,Li.x,0,-os.y,os.x,0];return qh(e,Bs,zs,ks,uo)?(fo.crossVectors(Di,Li),e=[fo.x,fo.y,fo.z],qh(e,Bs,zs,ks,uo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},mi=[new G,new G,new G,new G,new G,new G,new G,new G],On=new G,ho=new Fi,Bs=new G,zs=new G,ks=new G,Di=new G,Li=new G,os=new G,Kr=new G,uo=new G,fo=new G,cs=new G,U1=[1,0,0,0,1,0,0,0,1];function qh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){cs.fromArray(n,r);let c=s.x*Math.abs(cs.x)+s.y*Math.abs(cs.y)+s.z*Math.abs(cs.z),o=t.dot(cs),l=e.dot(cs),h=i.dot(cs);if(Math.max(-Math.max(o,l,h),Math.min(o,l,h))>c)return!1}return!0}var Le=new G,po=new Kt,F1=0,cn=class extends Zn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:F1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Nu,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=t!==void 0?sl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)po.fromBufferAttribute(this,e),po.applyMatrix3(t),this.setXY(e,po.x,po.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Tf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ef(t,this.array)}};var la=class extends cn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ha=class extends cn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ke=class extends cn{constructor(t,e,i){super(new Float32Array(t),e,i)}},O1=new Fi,Zr=new G,$h=new G,us=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):O1.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zr.subVectors(t,this.center);let e=Zr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Zr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($h.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zr.copy(t.center).add($h)),this.expandByPoint(Zr.copy(t.center).sub($h))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},B1=0,An=new ye,Yh=new Tn,Vs=new G,fn=new Fi,Qr=new Fi,Xn=new G,mo=new G,go=new G,ln=class n extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:B1++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(M1(t)?ha:la)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,e,i){return An.makeTranslation(t,e,i),this.applyMatrix4(An),this}scale(t,e,i){return An.makeScale(t,e,i),this.applyMatrix4(An),this}lookAt(t){return Yh.lookAt(t),Yh.updateMatrix(),this.applyMatrix4(Yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ke(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(mo.addVectors(this.boundingBox.min,fn.min),go.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(mo),this.boundingBox.expandByPoint(go)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new us);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let i=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let c=e[r];Qr.setFromBufferAttribute(c),this.morphTargetsRelative?(mo.addVectors(fn.min,Qr.min),go.addVectors(fn.max,Qr.max),fn.expandByPoint(mo),fn.expandByPoint(go)):(fn.expandByPoint(Qr.min),fn.expandByPoint(Qr.max))}fn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Xn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Xn));if(e)for(let r=0,a=e.length;r<a;r++){let c=e[r],o=this.morphTargetsRelative;for(let l=0,h=c.count;l<h;l++)Xn.fromBufferAttribute(c,l),o&&(Vs.fromBufferAttribute(t,l),Xn.add(Vs)),s=Math.max(s,i.distanceToSquared(Xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new cn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let c=[],o=[],l=new Uint8Array(i.count);for(let D=0;D<i.count;D++)c[D]=new G,o[D]=new G;let h=new G,u=new G,d=new G,p=new Kt,m=new Kt,y=new Kt,f=new G,g=new G;function M(D,R,N){l[D]=l[R]=l[N]=1,h.fromBufferAttribute(i,D),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,N),p.fromBufferAttribute(r,D),m.fromBufferAttribute(r,R),y.fromBufferAttribute(r,N),u.sub(h),d.sub(h),m.sub(p),y.sub(p);let k=1/(m.x*y.y-y.x*m.y);isFinite(k)&&(f.copy(u).multiplyScalar(y.y).addScaledVector(d,-m.y).multiplyScalar(k),g.copy(d).multiplyScalar(m.x).addScaledVector(u,-y.x).multiplyScalar(k),c[D].add(f),c[R].add(f),c[N].add(f),o[D].add(g),o[R].add(g),o[N].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let D=0,R=T.length;D<R;++D){let N=T[D],k=N.start,L=N.count;for(let B=k,W=Math.min(t.count,k+L);B<W;B+=3)M(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let w=new G,E=new G,A=new G,_=new G;function b(D){A.fromBufferAttribute(s,D),_.copy(A);let R=c[D];w.copy(R),w.sub(A.multiplyScalar(A.dot(R))).normalize(),w.lengthSq()===0&&(Math.abs(_.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(_,w).normalize()),E.crossVectors(_,R);let k=E.dot(o[D])<0?-1:1;a.setXYZW(D,w.x,w.y,w.z,k)}for(let D=0,R=i.count;D<R;++D)l[D]&&b(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new cn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new G,r=new G,a=new G,c=new G,o=new G,l=new G,h=new G,u=new G;if(t)for(let d=0,p=t.count;d<p;d+=3){let m=t.getX(d+0),y=t.getX(d+1),f=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,f),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),c.fromBufferAttribute(i,m),o.fromBufferAttribute(i,y),l.fromBufferAttribute(i,f),c.add(h),o.add(h),l.add(h),i.setXYZ(m,c.x,c.y,c.z),i.setXYZ(y,o.x,o.y,o.z),i.setXYZ(f,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Xn.fromBufferAttribute(t,e),Xn.normalize(),t.setXYZ(e,Xn.x,Xn.y,Xn.z)}toNonIndexed(){function t(c,o){let l=c.array,h=c.itemSize,u=c.normalized,d=new l.constructor(o.length*h),p=0,m=0;for(let y=0,f=o.length;y<f;y++){c.isInterleavedBufferAttribute?p=o[y]*c.data.stride+c.offset:p=o[y]*h;for(let g=0;g<h;g++)d[m++]=l[p++]}return new cn(d,h,u)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let c in s){let o=s[c],l=t(o,i);e.setAttribute(c,l)}let r=this.morphAttributes;for(let c in r){let o=[],l=r[c];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=t(d,i);o.push(p)}e.morphAttributes[c]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let c=0,o=a.length;c<o;c++){let l=a[c];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)o[l]!==void 0&&(t[l]=o[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let o in i){let l=i[o];t.data.attributes[o]=l.toJSON(t.data)}let s={},r=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[o]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let c=this.boundingSphere;return c!==null&&(t.data.boundingSphere=c.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ec=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Nu,this.updateRanges=[],this.version=0,this.uuid=ys()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ad(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ad(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Ad(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ys()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var en=new G,ua=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?sl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){aa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new cn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){aa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Tf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ef(t,this.data.array)}},Jh=new G,z1=new G,k1=new Zt,pn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Jh.subVectors(i,e).cross(z1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Jh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||k1.getNormalMatrix(t),s=this.coplanarPoint(Jh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},V1=0,xi=class extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:V1++}),this.uuid=ys(),this.name="",this.type="Material",this.blending=fr,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uu,this.blendDst=du,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ko,this.stencilZFail=ko,this.stencilZPass=ko,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let c in r){let o=r[c];delete o.metadata,a.push(o)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new he().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new pn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Kt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},rr=class extends xi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new he(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Gs,jr=new G,Hs=new G,Ws=new G,Xs=new Kt,ta=new Kt,Cf=new ye,_o=new G,ea=new G,xo=new G,bd=new Kt,Kh=new Kt,wd=new Kt,da=class extends Tn{constructor(t=new rr){if(super(),this.isSprite=!0,this.type="Sprite",Gs===void 0){Gs=new ln;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ec(e,5);Gs.setIndex([0,1,2,0,2,3]),Gs.setAttribute("position",new ua(i,3,0,!1)),Gs.setAttribute("uv",new ua(i,2,3,!1))}this.geometry=Gs,this.material=t,this.center=new Kt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ht('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hs.setFromMatrixScale(this.matrixWorld),Cf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ws.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hs.multiplyScalar(-Ws.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;yo(_o.set(-.5,-.5,0),Ws,a,Hs,s,r),yo(ea.set(.5,-.5,0),Ws,a,Hs,s,r),yo(xo.set(.5,.5,0),Ws,a,Hs,s,r),bd.set(0,0),Kh.set(1,0),wd.set(1,1);let c=t.ray.intersectTriangle(_o,ea,xo,!1,jr);if(c===null&&(yo(ea.set(-.5,.5,0),Ws,a,Hs,s,r),Kh.set(0,1),c=t.ray.intersectTriangle(_o,xo,ea,!1,jr),c===null))return;let o=t.ray.origin.distanceTo(jr);o<t.near||o>t.far||e.push({distance:o,point:jr.clone(),uv:sr.getInterpolation(jr,_o,ea,xo,bd,Kh,wd,new Kt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function yo(n,t,e,i,s,r){Xs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(ta.x=r*Xs.x-s*Xs.y,ta.y=s*Xs.x+r*Xs.y):ta.copy(Xs),n.copy(t),n.x+=ta.x,n.y+=ta.y,n.applyMatrix4(Cf)}var gi=new G,Zh=new G,vo=new G,Mo=new G,ar=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gi.copy(this.origin).addScaledVector(this.direction,e),gi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Zh.copy(t).add(e).multiplyScalar(.5),vo.copy(e).sub(t).normalize(),Mo.copy(this.origin).sub(Zh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(vo),c=Mo.dot(this.direction),o=-Mo.dot(vo),l=Mo.lengthSq(),h=Math.abs(1-a*a),u,d,p,m;if(h>0)if(u=a*o-c,d=a*c-o,m=r*h,u>=0)if(d>=-m)if(d<=m){let y=1/h;u*=y,d*=y,p=u*(u+a*d+2*c)+d*(a*u+d+2*o)+l}else d=r,u=Math.max(0,-(a*d+c)),p=-u*u+d*(d+2*o)+l;else d=-r,u=Math.max(0,-(a*d+c)),p=-u*u+d*(d+2*o)+l;else d<=-m?(u=Math.max(0,-(-a*r+c)),d=u>0?-r:Math.min(Math.max(-r,-o),r),p=-u*u+d*(d+2*o)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-o),r),p=d*(d+2*o)+l):(u=Math.max(0,-(a*r+c)),d=u>0?r:Math.min(Math.max(-r,-o),r),p=-u*u+d*(d+2*o)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+c)),p=-u*u+d*(d+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Zh).addScaledVector(vo,d),p}intersectSphere(t,e){if(t.radius<0)return null;gi.subVectors(t.center,this.origin);let i=gi.dot(this.direction),s=gi.dot(gi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),c=i-a,o=i+a;return o<0?null:c<0?this.at(o,e):this.at(c,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,c,o,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(c=(t.min.z-d.z)*u,o=(t.max.z-d.z)*u):(c=(t.max.z-d.z)*u,o=(t.min.z-d.z)*u),i>o||c>s)||((c>i||i!==i)&&(i=c),(o<s||s!==s)&&(s=o),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,gi)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,c=this.direction,o=c.x,l=c.y,h=c.z,u=t.x-a.x,d=t.y-a.y,p=t.z-a.z,m=e.x-a.x,y=e.y-a.y,f=e.z-a.z,g=i.x-a.x,M=i.y-a.y,T=i.z-a.z,w=Math.abs(o),E=Math.abs(l),A=Math.abs(h),_,b,D,R,N,k,L,B,W,Z,z,tt;if(w>=E&&w>=A?(D=o,k=u,W=m,tt=g,o>=0?(_=l,b=h,R=d,N=p,L=y,B=f,Z=M,z=T):(_=h,b=l,R=p,N=d,L=f,B=y,Z=T,z=M)):E>=A?(D=l,k=d,W=y,tt=M,l>=0?(_=h,b=o,R=p,N=u,L=f,B=m,Z=T,z=g):(_=o,b=h,R=u,N=p,L=m,B=f,Z=g,z=T)):(D=h,k=p,W=f,tt=T,h>=0?(_=o,b=l,R=u,N=d,L=m,B=y,Z=g,z=M):(_=l,b=o,R=d,N=u,L=y,B=m,Z=M,z=g)),D===0)return null;let q=_/D,$=b/D,ht=1/D,St=R-q*k,jt=N-$*k,Y=L-q*W,gt=B-$*W,bt=Z-q*tt,Ut=z-$*tt,_t=bt*gt-Ut*Y,H=St*Ut-jt*bt,de=Y*jt-gt*St;if(s){if(_t<0||H<0||de<0)return null}else if((_t<0||H<0||de<0)&&(_t>0||H>0||de>0))return null;let kt=_t+H+de;if(kt===0)return null;let Rt=ht*(_t*k+H*W+de*tt);return(kt>0?Rt<0:Rt>0)?null:this.at(Rt/kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},or=class extends xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=fu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Td=new ye,ls=new ar,So=new us,Ed=new G,Ao=new G,bo=new G,wo=new G,Rd=new G,Cd=new G,Pd=new G,To=new Kt,Eo=new Kt,Ro=new Kt,Qh=new be,Co=new be,Id=new G,Po=new G,Fe=class extends Tn{constructor(t=new ln,e=new or){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],c=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){Co.setScalar(0);for(let l=0,h=a.length;l<h;l++){let u=o[l];u!==0&&(Qh.fromBufferAttribute(a[l],e),c?Co.addScaledVector(Qh,u):Co.addScaledVector(Qh.sub(i),u))}i.add(Co)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),So.copy(i.boundingSphere),So.applyMatrix4(r),ls.copy(t.ray).recast(t.near),!(So.containsPoint(ls.origin)===!1&&(ls.intersectSphere(So,Ed)===null||ls.origin.distanceToSquared(Ed)>(t.far-t.near)**2))&&(Td.copy(r).invert(),ls.copy(t.ray).applyMatrix4(Td),!(i.boundingBox!==null&&ls.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ls)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,c=r.index,o=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(c!==null)if(Array.isArray(a))for(let m=0,y=d.length;m<y;m++){let f=d[m],g=a[f.materialIndex],M=Math.max(f.start,p.start),T=Math.min(c.count,Math.min(f.start+f.count,p.start+p.count));for(let w=M,E=T;w<E;w+=3){let A=c.getX(w),_=c.getX(w+1),b=c.getX(w+2);s=Io(this,g,t,i,l,h,u,A,_,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);for(let f=m,g=y;f<g;f+=3){let M=c.getX(f),T=c.getX(f+1),w=c.getX(f+2);s=Io(this,a,t,i,l,h,u,M,T,w),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let m=0,y=d.length;m<y;m++){let f=d[m],g=a[f.materialIndex],M=Math.max(f.start,p.start),T=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let w=M,E=T;w<E;w+=3){let A=w,_=w+1,b=w+2;s=Io(this,g,t,i,l,h,u,A,_,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let f=m,g=y;f<g;f+=3){let M=f,T=f+1,w=f+2;s=Io(this,a,t,i,l,h,u,M,T,w),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function G1(n,t,e,i,s,r,a,c){let o;if(t.side===rn?o=i.intersectTriangle(a,r,s,!0,c):o=i.intersectTriangle(s,r,a,t.side===ki,c),o===null)return null;Po.copy(c),Po.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Po);return l<e.near||l>e.far?null:{distance:l,point:Po.clone(),object:n}}function Io(n,t,e,i,s,r,a,c,o,l){n.getVertexAttribute("position",c,Ao),n.getVertexAttribute("position",o,bo),n.getVertexAttribute("position",l,wo);let h=G1(n,t,e,i,Ao,bo,wo,Id);if(h){let u=new G;sr.getBarycoord(Id,Ao,bo,wo,u),s&&(n.getVertexAttribute("uv",c,To),n.getVertexAttribute("uv",o,Eo),n.getVertexAttribute("uv",l,Ro),h.uv=new Kt().addScaledVector(To,u.x).addScaledVector(Eo,u.y).addScaledVector(Ro,u.z)),r&&(n.getVertexAttribute("uv1",c,To),n.getVertexAttribute("uv1",o,Eo),n.getVertexAttribute("uv1",l,Ro),h.uv1=new Kt().addScaledVector(To,u.x).addScaledVector(Eo,u.y).addScaledVector(Ro,u.z)),a&&(n.getVertexAttribute("normal",c,Rd),n.getVertexAttribute("normal",o,Cd),n.getVertexAttribute("normal",l,Pd),h.normal=new G().addScaledVector(Rd,u.x).addScaledVector(Cd,u.y).addScaledVector(Pd,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:c,b:o,c:l,normal:new G,materialIndex:0};sr.getNormal(Ao,bo,wo,d.normal),h.face=d,h.barycoord=u}return h}var ds=class extends Je{constructor(t=null,e=1,i=1,s,r,a,c,o,l=Re,h=Re,u,d){super(null,a,c,o,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hs=new us,H1=new Kt(.5,.5),Do=new G,fs=class{constructor(t=new pn,e=new pn,i=new pn,s=new pn,r=new pn,a=new pn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let c=this.planes;return c[0].copy(t),c[1].copy(e),c[2].copy(i),c[3].copy(s),c[4].copy(r),c[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=bn,i=!1){let s=this.planes,r=t.elements,a=r[0],c=r[1],o=r[2],l=r[3],h=r[4],u=r[5],d=r[6],p=r[7],m=r[8],y=r[9],f=r[10],g=r[11],M=r[12],T=r[13],w=r[14],E=r[15];if(s[0].setComponents(l-a,p-h,g-m,E-M).normalize(),s[1].setComponents(l+a,p+h,g+m,E+M).normalize(),s[2].setComponents(l+c,p+u,g+y,E+T).normalize(),s[3].setComponents(l-c,p-u,g-y,E-T).normalize(),i)s[4].setComponents(o,d,f,w).normalize(),s[5].setComponents(l-o,p-d,g-f,E-w).normalize();else if(s[4].setComponents(l-o,p-d,g-f,E-w).normalize(),e===bn)s[5].setComponents(l+o,p+d,g+f,E+w).normalize();else if(e===ra)s[5].setComponents(o,d,f,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(t){hs.center.set(0,0,0);let e=H1.distanceTo(t.center);return hs.radius=.7071067811865476+e,hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Do.x=s.normal.x>0?t.max.x:t.min.x,Do.y=s.normal.y>0?t.max.y:t.min.y,Do.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Do)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Dd=new ye,nc=class n{constructor(){this.coordinateSystem=bn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Dd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new fs),i[s].setFromProjectionMatrix(Dd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new fs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var ic=class extends xi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new he(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ld=new ye,iu=new ar,Lo=new us,No=new G,fa=class extends Tn{constructor(t=new ln,e=new ic){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Lo.copy(i.boundingSphere),Lo.applyMatrix4(s),Lo.radius+=r,t.ray.intersectsSphere(Lo)===!1)return;Ld.copy(s).invert(),iu.copy(t.ray).applyMatrix4(Ld);let c=r/s.getMaxScaleOnAxis(),o=c*c,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let m=d,y=p;m<y;m++){let f=l.getX(m);No.fromBufferAttribute(u,f),Nd(No,f,o,s,t,e,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let m=d,y=p;m<y;m++)No.fromBufferAttribute(u,m),Nd(No,m,o,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function Nd(n,t,e,i,s,r,a){let c=iu.distanceSqToPoint(n);if(c<e){let o=new G;iu.closestPointToPoint(n,o),o.applyMatrix4(i);let l=s.ray.origin.distanceTo(o);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(c),point:o,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var pa=class extends Je{constructor(t=[],e=Mi,i,s,r,a,c,o,l,h){super(t,e,i,s,r,a,c,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ma=class extends Je{constructor(t,e,i,s,r,a,c,o,l){super(t,e,i,s,r,a,c,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var yi=class extends Je{constructor(t,e,i=Bn,s,r,a,c=Re,o=Re,l,h=Kn,u=1){if(h!==Kn&&h!==ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,c,o,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new er(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ga=class extends yi{constructor(t,e=Bn,i=Mi,s,r,a=Re,c=Re,o,l=Kn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,c,o,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},_a=class extends Je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},cr=class n extends ln{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let c=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],l=[],h=[],u=[],d=0,p=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(o),this.setAttribute("position",new ke(l,3)),this.setAttribute("normal",new ke(h,3)),this.setAttribute("uv",new ke(u,2));function m(y,f,g,M,T,w,E,A,_,b,D){let R=w/_,N=E/b,k=w/2,L=E/2,B=A/2,W=_+1,Z=b+1,z=0,tt=0,q=new G;for(let $=0;$<Z;$++){let ht=$*N-L;for(let St=0;St<W;St++){let jt=St*R-k;q[y]=jt*M,q[f]=ht*T,q[g]=B,l.push(q.x,q.y,q.z),q[y]=0,q[f]=0,q[g]=A>0?1:-1,h.push(q.x,q.y,q.z),u.push(St/_),u.push(1-$/b),z+=1}}for(let $=0;$<b;$++)for(let ht=0;ht<_;ht++){let St=d+ht+W*$,jt=d+ht+W*($+1),Y=d+(ht+1)+W*($+1),gt=d+(ht+1)+W*$;o.push(St,jt,gt),o.push(jt,Y,gt),tt+=6}c.addGroup(p,tt,D),p+=tt,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var vi=class n extends ln{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,c=Math.floor(i),o=Math.floor(s),l=c+1,h=o+1,u=t/c,d=e/o,p=[],m=[],y=[],f=[];for(let g=0;g<h;g++){let M=g*d-a;for(let T=0;T<l;T++){let w=T*u-r;m.push(w,-M,0),y.push(0,0,1),f.push(T/c),f.push(1-g/o)}}for(let g=0;g<o;g++)for(let M=0;M<c;M++){let T=M+l*g,w=M+l*(g+1),E=M+1+l*(g+1),A=M+1+l*g;p.push(T,w,A),p.push(w,E,A)}this.setIndex(p),this.setAttribute("position",new ke(m,3)),this.setAttribute("normal",new ke(y,3)),this.setAttribute("uv",new ke(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},ps=class n extends ln{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let c=[],o=[],l=[],h=[],u=t,d=(e-t)/s,p=new G,m=new Kt;for(let y=0;y<=s;y++){for(let f=0;f<=i;f++){let g=r+f/i*a;p.x=u*Math.cos(g),p.y=u*Math.sin(g),o.push(p.x,p.y,p.z),l.push(0,0,1),m.x=(p.x/e+1)/2,m.y=(p.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let y=0;y<s;y++){let f=y*(i+1);for(let g=0;g<i;g++){let M=g+f,T=M,w=M+i+1,E=M+i+2,A=M+1;c.push(T,w,A),c.push(w,E,A)}}this.setIndex(c),this.setAttribute("position",new ke(o,3)),this.setAttribute("normal",new ke(l,3)),this.setAttribute("uv",new ke(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var lr=class n extends ln{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:c},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let o=Math.min(a+c,Math.PI),l=0,h=[],u=new G,d=new G,p=[],m=[],y=[],f=[];for(let g=0;g<=i;g++){let M=[],T=g/i,w=a+T*c,E=t*Math.cos(w),A=Math.sqrt(t*t-E*E),_=0;g===0&&a===0?_=.5/e:g===i&&o===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let D=b/e,R=s+D*r;u.x=-A*Math.cos(R),u.y=E,u.z=A*Math.sin(R),m.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),f.push(D+_,1-T),M.push(l++)}h.push(M)}for(let g=0;g<i;g++)for(let M=0;M<e;M++){let T=h[g][M+1],w=h[g][M],E=h[g+1][M],A=h[g+1][M+1];(g!==0||a>0)&&p.push(T,w,A),(g!==i-1||o<Math.PI)&&p.push(w,E,A)}this.setIndex(p),this.setAttribute("position",new ke(m,3)),this.setAttribute("normal",new ke(y,3)),this.setAttribute("uv",new ke(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function vs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Ud(s))s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Ud(s[0])){let r=[];for(let a=0,c=s.length;a<c;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Ze(n){let t={};for(let e=0;e<n.length;e++){let i=vs(n[e]);for(let s in i)t[s]=i[s]}return t}function Ud(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function W1(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Fu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var Pf={clone:vs,merge:Ze},X1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,q1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ke=class extends xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=X1,this.fragmentShader=q1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vs(t.uniforms),this.uniformsGroups=W1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new he().setHex(s.value);break;case"v2":this.uniforms[i].value=new Kt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new G().fromArray(s.value);break;case"v4":this.uniforms[i].value=new be().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Zt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ye().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},sc=class extends Ke{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var rc=class extends xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ac=class extends xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function qs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Uo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Oi=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let c=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===c)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let c=e[1];t<c&&(i=2,r=c);for(let o=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let c=i+a>>>1;t<e[c]?a=c:i=c+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},oc=class extends Oi{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tu,endingEnd:tu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,c=s[r],o=s[a];if(c===void 0)switch(this.getSettings_().endingStart){case eu:r=t,c=2*e-i;break;case nu:r=s.length-2,c=e+s[r]-s[r+1];break;default:r=t,c=i}if(o===void 0)switch(this.getSettings_().endingEnd){case eu:a=t,o=2*i-e;break;case nu:a=1,o=i+s[1]-s[0];break;default:a=t-1,o=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-c),this._weightNext=l/(o-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=t*c,l=o-c,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(i-e)/(s-e),y=m*m,f=y*m,g=-d*f+2*d*y-d*m,M=(1+d)*f+(-1.5-2*d)*y+(-.5+d)*m+1,T=(-1-p)*f+(1.5+p)*y+.5*m,w=p*f-p*y;for(let E=0;E!==c;++E)r[E]=g*a[h+E]+M*a[l+E]+T*a[o+E]+w*a[u+E];return r}},cc=class extends Oi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=t*c,l=o-c,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==c;++d)r[d]=a[l+d]*u+a[o+d]*h;return r}},lc=class extends Oi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},hc=class extends Oi{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=t*c,l=o-c,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-e)/(s-e),y=1-m;for(let f=0;f!==c;++f)r[f]=a[l+f]*y+a[o+f]*m;return r}let d=c*2,p=t-1;for(let m=0;m!==c;++m){let y=a[l+m],f=a[o+m],g=p*d+m*2,M=u[g],T=u[g+1],w=t*d+m*2,E=h[w],A=h[w+1],_=Y1(i,e,M,E,s);r[m]=If(_,y,T,A,f)}return r}};function If(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function $1(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Y1(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let c=If(r,t,e,i,s)-n;if(Math.abs(c)<1e-10)break;let o=$1(r,t,e,i,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-c/o))}return r}var gn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qs(e,this.TimeBufferType),this.values=qs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:qs(t.times,Array),values:qs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Uo(t.settings)&&(i.settings={inTangents:qs(t.settings.inTangents,Array),outTangents:qs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new hc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case na:e=this.InterpolantFactoryMethodDiscrete;break;case Ko:e=this.InterpolantFactoryMethodLinear;break;case zo:e=this.InterpolantFactoryMethodSmooth;break;case jh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return $t("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return na;case this.InterpolantFactoryMethodLinear:return Ko;case this.InterpolantFactoryMethodSmooth:return zo;case this.InterpolantFactoryMethodBezier:return jh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Uo(this.settings)&&(Fd(this.settings.inTangents,t),Fd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Uo(this.settings)&&(Od(this.settings.inTangents,t),Od(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let c=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*c,a*c)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ht("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let c=0;c!==r;c++){let o=i[c];if(typeof o=="number"&&isNaN(o)){Ht("KeyframeTrack: Time is not a valid number.",this,c,o),t=!1;break}if(a!==null&&a>o){Ht("KeyframeTrack: Out of order keys.",this,c,o,a),t=!1;break}a=o}if(s!==void 0&&A1(s))for(let c=0,o=s.length;c!==o;++c){let l=s[c];if(isNaN(l)){Ht("KeyframeTrack: Value is not a valid number.",this,c,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===zo,r=t.length-1,a=1;for(let c=1;c<r;++c){let o=!1,l=t[c],h=t[c+1];if(l!==h&&(c!==1||l!==t[0]))if(s)o=!0;else{let u=c*i,d=u-i,p=u+i;for(let m=0;m!==i;++m){let y=e[u+m];if(y!==e[d+m]||y!==e[p+m]){o=!0;break}}}if(o){if(c!==a){t[a]=t[c];let u=c*i,d=a*i;for(let p=0;p!==i;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let c=r*i,o=a*i,l=0;l!==i;++l)e[o+l]=e[c+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Uo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Fd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Od(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=Ko;var Bi=class extends gn{constructor(t,e,i){super(t,e,i)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=na;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var uc=class extends gn{constructor(t,e,i,s){super(t,e,i,s)}};uc.prototype.ValueTypeName="color";var dc=class extends gn{constructor(t,e,i,s){super(t,e,i,s)}};dc.prototype.ValueTypeName="number";var fc=class extends Oi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=(i-e)/(s-e),l=t*c;for(let h=l+c;l!==h;l+=4)wn.slerpFlat(r,0,a,l-c,a,l,o);return r}},xa=class extends gn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new fc(this.times,this.values,this.getValueSize(),t)}};xa.prototype.ValueTypeName="quaternion";xa.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends gn{constructor(t,e,i){super(t,e,i)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=na;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var pc=class extends gn{constructor(t,e,i,s){super(t,e,i,s)}};pc.prototype.ValueTypeName="vector";var Vo={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(Bd(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!Bd(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Bd(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var mc=class{constructor(t,e,i){let s=this,r=!1,a=0,c=0,o,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){c++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,c),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,c),a===c&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],m=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Df=new mc,hr=class{constructor(t){this.manager=t!==void 0?t:Df,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};hr.DEFAULT_MATERIAL_NAME="__DEFAULT";var $s=new WeakMap,gc=class extends hr{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Vo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=$s.get(a);u===void 0&&(u=[],$s.set(a,u)),u.push({onLoad:e,onError:s})}return a}let c=js("img");function o(){h(),e&&e(this);let u=$s.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}$s.delete(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),Vo.remove(`image:${t}`);let d=$s.get(this)||[];for(let p=0;p<d.length;p++){let m=d[p];m.onError&&m.onError(u)}$s.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){c.removeEventListener("load",o,!1),c.removeEventListener("error",l,!1)}return c.addEventListener("load",o,!1),c.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),Vo.add(`image:${t}`,c),r.manager.itemStart(t),c.fetchPriority=this.priority,c.src=t,c}};var ya=class extends hr{constructor(t){super(t)}load(t,e,i,s){let r=new Je,a=new gc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(c){r.image=c,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}};var Fo=new G,Oo=new wn,qn=new G,va=class extends Tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Fo,Oo,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,Oo,qn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Fo,Oo,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,Oo,qn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ni=new G,zd=new Kt,kd=new Kt,Ye=class extends va{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Zo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ch*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zo*2*Math.atan(Math.tan(Ch*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z)}getViewSize(t,e){return this.getViewBounds(t,zd,kd),e.subVectors(kd,zd)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ch*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/o,e-=a.offsetY*i/l,s*=a.width/o,i*=a.height/l}let c=this.filmOffset;c!==0&&(r+=t*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var _c=class extends va{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,c=s+e,o=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,c-=h*this.view.offsetY,o=c-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,c,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Ys=-90,Js=1,ur=class extends Tn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ye(Ys,Js,t,e);s.layers=this.layers,this.add(s);let r=new Ye(Ys,Js,t,e);r.layers=this.layers,this.add(r);let a=new Ye(Ys,Js,t,e);a.layers=this.layers,this.add(a);let c=new Ye(Ys,Js,t,e);c.layers=this.layers,this.add(c);let o=new Ye(Ys,Js,t,e);o.layers=this.layers,this.add(o);let l=new Ye(Ys,Js,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,c,o]=e;for(let l of e)this.remove(l);if(t===bn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===ra)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,c,o,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},xc=class extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ou="\\[\\]\\.:\\/",J1=new RegExp("["+Ou+"]","g"),Bu="[^"+Ou+"]",K1="[^"+Ou.replace("\\.","")+"]",Z1=/((?:WC+[\/:])*)/.source.replace("WC",Bu),Q1=/(WCOD+)?/.source.replace("WCOD",K1),j1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bu),tg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bu),eg=new RegExp("^"+Z1+Q1+j1+tg+"$"),ng=["material","materials","bones","map"],Bo=["__proto__","constructor","prototype"],su=class{constructor(t,e,i){let s=i||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ae=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(J1,"")}static parseTrackName(t){let e=eg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ng.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let c=r[a];if(c.name===e||c.uuid===e)return c;let o=i(c.children);if(o)return o}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(Bo.includes(i)||Bo.includes(e.objectIndex)||Bo.includes(s)||Bo.includes(r)){Ht("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Ht("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let c=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?c=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ht("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=su;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var PM=new Float32Array(1);var Vd=new ye,Ma=class{constructor(t,e,i=0,s=1/0){this.ray=new ar(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new nr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ht("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Vd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vd),this}intersectObject(t,e=!0,i=[]){return ru(t,this,i,e),i.sort(Gd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)ru(t[s],this,i,e);return i.sort(Gd),i}};function Gd(n,t){return n.distance-t.distance}function ru(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,c=r.length;a<c;a++)ru(r[a],t,e,!0)}}var Wu=class Wu{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Wu.prototype.isMatrix2=!0;var au=Wu;function zu(n,t,e,i){let s=ig(i);switch(e){case Eu:return n*t;case Cu:return n*t/s.components*s.byteLength;case bc:return n*t/s.components*s.byteLength;case Gi:return n*t*2/s.components*s.byteLength;case wc:return n*t*2/s.components*s.byteLength;case Ru:return n*t*3/s.components*s.byteLength;case kn:return n*t*4/s.components*s.byteLength;case Tc:return n*t*4/s.components*s.byteLength;case wa:case Ta:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ea:case Ra:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Rc:case Pc:return Math.max(n,16)*Math.max(t,8)/4;case Ec:case Cc:return Math.max(n,8)*Math.max(t,8)/2;case Ic:case Dc:case Nc:case Uc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Lc:case Ca:case Fc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Oc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Bc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case zc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case kc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Gc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Wc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Xc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case qc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case $c:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Yc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Jc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Kc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Zc:case Qc:case jc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case tl:case el:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Pa:case nl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ig(n){switch(n){case _n:case Au:return{byteLength:1,components:1};case pr:case bu:case zn:return{byteLength:2,components:1};case Sc:case Ac:return{byteLength:2,components:4};case Bn:case Mc:case En:return{byteLength:4,components:1};case wu:case Tu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function tp(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function rg(n){let t=new WeakMap;function e(o,l){let h=o.array,u=o.usage,d=h.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,h,u),o.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,h){let u=l.array,d=l.updateRanges;if(n.bindBuffer(h,o),d.length===0)n.bufferSubData(h,0,u);else{d.sort(s);let p=0;for(let m=1;m<d.length;m++){let y=d[p],f=d[m];f.start<=y.start+y.count+1?y.count=Math.max(y.count,f.start+f.count-y.start):(++p,d[p]=f)}d.length=p+1;for(let m=0,y=d.length;m<y;m++){let f=d[m];n.bufferSubData(h,f.start*u.BYTES_PER_ELEMENT,u,f.start,f.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o,l){return o.start-l.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function c(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,l),h.version=o.version}}return{get:r,remove:a,update:c}}var ag=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,og=`#ifdef USE_ALPHAHASH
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
#endif`,cg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ug=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dg=`#ifdef USE_AOMAP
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
#endif`,fg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pg=`#ifdef USE_BATCHING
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
#endif`,mg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_g=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yg=`#ifdef USE_IRIDESCENCE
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
#endif`,vg=`#ifdef USE_BUMPMAP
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
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cg=`#define PI 3.141592653589793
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
} // validated`,Pg=`vec3 transformedNormal = objectNormal;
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
#endif`,Ig=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ng=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ug="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Og=`#ifdef USE_ENVMAP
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
#endif`,Bg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zg=`#ifdef USE_ENVMAP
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
#endif`,kg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qg=`#ifdef USE_GRADIENTMAP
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
}`,$g=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Zg=`#ifdef USE_ANISOTROPY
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
#endif`,Qg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,t2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,e2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,n2=`PhysicalMaterial material;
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
#endif`,i2=`uniform sampler2D dfgLUT;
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
}`,s2=`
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
#endif`,r2=`#if defined( RE_IndirectDiffuse )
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
#endif`,a2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,o2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,c2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,l2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,d2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,f2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,p2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,m2=`#if defined( USE_POINTS_UV )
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
#endif`,g2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,x2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,y2=`#if defined( USE_MORPHCOLORS )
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
#endif`,v2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M2=`#ifdef USE_MORPHTARGETS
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
#endif`,S2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,b2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,w2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,R2=`#ifdef USE_NORMALMAP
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
#endif`,C2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,P2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,I2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,D2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,L2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,U2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,F2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,O2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,B2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,z2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,k2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,V2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,W2=`float getShadowMask() {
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
}`,X2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,q2=`#ifdef USE_SKINNING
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
#endif`,$2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Y2=`#ifdef USE_SKINNING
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
#endif`,J2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Q2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,j2=`#ifdef USE_TRANSMISSION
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
#endif`,t_=`#ifdef USE_TRANSMISSION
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
#endif`,e_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,r_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,a_=`uniform sampler2D t2D;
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
}`,o_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c_=`uniform float backgroundBlurriness;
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
}`,l_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u_=`#include <common>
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
}`,d_=`#if DEPTH_PACKING == 3200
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
}`,f_=`#define DISTANCE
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
}`,p_=`#define DISTANCE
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
}`,m_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,g_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,__=`uniform float scale;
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
}`,x_=`uniform vec3 diffuse;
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
}`,y_=`#include <common>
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
}`,v_=`uniform vec3 diffuse;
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
}`,M_=`#define LAMBERT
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
}`,S_=`#define LAMBERT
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
}`,A_=`#define MATCAP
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
}`,b_=`#define MATCAP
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
}`,w_=`#define NORMAL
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
}`,T_=`#define NORMAL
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
}`,E_=`#define PHONG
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
}`,R_=`#define PHONG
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
}`,C_=`#define STANDARD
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
}`,P_=`#define STANDARD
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
}`,I_=`#define TOON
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
}`,D_=`#define TOON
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
}`,L_=`uniform float size;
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
}`,N_=`uniform vec3 diffuse;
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
}`,U_=`#include <common>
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
}`,F_=`uniform vec3 color;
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
}`,O_=`uniform float rotation;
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
}`,B_=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:ag,alphahash_pars_fragment:og,alphamap_fragment:cg,alphamap_pars_fragment:lg,alphatest_fragment:hg,alphatest_pars_fragment:ug,aomap_fragment:dg,aomap_pars_fragment:fg,batching_pars_vertex:pg,batching_vertex:mg,begin_vertex:gg,beginnormal_vertex:_g,bsdfs:xg,iridescence_fragment:yg,bumpmap_pars_fragment:vg,clipping_planes_fragment:Mg,clipping_planes_pars_fragment:Sg,clipping_planes_pars_vertex:Ag,clipping_planes_vertex:bg,color_fragment:wg,color_pars_fragment:Tg,color_pars_vertex:Eg,color_vertex:Rg,common:Cg,defaultnormal_vertex:Pg,displacementmap_pars_vertex:Ig,displacementmap_vertex:Dg,emissivemap_fragment:Lg,emissivemap_pars_fragment:Ng,colorspace_fragment:Ug,colorspace_pars_fragment:Fg,envmap_fragment:Og,envmap_common_pars_fragment:Bg,envmap_pars_fragment:zg,envmap_pars_vertex:kg,envmap_physical_pars_fragment:Zg,envmap_vertex:Vg,fog_vertex:Gg,fog_pars_vertex:Hg,fog_fragment:Wg,fog_pars_fragment:Xg,gradientmap_pars_fragment:qg,lightmap_pars_fragment:$g,lights_lambert_fragment:Yg,lights_lambert_pars_fragment:Jg,lights_pars_begin:Kg,lights_toon_fragment:Qg,lights_toon_pars_fragment:jg,lights_phong_fragment:t2,lights_phong_pars_fragment:e2,lights_physical_fragment:n2,lights_physical_pars_fragment:i2,lights_fragment_begin:s2,lights_fragment_maps:r2,lights_fragment_end:a2,lightprobes_pars_fragment:o2,logdepthbuf_fragment:c2,logdepthbuf_pars_fragment:l2,logdepthbuf_pars_vertex:h2,logdepthbuf_vertex:u2,map_fragment:d2,map_pars_fragment:f2,map_particle_fragment:p2,map_particle_pars_fragment:m2,metalnessmap_fragment:g2,metalnessmap_pars_fragment:_2,morphinstance_vertex:x2,morphcolor_vertex:y2,morphnormal_vertex:v2,morphtarget_pars_vertex:M2,morphtarget_vertex:S2,normal_fragment_begin:A2,normal_fragment_maps:b2,normal_pars_fragment:w2,normal_pars_vertex:T2,normal_vertex:E2,normalmap_pars_fragment:R2,clearcoat_normal_fragment_begin:C2,clearcoat_normal_fragment_maps:P2,clearcoat_pars_fragment:I2,iridescence_pars_fragment:D2,opaque_fragment:L2,packing:N2,premultiplied_alpha_fragment:U2,project_vertex:F2,dithering_fragment:O2,dithering_pars_fragment:B2,roughnessmap_fragment:z2,roughnessmap_pars_fragment:k2,shadowmap_pars_fragment:V2,shadowmap_pars_vertex:G2,shadowmap_vertex:H2,shadowmask_pars_fragment:W2,skinbase_vertex:X2,skinning_pars_vertex:q2,skinning_vertex:$2,skinnormal_vertex:Y2,specularmap_fragment:J2,specularmap_pars_fragment:K2,tonemapping_fragment:Z2,tonemapping_pars_fragment:Q2,transmission_fragment:j2,transmission_pars_fragment:t_,uv_pars_fragment:e_,uv_pars_vertex:n_,uv_vertex:i_,worldpos_vertex:s_,background_vert:r_,background_frag:a_,backgroundCube_vert:o_,backgroundCube_frag:c_,cube_vert:l_,cube_frag:h_,depth_vert:u_,depth_frag:d_,distance_vert:f_,distance_frag:p_,equirect_vert:m_,equirect_frag:g_,linedashed_vert:__,linedashed_frag:x_,meshbasic_vert:y_,meshbasic_frag:v_,meshlambert_vert:M_,meshlambert_frag:S_,meshmatcap_vert:A_,meshmatcap_frag:b_,meshnormal_vert:w_,meshnormal_frag:T_,meshphong_vert:E_,meshphong_frag:R_,meshphysical_vert:C_,meshphysical_frag:P_,meshtoon_vert:I_,meshtoon_frag:D_,points_vert:L_,points_frag:N_,shadow_vert:U_,shadow_frag:F_,sprite_vert:O_,sprite_frag:B_},La=class extends mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new pa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cr(5,5,5),r=new Ke({name:"CubemapFromEquirect",uniforms:vs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:rn,blending:ms});r.uniforms.tEquirect.value=e;let a=new Fe(s,r),c=e.minFilter;return e.minFilter===_s&&(e.minFilter=sn),new ur(1,10,this).update(t,a),e.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},ol=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ur(1,10,null),this._boxMesh=new Fe(new cr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Mi||t.mapping===Vi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Lf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function cl(n,t,e){return new La(n,{minFilter:_s,generateMipmaps:t,type:zn,colorSpace:ia,depthBuffer:e})}function gr(n,t,e){return new Ke({name:n,uniforms:t,vertexShader:ne.cube_vert,fragmentShader:e,side:rn,blending:ms,depthTest:!1,depthWrite:!1})}function Lf(n){return gr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Nf(n){return gr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var z_=256,Uf=256,k_=512,$u=class{constructor(t){this._cubeMapGenerator=new ol(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(il(6/r),16),z_),c=Math.min(2*a,Uf),o=2/c,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-o*o/6,0)),.25*l);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=cl(a,!1,!1),i.texture.minFilter=sn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=V_());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/c),d.sourceSize.value=c,d.radius.value=a>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Mi||t.mapping===Vi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(il(s),Uf),k_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=cl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function V_(){return gr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Mt={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},ni={basic:{uniforms:Ze([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:Ze([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new he(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:Ze([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:Ze([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:Ze([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new he(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:Ze([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:Ze([Mt.points,Mt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:Ze([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:Ze([Mt.common,Mt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:Ze([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:Ze([Mt.sprite,Mt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:Ze([Mt.common,Mt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:Ze([Mt.lights,Mt.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};ni.physical={uniforms:Ze([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var rl={r:0,b:0,g:0},G_=new ye,ep=new Zt;ep.set(-1,0,0,0,1,0,0,0,1);function H_(n,t,e,i,s,r){let a=new he(0),c=s===!0?0:1,o,l,h=null,u=0,d=null,p=new WeakMap,m=null;function y(E){let A=E.isScene===!0?E.background:null;if(A&&A.isTexture){let _=A.mapping;(_===Mi||_===Vi||_===Aa||_===ba)&&E.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=f(E):A=t.get(A)}return A}function f(E){let A=E.background,_=p.get(E);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},p.set(E,_));let b=E.backgroundBlurriness;if(_.texture!==A||_.version!==A.pmremVersion||_.blurriness!==b){let D=A.image;if(!(D&&(A.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;m===null&&(m=new $u(n)),_.renderTarget=m.fromTexture(A,b,_.renderTarget),_.texture!==A&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),A.addEventListener("dispose",_.onTextureDispose),_.texture=A),_.version=A.pmremVersion,_.blurriness=b}return _.renderTarget.texture}function g(E){let A=!1,_=y(E);_===null?T(a,c):_&&_.isColor&&(T(_,1),A=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(E,A){let _=y(A);_&&_.isCubeTexture?(l===void 0&&(l=new Fe(new cr(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:vs(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,D,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(G_.makeRotationFromEuler(A.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ep),l.material.toneMapped=oe.getTransfer(_.colorSpace)!==_e,(h!==_||u!==_.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(o===void 0&&(o=new Fe(new vi(2,2),new Ke({name:"BackgroundMaterial",uniforms:vs(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=_,o.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,o.material.toneMapped=oe.getTransfer(_.colorSpace)!==_e,_.matrixAutoUpdate===!0&&_.updateMatrix(),o.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==n.toneMapping)&&(o.material.needsUpdate=!0,h=_,u=_.version,d=n.toneMapping),o.layers.enableAll(),E.unshift(o,o.geometry,o.material,0,0,null))}function T(E,A){E.getRGB(rl,Fu(n)),e.buffers.color.setClear(rl.r,rl.g,rl.b,A,r)}function w(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(E,A=1){a.set(E),c=A,T(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,T(a,c)},render:g,addToRenderList:M,dispose:w}}function W_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function c(N,k,L,B,W){let Z=!1,z=u(N,B,L,k);r!==z&&(r=z,l(r.object)),Z=p(N,B,L,W),Z&&m(N,B,L,W),W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,w(N,k,L,B),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function o(){return n.createVertexArray()}function l(N){return n.bindVertexArray(N)}function h(N){return n.deleteVertexArray(N)}function u(N,k,L,B){let W=B.wireframe===!0,Z=i[k.id];Z===void 0&&(Z={},i[k.id]=Z);let z=N.isInstancedMesh===!0?N.id:0,tt=Z[z];tt===void 0&&(tt={},Z[z]=tt);let q=tt[L.id];q===void 0&&(q={},tt[L.id]=q);let $=q[W];return $===void 0&&($=d(o()),q[W]=$),$}function d(N){let k=[],L=[],B=[];for(let W=0;W<e;W++)k[W]=0,L[W]=0,B[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:L,attributeDivisors:B,object:N,attributes:{},index:null}}function p(N,k,L,B){let W=r.attributes,Z=k.attributes,z=0,tt=L.getAttributes();for(let q in tt)if(tt[q].location>=0){let ht=W[q],St=Z[q];if(St===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(St=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(St=N.instanceColor)),ht===void 0||ht.attribute!==St||St&&ht.data!==St.data)return!0;z++}return r.attributesNum!==z||r.index!==B}function m(N,k,L,B){let W={},Z=k.attributes,z=0,tt=L.getAttributes();for(let q in tt)if(tt[q].location>=0){let ht=Z[q];ht===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(ht=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(ht=N.instanceColor));let St={};St.attribute=ht,ht&&ht.data&&(St.data=ht.data),W[q]=St,z++}r.attributes=W,r.attributesNum=z,r.index=B}function y(){let N=r.newAttributes;for(let k=0,L=N.length;k<L;k++)N[k]=0}function f(N){g(N,0)}function g(N,k){let L=r.newAttributes,B=r.enabledAttributes,W=r.attributeDivisors;L[N]=1,B[N]===0&&(n.enableVertexAttribArray(N),B[N]=1),W[N]!==k&&(n.vertexAttribDivisor(N,k),W[N]=k)}function M(){let N=r.newAttributes,k=r.enabledAttributes;for(let L=0,B=k.length;L<B;L++)k[L]!==N[L]&&(n.disableVertexAttribArray(L),k[L]=0)}function T(N,k,L,B,W,Z,z){z===!0?n.vertexAttribIPointer(N,k,L,W,Z):n.vertexAttribPointer(N,k,L,B,W,Z)}function w(N,k,L,B){y();let W=B.attributes,Z=L.getAttributes(),z=k.defaultAttributeValues;for(let tt in Z){let q=Z[tt];if(q.location>=0){let $=W[tt];if($===void 0&&(tt==="instanceMatrix"&&N.instanceMatrix&&($=N.instanceMatrix),tt==="instanceColor"&&N.instanceColor&&($=N.instanceColor)),$!==void 0){let ht=$.normalized,St=$.itemSize,jt=t.get($);if(jt===void 0)continue;let Y=jt.buffer,gt=jt.type,bt=jt.bytesPerElement,Ut=gt===n.INT||gt===n.UNSIGNED_INT||$.gpuType===Mc;if($.isInterleavedBufferAttribute){let _t=$.data,H=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,de=$.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let kt=0;kt<q.locationSize;kt++)g(q.location+kt,_t.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let kt=0;kt<q.locationSize;kt++)f(q.location+kt);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let kt=0;kt<q.locationSize;kt++)T(q.location+kt,St/q.locationSize,gt,ht,H*bt,(de+St/q.locationSize*kt)*bt,Ut)}else{if($.isInstancedBufferAttribute){for(let _t=0;_t<q.locationSize;_t++)g(q.location+_t,$.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let _t=0;_t<q.locationSize;_t++)f(q.location+_t);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let _t=0;_t<q.locationSize;_t++)T(q.location+_t,St/q.locationSize,gt,ht,St*bt,St/q.locationSize*_t*bt,Ut)}}else if(z!==void 0){let ht=z[tt];if(ht!==void 0)switch(ht.length){case 2:n.vertexAttrib2fv(q.location,ht);break;case 3:n.vertexAttrib3fv(q.location,ht);break;case 4:n.vertexAttrib4fv(q.location,ht);break;default:n.vertexAttrib1fv(q.location,ht)}}}}M()}function E(){D();for(let N in i){let k=i[N];for(let L in k){let B=k[L];for(let W in B){let Z=B[W];for(let z in Z)h(Z[z].object),delete Z[z];delete B[W]}}delete i[N]}}function A(N){if(i[N.id]===void 0)return;let k=i[N.id];for(let L in k){let B=k[L];for(let W in B){let Z=B[W];for(let z in Z)h(Z[z].object),delete Z[z];delete B[W]}}delete i[N.id]}function _(N){for(let k in i){let L=i[k];for(let B in L){let W=L[B];if(W[N.id]===void 0)continue;let Z=W[N.id];for(let z in Z)h(Z[z].object),delete Z[z];delete W[N.id]}}}function b(N){for(let k in i){let L=i[k],B=N.isInstancedMesh===!0?N.id:0,W=L[B];if(W!==void 0){for(let Z in W){let z=W[Z];for(let tt in z)h(z[tt].object),delete z[tt];delete W[Z]}delete L[B],Object.keys(L).length===0&&delete i[k]}}}function D(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:D,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:f,disableUnusedAttributes:M}}function X_(n,t,e){let i;function s(o){i=o}function r(o,l){n.drawArrays(i,o,l),e.update(l,i,1)}function a(o,l,h){h!==0&&(n.drawArraysInstanced(i,o,l,h),e.update(l,i,h))}function c(o,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,o,0,l,0,h);let d=0;for(let p=0;p<h;p++)d+=l[p];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=c}function q_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==kn&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(_){let b=_===zn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==_n&&_!==En&&!b&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function o(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=o(l);h!==l&&($t("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:c,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:f,maxAttributes:g,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:w,maxSamples:E,samples:A}}function $_(n){let t=this,e=null,i=0,s=!1,r=!1,a=new pn,c=new Zt,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let m=u.clippingPlanes,y=u.clipIntersection,f=u.clipShadows,g=n.get(u);if(!s||m===null||m.length===0||r&&!f)r?h(null):l();else{let M=r?0:i,T=M*4,w=g.clippingState||null;o.value=w,w=h(m,d,T,p);for(let E=0;E!==T;++E)w[E]=e[E];g.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function l(){o.value!==e&&(o.value=e,o.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,p,m){let y=u!==null?u.length:0,f=null;if(y!==0){if(f=o.value,m!==!0||f===null){let g=p+y*4,M=d.matrixWorldInverse;c.getNormalMatrix(M),(f===null||f.length<g)&&(f=new Float32Array(g));for(let T=0,w=p;T!==y;++T,w+=4)a.copy(u[T]).applyMatrix4(M,c),a.normal.toArray(f,w),f[w+3]=a.constant}o.value=f,o.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,f}}var Ff=256,Y_=3,J_=20,np=256,ip=16,K_=3,Z_=new G,Q_=new he,ll=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ol(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:c=Z_}=r,o=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=o.autoClear,d=o.autoClearColor,p=o.autoClearDepth,m=o.autoClearStencil,y=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,y===null&&(t.background=o.getClearColor(Q_));let f=new ur(i,s,h);return f.position.copy(c),f.update(o,t),o.autoClear=u,o.autoClearColor=d,o.autoClearDepth=p,o.autoClearStencil=m,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ff,il(t))}_fromTexture(t,e){t.mapping===Mi||t.mapping===Vi?this._setSize(t.image.length===0?Ff:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=cl(t,!1,!1),i=Math.log2(t)-Y_;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=cl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=j_(),this._integrationMaterial=tx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ip);for(let a=0;a<=i;a++){let c=n.lodToRoughness(a,i);if(a>i-K_)r.roughness.value=c,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let o=c>0?Math.log2(e)+.5*Math.log2(6/(np*Math.pow(c,4)))+.5:0;s.roughness.value=c,s.lodBias.value=o,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ex());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function j_(){return gr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${np}u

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
	`)}function tx(){return gr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ip}},`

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
	`)}function ex(){return gr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${J_}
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
	`)}function nx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Aa||p===ba)if(t.has(d)){let m=t.get(d).texture;return c(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let y=new La(m.height);return y.fromEquirectangularTexture(n,d),t.set(d,y),d.addEventListener("dispose",l),c(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,m=p===Aa||p===ba,y=p===Mi||p===Vi;if(m||y){let f=e.get(d),g=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new ll(n)),f=m?i.fromEquirectangular(d,f):i.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,e.set(d,f),f.texture;if(f!==void 0)return f.texture;{let M=d.image;return m&&M&&M.height>0||y&&M&&o(M)?(i===null&&(i=new ll(n)),f=m?i.fromEquirectangular(d):i.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,e.set(d,f),d.addEventListener("dispose",h),f.texture):null}}}return d}function c(d,p){return p===Aa?d.mapping=Mi:p===ba&&(d.mapping=Vi),d}function o(d){let p=0,m=6;for(let y=0;y<m;y++)d[y]!==void 0&&p++;return p===m}function l(d){let p=d.target;p.removeEventListener("dispose",l);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function ix(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Yn("WebGLRenderer: "+i+" extension not supported."),s}}}function sx(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function c(m){o(m.target)}function o(m){m.index!==null&&t.remove(m.index);for(let f in m.attributes)t.remove(m.attributes[f]);m.removeEventListener("dispose",c),delete s[m.id],a.unregister(m);let y=r.get(m);y&&(t.remove(y),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function l(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",c),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(m){let y=m.attributes;for(let f in y)t.update(y[f],n.ARRAY_BUFFER)}function u(m){let y=m.index,f=m.attributes.position,g=0;if(f===void 0)return;let M=y!==null?y.count:f.count-1,T=f.count>=65535?ha:la,w=new T(Math.ceil(M/3)*6,1),E=w.array;if(y!==null){let _=y.array;g=y.version;for(let b=0,D=0;b<M;b+=3){let R=_[b+0],N=_[b+1],k=_[b+2];E[D++]=R,E[D++]=N,E[D++]=N,E[D++]=k,E[D++]=k,E[D++]=R}}else{g=f.version;for(let _=0,b=0;_<M;_+=3){let D=_+0,R=_+1,N=_+2;E[b++]=D,E[b++]=R,E[b++]=R,E[b++]=N,E[b++]=N,E[b++]=D}}w.version=g;let A=r.get(m);A&&t.remove(A),r.set(m,w)}function d(m){let y=r.get(m);if(y){let f=m.index;f!==null&&y.version<f.version&&u(m)}else u(m);return r.get(m)}function p(){for(let m in s){let y=s[m].deref();y!==void 0&&o(y)}}return{get:l,update:h,getWireframeAttribute:d,dispose:p}}function rx(n,t,e){let i;function s(u){i=u}let r,a;function c(u){r=u.type,a=u.bytesPerElement}function o(u,d){n.drawElements(i,d,r,u*a),e.update(d,i,1)}function l(u,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,u*a,p),e.update(d,i,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let y=0;for(let f=0;f<p;f++)y+=d[f];e.update(y,i,1)}this.setMode=s,this.setIndex=c,this.render=o,this.renderInstances=l,this.renderMultiDraw=h}function ax(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,c){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=c*(r/3);break;case n.LINES:e.lines+=c*(r/2);break;case n.LINE_STRIP:e.lines+=c*(r-1);break;case n.LINE_LOOP:e.lines+=c*r;break;case n.POINTS:e.points+=c*r;break;default:Ht("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function ox(n,t,e){let i=new WeakMap,s=new be;function r(a,c,o){let l=a.morphTargetInfluences,h=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(c);if(d===void 0||d.count!==u){let D=function(){_.dispose(),i.delete(c),c.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let p=c.morphAttributes.position!==void 0,m=c.morphAttributes.normal!==void 0,y=c.morphAttributes.color!==void 0,f=c.morphAttributes.position||[],g=c.morphAttributes.normal||[],M=c.morphAttributes.color||[],T=0;p===!0&&(T=1),m===!0&&(T=2),y===!0&&(T=3);let w=c.attributes.position.count*T,E=1;w>t.maxTextureSize&&(E=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let A=new Float32Array(w*E*4*u),_=new oa(A,w,E,u);_.type=En,_.needsUpdate=!0;let b=T*4;for(let R=0;R<u;R++){let N=f[R],k=g[R],L=M[R],B=w*E*4*R;for(let W=0;W<N.count;W++){let Z=W*b;p===!0&&(s.fromBufferAttribute(N,W),A[B+Z+0]=s.x,A[B+Z+1]=s.y,A[B+Z+2]=s.z,A[B+Z+3]=0),m===!0&&(s.fromBufferAttribute(k,W),A[B+Z+4]=s.x,A[B+Z+5]=s.y,A[B+Z+6]=s.z,A[B+Z+7]=0),y===!0&&(s.fromBufferAttribute(L,W),A[B+Z+8]=s.x,A[B+Z+9]=s.y,A[B+Z+10]=s.z,A[B+Z+11]=L.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new Kt(w,E)},i.set(c,d),c.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let y=0;y<l.length;y++)p+=l[y];let m=c.morphTargetsRelative?1:1-p;o.getUniforms().setValue(n,"morphTargetBaseInfluence",m),o.getUniforms().setValue(n,"morphTargetInfluences",l)}o.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),o.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function cx(n,t,e,i,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function c(){r=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:c}}var lx={[pu]:"LINEAR_TONE_MAPPING",[mu]:"REINHARD_TONE_MAPPING",[gu]:"CINEON_TONE_MAPPING",[_u]:"ACES_FILMIC_TONE_MAPPING",[yu]:"AGX_TONE_MAPPING",[vu]:"NEUTRAL_TONE_MAPPING",[xu]:"CUSTOM_TONE_MAPPING"};function hx(n,t,e,i,s,r){let a=new mn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,o=null,l=null,h=new ln;h.setAttribute("position",new ke([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ke([0,2,0,0,2,0],2));let u=new sc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Fe(h,u),p=new _c(-1,1,1,-1,0,1),m=null,y=null,f=!1,g,M=null,T=[],w=!1,E=performance.now();this.setSize=function(A,_){a.setSize(A,_),c!==null&&c.setSize(A,_),o!==null&&o.setSize(A,_);for(let b=0;b<T.length;b++){let D=T[b];D.setSize&&D.setSize(A,_)}},this.setEffects=function(A){T=A,w=T.length>0&&T[0].isRenderPass===!0;let _=a.width,b=a.height;T.length>0&&c===null&&(c=new mn(_,b,{type:zn,depthBuffer:!1,stencilBuffer:!1}),o=new mn(_,b,{type:zn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&T.some(R=>R.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&l===null&&(l=new yi(_,b),r===!0&&(l.format=ti,l.type=xs)),a.dispose(),a.depthTexture=D?l:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let R=0;R<T.length;R++){let N=T[R];N.setSize&&N.setSize(_,b),D&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(l)}},this.begin=function(A,_){if(f||A.toneMapping===jn&&T.length===0)return!1;if(M=_,_!==null){let b=_.width,D=_.height;(a.width!==b||a.height!==D)&&this.setSize(b,D)}return w===!1&&A.setRenderTarget(a),g=A.toneMapping,A.toneMapping=jn,!0},this.hasRenderPass=function(){return w},this.end=function(A){A.toneMapping=g,f=!0;let _=performance.now(),b=(_-E)/1e3;E=_;let D=a,R=c;for(let N=0;N<T.length;N++){let k=T[N];k.enabled!==!1&&(k.render(A,R,D,b),k.needsSwap!==!1&&(D=R,R=R===c?o:c))}if(m!==A.outputColorSpace||y!==A.toneMapping){m=A.outputColorSpace,y=A.toneMapping,u.defines={},oe.getTransfer(m)===_e&&(u.defines.SRGB_TRANSFER="");let N=lx[y];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=D.texture,A.setRenderTarget(M),A.render(d,p),M=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),c!==null&&c.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var sp=new Je,rp=new yi(1,1),ap=new ga(1),op=new oa,cp=new tc,lp=new pa,Of=[],Bf=[],zf=new Float32Array(16),kf=new Float32Array(9),Vf=new Float32Array(4);function _r(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Of[s];if(r===void 0&&(r=new Float32Array(s),Of[s]=r),t!==0){i.toArray(r,0);for(let a=1,c=0;a!==t;++a)c+=e,n[a].toArray(r,c)}return r}function Oe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Be(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ul(n,t){let e=Bf[t];e===void 0&&(e=new Int32Array(t),Bf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function ux(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function dx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;n.uniform2fv(this.addr,t),Be(e,t)}}function fx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;n.uniform3fv(this.addr,t),Be(e,t)}}function px(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;n.uniform4fv(this.addr,t),Be(e,t)}}function mx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,i))return;Vf.set(i),n.uniformMatrix2fv(this.addr,!1,Vf),Be(e,i)}}function gx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,i))return;kf.set(i),n.uniformMatrix3fv(this.addr,!1,kf),Be(e,i)}}function _x(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,i))return;zf.set(i),n.uniformMatrix4fv(this.addr,!1,zf),Be(e,i)}}function xx(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function yx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;n.uniform2iv(this.addr,t),Be(e,t)}}function vx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;n.uniform3iv(this.addr,t),Be(e,t)}}function Mx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;n.uniform4iv(this.addr,t),Be(e,t)}}function Sx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Ax(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;n.uniform2uiv(this.addr,t),Be(e,t)}}function bx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;n.uniform3uiv(this.addr,t),Be(e,t)}}function wx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;n.uniform4uiv(this.addr,t),Be(e,t)}}function dl(n){return n.version===0&&(n.compareFunction=Lu,n.needsUpdate=!0),n}function Tx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=dl(rp):r=sp,e.setTexture2D(t||r,s)}function Ex(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||cp,s)}function Rx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=dl(ap):r=lp,e.setTextureCube(t||r,s)}function Cx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||op,s)}function Px(n){switch(n){case 5126:return ux;case 35664:return dx;case 35665:return fx;case 35666:return px;case 35674:return mx;case 35675:return gx;case 35676:return _x;case 5124:case 35670:return xx;case 35667:case 35671:return yx;case 35668:case 35672:return vx;case 35669:case 35673:return Mx;case 5125:return Sx;case 36294:return Ax;case 36295:return bx;case 36296:return wx;case 35678:case 36198:case 36298:case 36306:case 35682:return Tx;case 35679:case 36299:case 36307:return Ex;case 35680:case 36300:case 36308:case 36293:return Rx;case 36289:case 36303:case 36311:case 36292:return Cx}}function Ix(n,t){n.uniform1fv(this.addr,t)}function Dx(n,t){let e=_r(t,this.size,2);n.uniform2fv(this.addr,e)}function Lx(n,t){let e=_r(t,this.size,3);n.uniform3fv(this.addr,e)}function Nx(n,t){let e=_r(t,this.size,4);n.uniform4fv(this.addr,e)}function Ux(n,t){let e=_r(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Fx(n,t){let e=_r(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Ox(n,t){let e=_r(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Bx(n,t){n.uniform1iv(this.addr,t)}function zx(n,t){n.uniform2iv(this.addr,t)}function kx(n,t){n.uniform3iv(this.addr,t)}function Vx(n,t){n.uniform4iv(this.addr,t)}function Gx(n,t){n.uniform1uiv(this.addr,t)}function Hx(n,t){n.uniform2uiv(this.addr,t)}function Wx(n,t){n.uniform3uiv(this.addr,t)}function Xx(n,t){n.uniform4uiv(this.addr,t)}function qx(n,t,e){let i=this.cache,s=t.length,r=ul(e,s);Oe(i,r)||(n.uniform1iv(this.addr,r),Be(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=dl(rp):a=sp;for(let c=0;c!==s;++c)e.setTexture2D(t[c]||a,r[c])}function $x(n,t,e){let i=this.cache,s=t.length,r=ul(e,s);Oe(i,r)||(n.uniform1iv(this.addr,r),Be(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||cp,r[a])}function Yx(n,t,e){let i=this.cache,s=t.length,r=ul(e,s);Oe(i,r)||(n.uniform1iv(this.addr,r),Be(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=dl(ap):a=lp;for(let c=0;c!==s;++c)e.setTextureCube(t[c]||a,r[c])}function Jx(n,t,e){let i=this.cache,s=t.length,r=ul(e,s);Oe(i,r)||(n.uniform1iv(this.addr,r),Be(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||op,r[a])}function Kx(n){switch(n){case 5126:return Ix;case 35664:return Dx;case 35665:return Lx;case 35666:return Nx;case 35674:return Ux;case 35675:return Fx;case 35676:return Ox;case 5124:case 35670:return Bx;case 35667:case 35671:return zx;case 35668:case 35672:return kx;case 35669:case 35673:return Vx;case 5125:return Gx;case 36294:return Hx;case 36295:return Wx;case 36296:return Xx;case 35678:case 36198:case 36298:case 36306:case 35682:return qx;case 35679:case 36299:case 36307:return $x;case 35680:case 36300:case 36308:case 36293:return Yx;case 36289:case 36303:case 36311:case 36292:return Jx}}var Yu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Px(e.type)}},Ju=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Kx(e.type)}},Ku=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let c=s[r];c.setValue(t,e[c.id],i)}}},Xu=/(\w+)(\])?(\[|\.)?/g;function Gf(n,t){n.seq.push(t),n.map[t.id]=t}function Zx(n,t,e){let i=n.name,s=i.length;for(Xu.lastIndex=0;;){let r=Xu.exec(i),a=Xu.lastIndex,c=r[1],o=r[2]==="]",l=r[3];if(o&&(c=c|0),l===void 0||l==="["&&a+2===s){Gf(e,l===void 0?new Yu(c,n,t):new Ju(c,n,t));break}else{let u=e.map[c];u===void 0&&(u=new Ku(c),Gf(e,u)),e=u}}}var mr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let c=t.getActiveUniform(e,a),o=t.getUniformLocation(e,c.name);Zx(c,o,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let c=e[r],o=i[c.id];o.needsUpdate!==!1&&c.setValue(t,o.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Hf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Qx=37297,jx=0;function t3(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let c=a+1;i.push(`${c===t?">":" "} ${c}: ${e[a]}`)}return i.join(`
`)}var Wf=new Zt;function e3(n){oe._getMatrix(Wf,oe.workingColorSpace,n);let t=`mat3( ${Wf.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(n)){case sa:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Xf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let c=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+t3(n.getShaderSource(t),c)}else return r}function n3(n,t){let e=e3(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var i3={[pu]:"Linear",[mu]:"Reinhard",[gu]:"Cineon",[_u]:"ACESFilmic",[yu]:"AgX",[vu]:"Neutral",[xu]:"Custom"};function s3(n,t){let e=i3[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var al=new G;function r3(){oe.getLuminanceCoefficients(al);let n=al.x.toFixed(4),t=al.y.toFixed(4),e=al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Da).join(`
`)}function o3(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function c3(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,c=1;r.type===n.FLOAT_MAT2&&(c=2),r.type===n.FLOAT_MAT3&&(c=3),r.type===n.FLOAT_MAT4&&(c=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:c}}return e}function Da(n){return n!==""}function qf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function $f(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var l3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zu(n){return n.replace(l3,h3)}function h3(n,t){let e=ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Zu(e)}var u3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yf(n){return n.replace(u3,d3)}function d3(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var f3={[Sa]:"SHADOWMAP_TYPE_PCF",[dr]:"SHADOWMAP_TYPE_VSM"};function p3(n){return f3[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var m3={[Vi]:"ENVMAP_MODE_REFRACTION"};function g3(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":m3[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _3={[fu]:"ENVMAP_BLENDING_MULTIPLY",[uf]:"ENVMAP_BLENDING_MIX",[df]:"ENVMAP_BLENDING_ADD"};function x3(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":_3[n.combine]||"ENVMAP_BLENDING_NONE"}function y3(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,c=e.fragmentShader,o=p3(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=g3(e),u=x3(e),d=a3(e),p=o3(r),m=s.createProgram(),y,f,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Da).join(`
`),y.length>0&&(y+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Da).join(`
`),f.length>0&&(f+=`
`)):(y=[Jf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Da).join(`
`),f=[Jf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==jn?"#define TONE_MAPPING":"",e.toneMapping!==jn?ne.tonemapping_pars_fragment:"",e.toneMapping!==jn?s3("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,n3("linearToOutputTexel",e.outputColorSpace),r3(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Da).join(`
`)),a=Zu(a),a=qf(a,e),a=$f(a,e),c=Zu(c),c=qf(c,e),c=$f(c,e),a=Yf(a),c=Yf(c),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,f=["#define varying in",e.glslVersion===Uu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Uu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=g+y+a,T=g+f+c,w=Hf(s,s.VERTEX_SHADER,M),E=Hf(s,s.FRAGMENT_SHADER,T);s.attachShader(m,w),s.attachShader(m,E),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function A(R){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(m)||"",k=s.getShaderInfoLog(w)||"",L=s.getShaderInfoLog(E)||"",B=N.trim(),W=k.trim(),Z=L.trim(),z=!0,tt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,w,E);else{let q=Xf(s,w,"vertex"),$=Xf(s,E,"fragment");Ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+q+`
`+$)}else B!==""?$t("WebGLProgram: Program Info Log:",B):(W===""||Z==="")&&(tt=!1);tt&&(R.diagnostics={runnable:z,programLog:B,vertexShader:{log:W,prefix:y},fragmentShader:{log:Z,prefix:f}})}s.deleteShader(w),s.deleteShader(E),_=new mr(s,m),b=c3(s,m)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(m,Qx)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=E,this}var v3=0,Qu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ju(t),e.set(t,i)),i}},ju=class{constructor(t){this.id=v3++,this.code=t,this.usedTimes=0}};function M3(n){return n===Gi||n===Ca||n===Pa}function S3(n,t,e,i,s,r){let a=new nr,c=new Qu,o=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return o.add(_),_===0?"uv":`uv${_}`}function m(_,b,D,R,N,k){let L=R.fog,B=N.geometry,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,Z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=t.get(_.envMap||W,Z),tt=d[_.type],q=i.precision;_.precision!==null&&(q=i.getMaxPrecision(_.precision),q!==_.precision&&$t("WebGLProgram.getParameters:",_.precision,"not supported, using",q,"instead."));let $=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ht=$!==void 0?$.length:0,St=0;B.morphAttributes.position!==void 0&&(St=1),B.morphAttributes.normal!==void 0&&(St=2),B.morphAttributes.color!==void 0&&(St=3);let jt,Y,gt,bt;if(tt){let vt=ni[tt];jt=vt.vertexShader,Y=vt.fragmentShader}else{jt=_.vertexShader,Y=_.fragmentShader;let vt=c.getVertexShaderStage(_),ee=c.getFragmentShaderStage(_);c.update(_,vt,ee),gt=vt.id,bt=ee.id}let Ut=n.getRenderTarget(),_t=n.state.buffers.depth.getReversed(),H=N.isInstancedMesh===!0,de=N.isBatchedMesh===!0,kt=!!_.map,Rt=!!_.matcap,Bt=!!z,Dt=Bt&&z.isPMREMTexture===!0,Yt=!!_.aoMap,Qt=!!_.lightMap,Ee=!!_.bumpMap&&_.wireframe===!1,le=!!_.normalMap,at=!!_.displacementMap,K=!!_.emissiveMap,wt=!!_.metalnessMap,Ft=!!_.roughnessMap,Vt=_.anisotropy>0,P=_.clearcoat>0,re=_.diffuseRoughness>0,Jt=_.dispersion>0,Wt=_.retroreflectivity>0,it=_.iridescence>0,ie=_.sheen>0,Tt=_.transmission>0,Et=Vt&&!!_.anisotropyMap,S=P&&!!_.clearcoatMap,x=P&&!!_.clearcoatNormalMap,U=P&&!!_.clearcoatRoughnessMap,nt=re&&!!_.diffuseRoughnessMap,et=it&&!!_.iridescenceMap,ut=it&&!!_.iridescenceThicknessMap,dt=ie&&!!_.sheenColorMap,Q=ie&&!!_.sheenRoughnessMap,j=!!_.specularMap,ft=!!_.specularColorMap,Ct=!!_.specularIntensityMap,C=Tt&&!!_.transmissionMap,J=Tt&&!!_.thicknessMap,st=!!_.gradientMap,lt=!!_.alphaMap,xt=_.alphaTest>0,yt=!!_.alphaHash,Xt=!!_.extensions,rt=jn;_.toneMapped&&(Ut===null||Ut.isXRRenderTarget===!0)&&(rt=n.toneMapping);let te=Dt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Nt={shaderID:tt,shaderType:_.type,shaderName:_.name,vertexShader:jt,fragmentShader:Y,defines:_.defines,customVertexShaderID:gt,customFragmentShaderID:bt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:q,batching:de,batchingColor:de&&N._colorsTexture!==null,instancing:H,instancingColor:H&&N.instanceColor!==null,instancingMorph:H&&N.morphTexture!==null,outputColorSpace:Ut===null?n.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:kt,matcap:Rt,envMap:Bt,envMapMode:Bt&&z.mapping,envMapPMREM:Dt,envMapMaxLod:Dt?te.length-1:null,envMapSize:Dt?te[0].width:null,aoMap:Yt,lightMap:Qt,bumpMap:Ee,normalMap:le,displacementMap:at,emissiveMap:K,normalMapObjectSpace:le&&_.normalMapType===mf,normalMapTangentSpace:le&&_.normalMapType===Pu,packedNormalMap:le&&_.normalMapType===Pu&&M3(_.normalMap.format),metalnessMap:wt,roughnessMap:Ft,anisotropy:Vt,anisotropyMap:Et,clearcoat:P,clearcoatMap:S,clearcoatNormalMap:x,clearcoatRoughnessMap:U,diffuseRoughness:re,diffuseRoughnessMap:nt,dispersion:Jt,retroreflection:Wt,iridescence:it,iridescenceMap:et,iridescenceThicknessMap:ut,sheen:ie,sheenColorMap:dt,sheenRoughnessMap:Q,specularMap:j,specularColorMap:ft,specularIntensityMap:Ct,transmission:Tt,transmissionMap:C,thicknessMap:J,gradientMap:st,opaque:_.transparent===!1&&_.blending===fr&&_.alphaToCoverage===!1,alphaMap:lt,alphaTest:xt,alphaHash:yt,combine:_.combine,mapUv:kt&&p(_.map.channel),aoMapUv:Yt&&p(_.aoMap.channel),lightMapUv:Qt&&p(_.lightMap.channel),bumpMapUv:Ee&&p(_.bumpMap.channel),normalMapUv:le&&p(_.normalMap.channel),displacementMapUv:at&&p(_.displacementMap.channel),emissiveMapUv:K&&p(_.emissiveMap.channel),metalnessMapUv:wt&&p(_.metalnessMap.channel),roughnessMapUv:Ft&&p(_.roughnessMap.channel),anisotropyMapUv:Et&&p(_.anisotropyMap.channel),clearcoatMapUv:S&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:x&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:et&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:Q&&p(_.sheenRoughnessMap.channel),specularMapUv:j&&p(_.specularMap.channel),specularColorMapUv:ft&&p(_.specularColorMap.channel),specularIntensityMapUv:Ct&&p(_.specularIntensityMap.channel),transmissionMapUv:C&&p(_.transmissionMap.channel),thicknessMapUv:J&&p(_.thicknessMap.channel),alphaMapUv:lt&&p(_.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(le||Vt),vertexNormals:!!B.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!B.attributes.uv&&(kt||lt),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||B.attributes.normal===void 0&&le===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_t,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:St,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:rt,decodeVideoTexture:kt&&_.map.isVideoTexture===!0&&oe.getTransfer(_.map.colorSpace)===_e,decodeVideoTextureEmissive:K&&_.emissiveMap.isVideoTexture===!0&&oe.getTransfer(_.emissiveMap.colorSpace)===_e,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Qn,flipSided:_.side===rn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Xt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&_.extensions.multiDraw===!0||de)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Nt.vertexUv1s=o.has(1),Nt.vertexUv2s=o.has(2),Nt.vertexUv3s=o.has(3),o.clear(),Nt}function y(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let D in _.defines)b.push(D),b.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(f(b,_),g(b,_)),b.push(_.customProgramCacheKey),b.join()}function f(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function g(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function M(_){let b=d[_.type],D;if(b){let R=ni[b];D=Pf.clone(R.uniforms)}else D=_.uniforms;return D}function T(_,b){let D=h.get(b);return D!==void 0?++D.usedTimes:(D=new y3(n,b,_,s),l.push(D),h.set(b,D)),D}function w(_){if(--_.usedTimes===0){let b=l.indexOf(_);l[b]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){c.remove(_)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:M,acquireProgram:T,releaseProgram:w,releaseShaderCache:E,programs:l,dispose:A}}function A3(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let c=n.get(a);return c===void 0&&(c={},n.set(a,c)),c}function i(a){n.delete(a)}function s(a,c,o){n.get(a)[c]=o}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function b3(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Kf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Zf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function c(d,p,m,y,f,g){let M=n[t];return M===void 0?(M={id:d.id,object:d,geometry:p,material:m,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:f,group:g},n[t]=M):(M.id=d.id,M.object=d,M.geometry=p,M.material=m,M.materialVariant=a(d),M.groupOrder=y,M.renderOrder=d.renderOrder,M.z=f,M.group=g),t++,M}function o(d,p,m,y,f,g,M){M.reversedDepth===!0&&(f=-f);let T=c(d,p,m,y,f,g);m.transmission>0?i.push(T):m.transparent===!0?s.push(T):e.push(T)}function l(d,p,m,y,f,g){let M=c(d,p,m,y,f,g);m.transmission>0?i.unshift(M):m.transparent===!0?s.unshift(M):e.unshift(M)}function h(d,p){e.length>1&&e.sort(d||b3),i.length>1&&i.sort(p||Kf),s.length>1&&s.sort(p||Kf)}function u(){for(let d=t,p=n.length;d<p;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:u,sort:h}}function w3(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Zf,n.set(i,[a])):s>=r.length?(a=new Zf,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function T3(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new he};break;case"SpotLight":e={position:new G,direction:new G,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new he,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new he,groundColor:new he};break;case"RectAreaLight":e={color:new he,position:new G,halfWidth:new G,halfHeight:new G};break}return n[t.id]=e,e}}}function E3(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var R3=0;function C3(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function P3(n){let t=new T3,e=E3(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new ye,a=new ye;function c(l){let h=0,u=0,d=0,p=0,m=0,y=0,f=0,g=0,M=0,T=0,w=0,E=0,A=0,_=0,b=0,D=0;l.sort(C3);for(let N=0,k=l.length;N<k;N++){let L=l[N],B=L.color,W=L.intensity,Z=L.distance,z=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Gi?z=L.shadow.map.texture:z=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=B.r*W,u+=B.g*W,d+=B.b*W;else if(L.isSunLight){let tt=t.get(L);if(tt.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,$=e.get(L);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[m]=$,i.sunShadowMap[m]=z;let ht=q.getViewportCount();for(let St=0;St<ht;St++)i.sunShadowMatrix[y+St]=q.getMatrix(St),i.sunShadowCascade[y+St]=q._cascadeData[St];y+=ht,m++}i.sun[p]=tt,p++}else if(L.isDirectionalLight){let tt=t.get(L);if(tt.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,$=e.get(L);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize=q.mapSize,i.directionalShadow[f]=$,i.directionalShadowMap[f]=z,i.directionalShadowMatrix[f]=L.shadow.matrix,E++}i.directional[f]=tt,f++}else if(L.isSpotLight){let tt=t.get(L);tt.position.setFromMatrixPosition(L.matrixWorld),tt.color.copy(B).multiplyScalar(W),tt.distance=Z,tt.coneCos=Math.cos(L.angle),tt.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),tt.decay=L.decay,i.spot[M]=tt;let q=L.shadow;if(L.map&&(i.spotLightMap[b]=L.map,b++,q.updateMatrices(L),L.castShadow&&D++),i.spotLightMatrix[M]=q.matrix,L.castShadow){let $=e.get(L);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize=q.mapSize,i.spotShadow[M]=$,i.spotShadowMap[M]=z,_++}M++}else if(L.isRectAreaLight){let tt=t.get(L);tt.color.copy(B).multiplyScalar(W),tt.halfWidth.set(L.width*.5,0,0),tt.halfHeight.set(0,L.height*.5,0),i.rectArea[T]=tt,T++}else if(L.isPointLight){let tt=t.get(L);if(tt.color.copy(L.color).multiplyScalar(L.intensity),tt.distance=L.distance,tt.decay=L.decay,L.castShadow){let q=L.shadow,$=e.get(L);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize=q.mapSize,$.shadowCameraNear=q.camera.near,$.shadowCameraFar=q.camera.far,i.pointShadow[g]=$,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=L.shadow.matrix,A++}i.point[g]=tt,g++}else if(L.isHemisphereLight){let tt=t.get(L);tt.skyColor.copy(L.color).multiplyScalar(W),tt.groundColor.copy(L.groundColor).multiplyScalar(W),i.hemi[w]=tt,w++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Mt.LTC_FLOAT_1,i.rectAreaLTC2=Mt.LTC_FLOAT_2):(i.rectAreaLTC1=Mt.LTC_HALF_1,i.rectAreaLTC2=Mt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;(R.sunLength!==p||R.directionalLength!==f||R.pointLength!==g||R.spotLength!==M||R.rectAreaLength!==T||R.hemiLength!==w||R.numSunShadows!==m||R.numDirectionalShadows!==E||R.numPointShadows!==A||R.numSpotShadows!==_||R.numSpotMaps!==b)&&(i.sun.length=p,i.directional.length=f,i.spot.length=M,i.rectArea.length=T,i.point.length=g,i.hemi.length=w,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+b-D,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=D,R.sunLength=p,R.directionalLength=f,R.pointLength=g,R.spotLength=M,R.rectAreaLength=T,R.hemiLength=w,R.numSunShadows=m,R.numDirectionalShadows=E,R.numPointShadows=A,R.numSpotShadows=_,R.numSpotMaps=b,i.version=R3++)}function o(l,h){let u=0,d=0,p=0,m=0,y=0,f=0,g=h.matrixWorldInverse;for(let M=0,T=l.length;M<T;M++){let w=l[M];if(w.isSunLight){let E=i.sun[u];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(g),u++}else if(w.isDirectionalLight){let E=i.directional[d];E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),d++}else if(w.isSpotLight){let E=i.spot[m];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),m++}else if(w.isRectAreaLight){let E=i.rectArea[y];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(w.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(w.width*.5,0,0),E.halfHeight.set(0,w.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),y++}else if(w.isPointLight){let E=i.point[p];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(g),p++}else if(w.isHemisphereLight){let E=i.hemi[f];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(g),f++}}}return{setup:c,setupView:o,state:i}}function Qf(n){let t=new P3(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function c(u){i.push(u)}function o(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:c}}function I3(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),c;return a===void 0?(c=new Qf(n),t.set(s,[c])):r>=a.length?(c=new Qf(n),a.push(c)):c=a[r],c}function i(){t=new WeakMap}return{get:e,dispose:i}}var D3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L3=`uniform sampler2D shadow_pass;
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
}`,N3=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],U3=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],jf=new ye,Ia=new G,qu=new G;function F3(n,t,e){let i=new fs,s=new Kt,r=new Kt,a=new be,c=new rc,o=new ac,l={},h=e.maxTextureSize,u={[ki]:rn,[rn]:ki,[Qn]:Qn},d=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:D3,fragmentShader:L3}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new ln;m.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Fe(m,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sa;let g=this.type;this.render=function(A,_,b){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;this.type===Xd&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Sa);let D=n.getRenderTarget(),R=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),k=n.state;k.setBlending(ms),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let L=g!==this.type;L&&_.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(W=>W.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,W=A.length;B<W;B++){let Z=A[B],z=Z.shadow;if(z===void 0){$t("WebGLShadowMap:",Z,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let tt=z.getFrameExtents();s.multiply(tt),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,z.mapSize.y=r.y));let q=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=q,z.map===null||L===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===dr){if(Z.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new mn(s.x,s.y,{format:Gi,type:zn,minFilter:sn,magFilter:sn,generateMipmaps:!1}),z.map.texture.name=Z.name+".shadowMap",z.map.depthTexture=new yi(s.x,s.y,En),z.map.depthTexture.name=Z.name+".shadowMapDepth",z.map.depthTexture.format=Kn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Re,z.map.depthTexture.magFilter=Re}else Z.isPointLight?(z.map=new La(s.x),z.map.depthTexture=new ga(s.x,Bn)):(z.map=new mn(s.x,s.y),z.map.depthTexture=new yi(s.x,s.y,Bn)),z.map.depthTexture.name=Z.name+".shadowMap",z.map.depthTexture.format=Kn,this.type===Sa?(z.map.depthTexture.compareFunction=q?Du:Iu,z.map.depthTexture.minFilter=sn,z.map.depthTexture.magFilter=sn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Re,z.map.depthTexture.magFilter=Re);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let $=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();Z.isPointLight!==!0&&z.updateMatrices(Z,b);let ht=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:b.layers;for(let St=0;St<$;St++){let jt=z.getCamera(St);if(Z.isPointLight){let Y=z.camera,gt=z.matrix,bt=Z.distance||Y.far;bt!==Y.far&&(Y.far=bt,Y.updateProjectionMatrix()),Ia.setFromMatrixPosition(Z.matrixWorld),Y.position.copy(Ia),qu.copy(Y.position),qu.add(N3[St]),Y.up.copy(U3[St]),Y.lookAt(qu),Y.updateMatrixWorld(),gt.makeTranslation(-Ia.x,-Ia.y,-Ia.z),jf.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),z._frustum.setFromProjectionMatrix(jf,Y.coordinateSystem,Y.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,St),n.clear();else{St===0&&(n.setRenderTarget(z.map),n.clear());let Y=z.getViewport(St);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),k.viewport(a)}i=z.getFrustum(St),w(_,b,jt,Z,ht,this.type)}z.isPointLightShadow!==!0&&this.type===dr&&M(z,b),z.needsUpdate=!1}g=this.type,f.needsUpdate=!1,n.setRenderTarget(D,R,N)};function M(A,_){let b=t.update(y);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new mn(s.x,s.y,{format:Gi,type:zn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(_,null,b,d,y,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(_,null,b,p,y,null)}function T(A,_,b,D){let R=null,N=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(N!==void 0)R=N;else if(R=b.isPointLight===!0?o:c,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let k=R.uuid,L=_.uuid,B=l[k];B===void 0&&(B={},l[k]=B);let W=B[L];W===void 0&&(W=R.clone(),B[L]=W,_.addEventListener("dispose",E)),R=W}if(R.visible=_.visible,R.wireframe=_.wireframe,D===dr?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:u[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let k=n.properties.get(R);k.light=b}return R}function w(A,_,b,D,R,N){if(A.visible===!1)return;if(A.layers.test(R)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&N===dr)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);let B=t.update(A),W=A.material;if(Array.isArray(W)){let Z=B.groups;for(let z=0,tt=Z.length;z<tt;z++){let q=Z[z],$=W[q.materialIndex];if($&&$.visible){let ht=T(A,$,D,N);A.onBeforeShadow(n,A,_,b,B,ht,q),n.renderBufferDirect(b,null,B,ht,A,q),A.onAfterShadow(n,A,_,b,B,ht,q)}}}else if(W.visible){let Z=T(A,W,D,N);A.onBeforeShadow(n,A,_,b,B,Z,null),n.renderBufferDirect(b,null,B,Z,A,null),A.onAfterShadow(n,A,_,b,B,Z,null)}}let L=A.children;for(let B=0,W=L.length;B<W;B++)w(L[B],_,b,D,R,N)}function E(A){A.target.removeEventListener("dispose",E);for(let b in l){let D=l[b],R=A.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function O3(n,t){function e(){let C=!1,J=new be,st=null,lt=new be(0,0,0,0);return{setMask:function(xt){st!==xt&&!C&&(n.colorMask(xt,xt,xt,xt),st=xt)},setLocked:function(xt){C=xt},setClear:function(xt,yt,Xt,rt,te){te===!0&&(xt*=rt,yt*=rt,Xt*=rt),J.set(xt,yt,Xt,rt),lt.equals(J)===!1&&(n.clearColor(xt,yt,Xt,rt),lt.copy(J))},reset:function(){C=!1,st=null,lt.set(-1,0,0,0)}}}function i(){let C=!1,J=!1,st=null,lt=null,xt=null;return{setReversed:function(yt){if(J!==yt){let Xt=t.get("EXT_clip_control");yt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),J=yt;let rt=xt;xt=null,this.setClear(rt)}},getReversed:function(){return J},setTest:function(yt){yt?_t(n.DEPTH_TEST):H(n.DEPTH_TEST)},setMask:function(yt){st!==yt&&!C&&(n.depthMask(yt),st=yt)},setFunc:function(yt){if(J&&(yt=wf[yt]),lt!==yt){switch(yt){case Go:n.depthFunc(n.NEVER);break;case Ho:n.depthFunc(n.ALWAYS);break;case Wo:n.depthFunc(n.LESS);break;case Zs:n.depthFunc(n.LEQUAL);break;case Xo:n.depthFunc(n.EQUAL);break;case qo:n.depthFunc(n.GEQUAL);break;case $o:n.depthFunc(n.GREATER);break;case Yo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}lt=yt}},setLocked:function(yt){C=yt},setClear:function(yt){xt!==yt&&(xt=yt,J&&(yt=1-yt),n.clearDepth(yt))},reset:function(){C=!1,st=null,lt=null,xt=null,J=!1}}}function s(){let C=!1,J=null,st=null,lt=null,xt=null,yt=null,Xt=null,rt=null,te=null;return{setTest:function(Nt){C||(Nt?_t(n.STENCIL_TEST):H(n.STENCIL_TEST))},setMask:function(Nt){J!==Nt&&!C&&(n.stencilMask(Nt),J=Nt)},setFunc:function(Nt,vt,ee){(st!==Nt||lt!==vt||xt!==ee)&&(n.stencilFunc(Nt,vt,ee),st=Nt,lt=vt,xt=ee)},setOp:function(Nt,vt,ee){(yt!==Nt||Xt!==vt||rt!==ee)&&(n.stencilOp(Nt,vt,ee),yt=Nt,Xt=vt,rt=ee)},setLocked:function(Nt){C=Nt},setClear:function(Nt){te!==Nt&&(n.clearStencil(Nt),te=Nt)},reset:function(){C=!1,J=null,st=null,lt=null,xt=null,yt=null,Xt=null,rt=null,te=null}}}let r=new e,a=new i,c=new s,o={},l=new WeakMap,h={},u={},d={},p=new WeakMap,m=[],y=null,f=!1,g=null,M=null,T=null,w=null,E=null,A=null,_=null,b=new he(0,0,0),D=0,R=!1,N=null,k=null,L=null,B=null,W=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,tt=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(q)[1]),z=tt>=1):q.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),z=tt>=2);let $=null,ht={},St=n.getParameter(n.SCISSOR_BOX),jt=n.getParameter(n.VIEWPORT),Y=new be().fromArray(St),gt=new be().fromArray(jt);function bt(C,J,st,lt){let xt=new Uint8Array(4),yt=n.createTexture();n.bindTexture(C,yt),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Xt=0;Xt<st;Xt++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(J,0,n.RGBA,1,1,lt,0,n.RGBA,n.UNSIGNED_BYTE,xt):n.texImage2D(J+Xt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xt);return yt}let Ut={};Ut[n.TEXTURE_2D]=bt(n.TEXTURE_2D,n.TEXTURE_2D,1),Ut[n.TEXTURE_CUBE_MAP]=bt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[n.TEXTURE_2D_ARRAY]=bt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ut[n.TEXTURE_3D]=bt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),c.setClear(0),_t(n.DEPTH_TEST),a.setFunc(Zs),le(!1),at(ou),_t(n.CULL_FACE),Qt(ms);function _t(C){h[C]!==!0&&(n.enable(C),h[C]=!0)}function H(C){h[C]!==!1&&(n.disable(C),h[C]=!1)}function de(C,J){return C===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===J&&d[n.READ_FRAMEBUFFER]===J?!1:(n.bindFramebuffer(n.FRAMEBUFFER,J),d[n.DRAW_FRAMEBUFFER]=J,d[n.READ_FRAMEBUFFER]=J,!0):d[C]===J?!1:(n.bindFramebuffer(C,J),d[C]=J,!0)}function kt(C){return C===n.FRAMEBUFFER&&(C=n.DRAW_FRAMEBUFFER),d[C]||null}function Rt(C,J){let st=m,lt=!1;if(C){st=p.get(J),st===void 0&&(st=[],p.set(J,st));let xt=C.textures;if(st.length!==xt.length||st[0]!==n.COLOR_ATTACHMENT0){for(let yt=0,Xt=xt.length;yt<Xt;yt++)st[yt]=n.COLOR_ATTACHMENT0+yt;st.length=xt.length,lt=!0}}else st[0]!==n.BACK&&(st[0]=n.BACK,lt=!0);lt&&n.drawBuffers(st)}function Bt(C){return y!==C?(n.useProgram(C),y=C,!0):!1}let Dt={[gs]:n.FUNC_ADD,[$d]:n.FUNC_SUBTRACT,[Yd]:n.FUNC_REVERSE_SUBTRACT};Dt[Jd]=n.MIN,Dt[Kd]=n.MAX;let Yt={[Zd]:n.ZERO,[Qd]:n.ONE,[jd]:n.SRC_COLOR,[uu]:n.SRC_ALPHA,[af]:n.SRC_ALPHA_SATURATE,[sf]:n.DST_COLOR,[ef]:n.DST_ALPHA,[tf]:n.ONE_MINUS_SRC_COLOR,[du]:n.ONE_MINUS_SRC_ALPHA,[rf]:n.ONE_MINUS_DST_COLOR,[nf]:n.ONE_MINUS_DST_ALPHA,[of]:n.CONSTANT_COLOR,[cf]:n.ONE_MINUS_CONSTANT_COLOR,[lf]:n.CONSTANT_ALPHA,[hf]:n.ONE_MINUS_CONSTANT_ALPHA};function Qt(C,J,st,lt,xt,yt,Xt,rt,te,Nt){if(C===ms){f===!0&&(H(n.BLEND),f=!1);return}if(f===!1&&(_t(n.BLEND),f=!0),C!==qd){if(C!==g||Nt!==R){if((M!==gs||E!==gs)&&(n.blendEquation(n.FUNC_ADD),M=gs,E=gs),Nt)switch(C){case fr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cu:n.blendFunc(n.ONE,n.ONE);break;case lu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case hu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ht("WebGLState: Invalid blending: ",C);break}else switch(C){case fr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case lu:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hu:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",C);break}T=null,w=null,A=null,_=null,b.set(0,0,0),D=0,g=C,R=Nt}return}xt=xt||J,yt=yt||st,Xt=Xt||lt,(J!==M||xt!==E)&&(n.blendEquationSeparate(Dt[J],Dt[xt]),M=J,E=xt),(st!==T||lt!==w||yt!==A||Xt!==_)&&(n.blendFuncSeparate(Yt[st],Yt[lt],Yt[yt],Yt[Xt]),T=st,w=lt,A=yt,_=Xt),(rt.equals(b)===!1||te!==D)&&(n.blendColor(rt.r,rt.g,rt.b,te),b.copy(rt),D=te),g=C,R=!1}function Ee(C,J){C.side===Qn?H(n.CULL_FACE):_t(n.CULL_FACE);let st=C.side===rn;J&&(st=!st),le(st),C.blending===fr&&C.transparent===!1?Qt(ms):Qt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let lt=C.stencilWrite;c.setTest(lt),lt&&(c.setMask(C.stencilWriteMask),c.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),c.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),wt(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?_t(n.SAMPLE_ALPHA_TO_COVERAGE):H(n.SAMPLE_ALPHA_TO_COVERAGE)}function le(C){N!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),N=C)}function at(C){C!==Hd?(_t(n.CULL_FACE),C!==k&&(C===ou?n.cullFace(n.BACK):C===Wd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):H(n.CULL_FACE),k=C}function K(C){C!==L&&(z&&n.lineWidth(C),L=C)}function wt(C,J,st){C?(_t(n.POLYGON_OFFSET_FILL),(B!==J||W!==st)&&(B=J,W=st,a.getReversed()&&(J=-J,st=-st),n.polygonOffset(J,st))):H(n.POLYGON_OFFSET_FILL)}function Ft(C){C?_t(n.SCISSOR_TEST):H(n.SCISSOR_TEST)}function Vt(C){C===void 0&&(C=n.TEXTURE0+Z-1),$!==C&&(n.activeTexture(C),$=C)}function P(C,J,st){st===void 0&&($===null?st=n.TEXTURE0+Z-1:st=$);let lt=ht[st];lt===void 0&&(lt={type:void 0,texture:void 0},ht[st]=lt),(lt.type!==C||lt.texture!==J)&&($!==st&&(n.activeTexture(st),$=st),n.bindTexture(C,J||Ut[C]),lt.type=C,lt.texture=J)}function re(){let C=ht[$];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Jt(){try{n.compressedTexImage2D(...arguments)}catch(C){Ht("WebGLState:",C)}}function Wt(){try{n.compressedTexImage3D(...arguments)}catch(C){Ht("WebGLState:",C)}}function it(){try{n.texSubImage2D(...arguments)}catch(C){Ht("WebGLState:",C)}}function ie(){try{n.texSubImage3D(...arguments)}catch(C){Ht("WebGLState:",C)}}function Tt(){try{n.compressedTexSubImage2D(...arguments)}catch(C){Ht("WebGLState:",C)}}function Et(){try{n.compressedTexSubImage3D(...arguments)}catch(C){Ht("WebGLState:",C)}}function S(){try{n.texStorage2D(...arguments)}catch(C){Ht("WebGLState:",C)}}function x(){try{n.texStorage3D(...arguments)}catch(C){Ht("WebGLState:",C)}}function U(){try{n.texImage2D(...arguments)}catch(C){Ht("WebGLState:",C)}}function nt(){try{n.texImage3D(...arguments)}catch(C){Ht("WebGLState:",C)}}function et(C){return u[C]!==void 0?u[C]:n.getParameter(C)}function ut(C,J){u[C]!==J&&(n.pixelStorei(C,J),u[C]=J)}function dt(C){Y.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),Y.copy(C))}function Q(C){gt.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),gt.copy(C))}function j(C,J){let st=l.get(J);st===void 0&&(st=new WeakMap,l.set(J,st));let lt=st.get(C);lt===void 0&&(lt=n.getUniformBlockIndex(J,C.name),n.uniformBlockBinding(J,lt,lt),st.set(C,lt))}function ft(C,J,st){let xt=l.get(J).get(C);o[xt]!==st&&(n.bindBufferBase(n.UNIFORM_BUFFER,xt,st),o[xt]=st)}function Ct(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},$=null,ht={},d={},o={},p=new WeakMap,m=[],y=null,f=!1,g=null,M=null,T=null,w=null,E=null,A=null,_=null,b=new he(0,0,0),D=0,R=!1,N=null,k=null,L=null,B=null,W=null,Y.set(0,0,n.canvas.width,n.canvas.height),gt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),c.reset()}return{buffers:{color:r,depth:a,stencil:c},enable:_t,disable:H,bindFramebuffer:de,getBoundFramebuffer:kt,drawBuffers:Rt,useProgram:Bt,setBlending:Qt,setMaterial:Ee,setFlipSided:le,setCullFace:at,setLineWidth:K,setPolygonOffset:wt,setScissorTest:Ft,activeTexture:Vt,bindTexture:P,unbindTexture:re,compressedTexImage2D:Jt,compressedTexImage3D:Wt,texImage2D:U,texImage3D:nt,pixelStorei:ut,getParameter:et,updateUBOMapping:j,uniformBlockBinding:ft,texStorage2D:S,texStorage3D:x,texSubImage2D:it,texSubImage3D:ie,compressedTexSubImage2D:Tt,compressedTexSubImage3D:Et,scissor:dt,viewport:Q,reset:Ct}}function B3(n,t,e,i,s,r,a){let c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Kt,h=new WeakMap,u=new Set,d,p=new WeakMap,m=new Set,y=new FinalizationRegistry(S=>m.delete(S)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,x){return f?new OffscreenCanvas(S,x):js("canvas")}function M(S,x,U){let nt=1,et=Et(S);if((et.width>U||et.height>U)&&(nt=U/Math.max(et.width,et.height)),nt<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let ut=Math.floor(nt*et.width),dt=Math.floor(nt*et.height);d===void 0&&(d=g(ut,dt));let Q=x?g(ut,dt):d;return Q.width=ut,Q.height=dt,Q.getContext("2d").drawImage(S,0,0,ut,dt),$t("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ut+"x"+dt+")."),Q}else return"data"in S&&$t("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),S;return S}function T(S){return S.type===En&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:S.generateMipmaps}function w(S){n.generateMipmap(S)}function E(S){return S.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?n.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(S,x,U,nt,et,ut=!1){if(S!==null){if(n[S]!==void 0)return n[S];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let dt;nt&&(dt=t.get("EXT_texture_norm16"),dt||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=x;if(x===n.RED&&(U===n.FLOAT&&(Q=n.R32F),U===n.HALF_FLOAT&&(Q=n.R16F),U===n.UNSIGNED_BYTE&&(Q=n.R8),U===n.UNSIGNED_SHORT&&dt&&(Q=dt.R16_EXT),U===n.SHORT&&dt&&(Q=dt.R16_SNORM_EXT)),x===n.RED_INTEGER&&(U===n.UNSIGNED_BYTE&&(Q=n.R8UI),U===n.UNSIGNED_SHORT&&(Q=n.R16UI),U===n.UNSIGNED_INT&&(Q=n.R32UI),U===n.BYTE&&(Q=n.R8I),U===n.SHORT&&(Q=n.R16I),U===n.INT&&(Q=n.R32I)),x===n.RG&&(U===n.FLOAT&&(Q=n.RG32F),U===n.HALF_FLOAT&&(Q=n.RG16F),U===n.UNSIGNED_BYTE&&(Q=n.RG8),U===n.UNSIGNED_SHORT&&dt&&(Q=dt.RG16_EXT),U===n.SHORT&&dt&&(Q=dt.RG16_SNORM_EXT)),x===n.RG_INTEGER&&(U===n.UNSIGNED_BYTE&&(Q=n.RG8UI),U===n.UNSIGNED_SHORT&&(Q=n.RG16UI),U===n.UNSIGNED_INT&&(Q=n.RG32UI),U===n.BYTE&&(Q=n.RG8I),U===n.SHORT&&(Q=n.RG16I),U===n.INT&&(Q=n.RG32I)),x===n.RGB_INTEGER&&(U===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),U===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),U===n.UNSIGNED_INT&&(Q=n.RGB32UI),U===n.BYTE&&(Q=n.RGB8I),U===n.SHORT&&(Q=n.RGB16I),U===n.INT&&(Q=n.RGB32I)),x===n.RGBA_INTEGER&&(U===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),U===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),U===n.UNSIGNED_INT&&(Q=n.RGBA32UI),U===n.BYTE&&(Q=n.RGBA8I),U===n.SHORT&&(Q=n.RGBA16I),U===n.INT&&(Q=n.RGBA32I)),x===n.RGB&&(U===n.UNSIGNED_SHORT&&dt&&(Q=dt.RGB16_EXT),U===n.SHORT&&dt&&(Q=dt.RGB16_SNORM_EXT),U===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),U===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),x===n.RGBA){let j=ut?sa:oe.getTransfer(et);U===n.FLOAT&&(Q=n.RGBA32F),U===n.HALF_FLOAT&&(Q=n.RGBA16F),U===n.UNSIGNED_BYTE&&(Q=j===_e?n.SRGB8_ALPHA8:n.RGBA8),U===n.UNSIGNED_SHORT&&dt&&(Q=dt.RGBA16_EXT),U===n.SHORT&&dt&&(Q=dt.RGBA16_SNORM_EXT),U===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),U===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function _(S,x){let U;return S?x===null||x===Bn||x===xs?U=n.DEPTH24_STENCIL8:x===En?U=n.DEPTH32F_STENCIL8:x===pr&&(U=n.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Bn||x===xs?U=n.DEPTH_COMPONENT24:x===En?U=n.DEPTH_COMPONENT32F:x===pr&&(U=n.DEPTH_COMPONENT16),U}function b(S,x){return T(S)===!0||S.isFramebufferTexture&&S.minFilter!==Re&&S.minFilter!==sn?Math.log2(Math.max(x.width,x.height))+1:S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?x.mipmaps.length:1}function D(S){let x=new WeakRef(S);i.get(S).__ref=x,m.add(x),y.register(S,x,x)}function R(S){let x=i.get(S).__ref;x!==void 0&&(m.delete(x),y.unregister(x))}function N(S){L(S.target)}function k(S){B(S.target)}function L(S){S.removeEventListener("dispose",N),R(S),Z(S),S.isVideoTexture&&h.delete(S),S.isHTMLTexture&&u.delete(S)}function B(S){S.removeEventListener("dispose",k),R(S),tt(S)}function W(){for(let S of m){let x=S.deref();x!==void 0&&(x.isRenderTarget===!0?B(x):L(x))}m.clear(),u.clear()}function Z(S){let x=i.get(S);if(x.__webglInit===void 0)return;let U=S.source,nt=p.get(U);if(nt){let et=nt[x.__cacheKey];et.usedTimes--,et.usedTimes===0&&z(S),Object.keys(nt).length===0&&p.delete(U)}i.remove(S)}function z(S){let x=i.get(S);n.deleteTexture(x.__webglTexture);let U=S.source,nt=p.get(U);delete nt[x.__cacheKey],a.memory.textures--}function tt(S){let x=i.get(S);x.__depthDisposeCallback&&x.__depthDisposeCallback();let U=S.depthTexture;if(U&&U.renderTarget===S&&L(U),S.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(x.__webglFramebuffer[et]))for(let ut=0;ut<x.__webglFramebuffer[et].length;ut++)n.deleteFramebuffer(x.__webglFramebuffer[et][ut]);else n.deleteFramebuffer(x.__webglFramebuffer[et]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[et])}else{if(Array.isArray(x.__webglFramebuffer))for(let et=0;et<x.__webglFramebuffer.length;et++)n.deleteFramebuffer(x.__webglFramebuffer[et]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let et=0;et<x.__webglColorRenderbuffer.length;et++)x.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[et]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let nt=S.textures;for(let et=0,ut=nt.length;et<ut;et++){let dt=i.get(nt[et]);dt.__webglTexture&&(n.deleteTexture(dt.__webglTexture),a.memory.textures--),i.remove(nt[et])}i.remove(S)}let q=0;function $(){q=0}function ht(){return q}function St(S){q=S}function jt(){let S=q;return S>=s.maxTextures&&$t("WebGLTextures: Trying to use "+(S+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,S}function Y(S){let x=[];return x.push(S.wrapS),x.push(S.wrapT),x.push(S.wrapR||0),x.push(S.magFilter),x.push(S.minFilter),x.push(S.anisotropy),x.push(S.internalFormat),x.push(S.format),x.push(S.type),x.push(S.generateMipmaps),x.push(S.mipmapsAutoUpdate),x.push(S.premultiplyAlpha),x.push(S.flipY),x.push(S.unpackAlignment),x.push(S.colorSpace),x.join()}function gt(S,x){let U=i.get(S);if(S.isVideoTexture&&ie(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&U.__version!==S.version){let nt=S.image;if(nt===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{Qt(U,S,x);return}}else S.isExternalTexture&&(U.__webglTexture=S.sourceTexture?S.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,U.__webglTexture,n.TEXTURE0+x)}function bt(S,x){let U=i.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&U.__version!==S.version){Qt(U,S,x);return}else S.isExternalTexture&&(U.__webglTexture=S.sourceTexture?S.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,U.__webglTexture,n.TEXTURE0+x)}function Ut(S,x){let U=i.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&U.__version!==S.version){Qt(U,S,x);return}e.bindTexture(n.TEXTURE_3D,U.__webglTexture,n.TEXTURE0+x)}function _t(S,x){let U=i.get(S);if(S.version>0&&U.__version!==S.version){Ee(U,S,x);return}e.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+x)}let H={[Qs]:n.REPEAT,[$n]:n.CLAMP_TO_EDGE,[Jo]:n.MIRRORED_REPEAT},de={[Re]:n.NEAREST,[vc]:n.NEAREST_MIPMAP_NEAREST,[Su]:n.NEAREST_MIPMAP_LINEAR,[sn]:n.LINEAR,[ff]:n.LINEAR_MIPMAP_NEAREST,[_s]:n.LINEAR_MIPMAP_LINEAR},kt={[_f]:n.NEVER,[Lu]:n.ALWAYS,[xf]:n.LESS,[Iu]:n.LEQUAL,[yf]:n.EQUAL,[Du]:n.GEQUAL,[vf]:n.GREATER,[Mf]:n.NOTEQUAL};function Rt(S,x){let U=x.magFilter,nt=x.minFilter;if(x.type===En&&x.format!==Kn&&x.format!==ti&&t.has("OES_texture_float_linear")===!1&&((U!==Re||nt!==Re&&nt!==vc)&&Yn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),U=Re,nt=nt!==Re&&nt!==sn&&x.mipmaps.length>0?vc:Re),n.texParameteri(S,n.TEXTURE_WRAP_S,H[x.wrapS]),n.texParameteri(S,n.TEXTURE_WRAP_T,H[x.wrapT]),(S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY)&&n.texParameteri(S,n.TEXTURE_WRAP_R,H[x.wrapR]),n.texParameteri(S,n.TEXTURE_MAG_FILTER,de[U]),n.texParameteri(S,n.TEXTURE_MIN_FILTER,de[nt]),x.compareFunction&&(n.texParameteri(S,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(S,n.TEXTURE_COMPARE_FUNC,kt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Re||x.minFilter!==Su&&x.minFilter!==_s||x.type===En&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");n.texParameterf(S,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function Bt(S,x){let U=!1;S.__webglInit===void 0&&(S.__webglInit=!0,x.addEventListener("dispose",N),D(x));let nt=x.source,et=p.get(nt);et===void 0&&(et={},p.set(nt,et));let ut=Y(x);if(ut!==S.__cacheKey){et[ut]===void 0&&(et[ut]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,U=!0),et[ut].usedTimes++;let dt=et[S.__cacheKey];dt!==void 0&&(et[S.__cacheKey].usedTimes--,dt.usedTimes===0&&z(x)),S.__cacheKey=ut,S.__webglTexture=et[ut].texture}return U}function Dt(S,x,U){return Math.floor(Math.floor(S/U)/x)}function Yt(S,x,U,nt){let ut=S.updateRanges;if(ut.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,U,nt,x.data);else{ut.sort((Ct,C)=>Ct.start-C.start);let dt=0;for(let Ct=1;Ct<ut.length;Ct++){let C=ut[dt],J=ut[Ct],st=C.start+C.count,lt=Dt(J.start,x.width,4),xt=Dt(C.start,x.width,4);J.start<=st+1&&lt===xt&&Dt(J.start+J.count-1,x.width,4)===lt?C.count=Math.max(C.count,J.start+J.count-C.start):(++dt,ut[dt]=J)}ut.length=dt+1;let Q=e.getParameter(n.UNPACK_ROW_LENGTH),j=e.getParameter(n.UNPACK_SKIP_PIXELS),ft=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let Ct=0,C=ut.length;Ct<C;Ct++){let J=ut[Ct],st=Math.floor(J.start/4),lt=Math.ceil(J.count/4),xt=st%x.width,yt=Math.floor(st/x.width),Xt=lt,rt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(n.UNPACK_SKIP_ROWS,yt),e.texSubImage2D(n.TEXTURE_2D,0,xt,yt,Xt,rt,U,nt,x.data)}S.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Q),e.pixelStorei(n.UNPACK_SKIP_PIXELS,j),e.pixelStorei(n.UNPACK_SKIP_ROWS,ft)}}function Qt(S,x,U){let nt=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(nt=n.TEXTURE_3D);let et=Bt(S,x),ut=x.source;e.bindTexture(nt,S.__webglTexture,n.TEXTURE0+U);let dt=i.get(ut);if(ut.version!==dt.__version||et===!0){if(e.activeTexture(n.TEXTURE0+U),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let rt=oe.getPrimaries(oe.workingColorSpace),te=x.colorSpace===Si?null:oe.getPrimaries(x.colorSpace),Nt=x.colorSpace===Si||rt===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment);let j=M(x.image,!1,s.maxTextureSize);j=Tt(x,j);let ft=r.convert(x.format,x.colorSpace),Ct=r.convert(x.type),C=A(x.internalFormat,ft,Ct,x.normalized,x.colorSpace,x.isVideoTexture);Rt(nt,x);let J,st=x.mipmaps,lt=x.isVideoTexture!==!0,xt=dt.__version===void 0||et===!0,yt=ut.dataReady,Xt=b(x,j);if(x.isDepthTexture)C=_(x.format===ti,x.type),xt&&(lt?e.texStorage2D(n.TEXTURE_2D,1,C,j.width,j.height):e.texImage2D(n.TEXTURE_2D,0,C,j.width,j.height,0,ft,Ct,null));else if(x.isDataTexture)if(st.length>0){lt&&xt&&e.texStorage2D(n.TEXTURE_2D,Xt,C,st[0].width,st[0].height);for(let rt=0,te=st.length;rt<te;rt++)J=st[rt],lt?yt&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,J.width,J.height,ft,Ct,J.data):e.texImage2D(n.TEXTURE_2D,rt,C,J.width,J.height,0,ft,Ct,J.data);x.generateMipmaps=!1}else lt?(xt&&e.texStorage2D(n.TEXTURE_2D,Xt,C,j.width,j.height),yt&&Yt(x,j,ft,Ct)):e.texImage2D(n.TEXTURE_2D,0,C,j.width,j.height,0,ft,Ct,j.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){lt&&xt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Xt,C,st[0].width,st[0].height,j.depth);for(let rt=0,te=st.length;rt<te;rt++)if(J=st[rt],x.format!==kn)if(ft!==null)if(lt){if(yt)if(x.layerUpdates.size>0){let Nt=zu(J.width,J.height,x.format,x.type);for(let vt of x.layerUpdates){let ee=J.data.subarray(vt*Nt/J.data.BYTES_PER_ELEMENT,(vt+1)*Nt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,vt,J.width,J.height,1,ft,ee)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,J.width,J.height,j.depth,ft,J.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,rt,C,J.width,J.height,j.depth,0,J.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?yt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,J.width,J.height,j.depth,ft,Ct,J.data):e.texImage3D(n.TEXTURE_2D_ARRAY,rt,C,J.width,J.height,j.depth,0,ft,Ct,J.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{lt&&xt&&e.texStorage2D(n.TEXTURE_2D,Xt,C,st[0].width,st[0].height);for(let rt=0,te=st.length;rt<te;rt++)J=st[rt],x.format!==kn?ft!==null?lt?yt&&e.compressedTexSubImage2D(n.TEXTURE_2D,rt,0,0,J.width,J.height,ft,J.data):e.compressedTexImage2D(n.TEXTURE_2D,rt,C,J.width,J.height,0,J.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?yt&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,J.width,J.height,ft,Ct,J.data):e.texImage2D(n.TEXTURE_2D,rt,C,J.width,J.height,0,ft,Ct,J.data)}else if(x.isDataArrayTexture)if(lt){if(xt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Xt,C,j.width,j.height,j.depth),yt)if(x.layerUpdates.size>0){let rt=zu(j.width,j.height,x.format,x.type);for(let te of x.layerUpdates){let Nt=j.data.subarray(te*rt/j.data.BYTES_PER_ELEMENT,(te+1)*rt/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,te,j.width,j.height,1,ft,Ct,Nt)}x.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ft,Ct,j.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,C,j.width,j.height,j.depth,0,ft,Ct,j.data);else if(x.isData3DTexture)lt?(xt&&e.texStorage3D(n.TEXTURE_3D,Xt,C,j.width,j.height,j.depth),yt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ft,Ct,j.data)):e.texImage3D(n.TEXTURE_3D,0,C,j.width,j.height,j.depth,0,ft,Ct,j.data);else if(x.isFramebufferTexture){if(xt)if(lt)e.texStorage2D(n.TEXTURE_2D,Xt,C,j.width,j.height);else{let rt=j.width,te=j.height;for(let Nt=0;Nt<Xt;Nt++)e.texImage2D(n.TEXTURE_2D,Nt,C,rt,te,0,ft,Ct,null),rt>>=1,te>>=1}}else if(x.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let rt=n.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==rt){rt.appendChild(j),u.add(x),rt.onpaint=ee=>{let De=ee.changedElements;for(let Dn of u)De.includes(Dn.image)&&(Dn.needsUpdate=!0)},rt.requestPaint();return}let te;try{te=rt.getElementImageDefaultSize(j)}catch(ee){if(ee.name!=="InvalidStateError")throw ee;rt.requestPaint();return}let Nt=Math.ceil(te.width),vt=Math.ceil(te.height);if(Nt===0||vt===0)return;(xt||S.__width!==Nt||S.__height!==vt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Nt,vt,0,n.RGBA,n.UNSIGNED_BYTE,null),S.__width=Nt,S.__height=vt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,j,{width:Nt,height:vt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(st.length>0){if(lt&&xt){let rt=Et(st[0]);e.texStorage2D(n.TEXTURE_2D,Xt,C,rt.width,rt.height)}for(let rt=0,te=st.length;rt<te;rt++)J=st[rt],lt?yt&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,ft,Ct,J):e.texImage2D(n.TEXTURE_2D,rt,C,ft,Ct,J);x.generateMipmaps=!1}else if(lt){if(xt){let rt=Et(j);e.texStorage2D(n.TEXTURE_2D,Xt,C,rt.width,rt.height)}yt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ft,Ct,j)}else e.texImage2D(n.TEXTURE_2D,0,C,ft,Ct,j);T(x)&&x.mipmapsAutoUpdate===!0&&w(nt),dt.__version=ut.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function Ee(S,x,U){if(x.image.length!==6)return;let nt=Bt(S,x),et=x.source;e.bindTexture(n.TEXTURE_CUBE_MAP,S.__webglTexture,n.TEXTURE0+U);let ut=i.get(et);if(et.version!==ut.__version||nt===!0){e.activeTexture(n.TEXTURE0+U);let dt=oe.getPrimaries(oe.workingColorSpace),Q=x.colorSpace===Si?null:oe.getPrimaries(x.colorSpace),j=x.colorSpace===Si||dt===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let ft=x.isCompressedTexture||x.image[0].isCompressedTexture,Ct=x.image[0]&&x.image[0].isDataTexture,C=[];for(let vt=0;vt<6;vt++)!ft&&!Ct?C[vt]=M(x.image[vt],!0,s.maxCubemapSize):C[vt]=Ct?x.image[vt].image:x.image[vt],C[vt]=Tt(x,C[vt]);let J=C[0],st=r.convert(x.format,x.colorSpace),lt=r.convert(x.type),xt=A(x.internalFormat,st,lt,x.normalized,x.colorSpace),yt=x.isVideoTexture!==!0,Xt=ut.__version===void 0||nt===!0,rt=et.dataReady,te=b(x,J);Rt(n.TEXTURE_CUBE_MAP,x);let Nt;if(x.isDepthTexture){if(xt=_(x.format===ti,x.type),Xt)if(yt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,xt,J.width,J.height);else for(let vt=0;vt<6;vt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,xt,J.width,J.height,0,st,lt,null)}else if(ft){yt&&Xt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,te,xt,J.width,J.height);for(let vt=0;vt<6;vt++){Nt=C[vt].mipmaps;for(let ee=0;ee<Nt.length;ee++){let De=Nt[ee];x.format!==kn?st!==null?yt?rt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ee,0,0,De.width,De.height,st,De.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ee,xt,De.width,De.height,0,De.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ee,0,0,De.width,De.height,st,lt,De.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ee,xt,De.width,De.height,0,st,lt,De.data)}}}else{if(Nt=x.mipmaps,yt&&Xt){Nt.length>0&&te++;let vt=Et(C[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,te,xt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(Ct){yt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,C[vt].width,C[vt].height,st,lt,C[vt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,xt,C[vt].width,C[vt].height,0,st,lt,C[vt].data);for(let ee=0;ee<Nt.length;ee++){let Dn=Nt[ee].image[vt].image;yt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ee+1,0,0,Dn.width,Dn.height,st,lt,Dn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ee+1,xt,Dn.width,Dn.height,0,st,lt,Dn.data)}}else{yt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,st,lt,C[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,xt,st,lt,C[vt]);for(let ee=0;ee<Nt.length;ee++){let De=Nt[ee];yt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ee+1,0,0,st,lt,De.image[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ee+1,xt,st,lt,De.image[vt])}}}T(x)&&x.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),ut.__version=et.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function le(S,x,U,nt,et,ut){let dt=r.convert(U.format,U.colorSpace),Q=r.convert(U.type),j=A(U.internalFormat,dt,Q,U.normalized,U.colorSpace),ft=i.get(x),Ct=i.get(U);if(Ct.__renderTarget=x,!ft.__hasExternalTextures){let C=Math.max(1,x.width>>ut),J=Math.max(1,x.height>>ut);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,ut,j,C,J,x.depth,0,dt,Q,null):e.texImage2D(et,ut,j,C,J,0,dt,Q,null)}e.bindFramebuffer(n.FRAMEBUFFER,S),it(x)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,et,Ct.__webglTexture,0,Wt(x)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,et,Ct.__webglTexture,ut),e.bindFramebuffer(n.FRAMEBUFFER,null)}function at(S,x,U){if(n.bindRenderbuffer(n.RENDERBUFFER,S),x.depthBuffer){let nt=x.depthTexture,et=nt&&nt.isDepthTexture?nt.type:null,ut=_(x.stencilBuffer,et),dt=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;it(x)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Wt(x),ut,x.width,x.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,Wt(x),ut,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,ut,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,S)}else{let nt=x.textures;for(let et=0;et<nt.length;et++){let ut=nt[et],dt=r.convert(ut.format,ut.colorSpace),Q=r.convert(ut.type),j=A(ut.internalFormat,dt,Q,ut.normalized,ut.colorSpace);it(x)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Wt(x),j,x.width,x.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,Wt(x),j,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,j,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function K(S,x,U){let nt=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,S),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=i.get(x.depthTexture);et.__renderTarget=x;let ut=nt?x.depthTexture.image[0]:x.depthTexture.image;(!et.__webglTexture||ut.width!==x.width||ut.height!==x.height)&&(ut.width=x.width,ut.height=x.height,x.depthTexture.needsUpdate=!0),nt?_t(x.depthTexture,0):gt(x.depthTexture,0);let dt=et.__webglTexture,Q=Wt(x),j=nt?n.TEXTURE_CUBE_MAP_POSITIVE_X+U:n.TEXTURE_2D,ft=x.depthTexture.format===ti?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(x.depthTexture.format===Kn)it(x)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ft,j,dt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,ft,j,dt,0);else if(x.depthTexture.format===ti)it(x)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ft,j,dt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,ft,j,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function wt(S){let x=i.get(S),U=S.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==S.depthTexture){let nt=S.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),nt){let et=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,nt.removeEventListener("dispose",et)};nt.addEventListener("dispose",et),x.__depthDisposeCallback=et}x.__boundDepthTexture=nt}if(S.depthTexture&&!x.__autoAllocateDepthBuffer)if(U)for(let nt=0;nt<6;nt++)K(x.__webglFramebuffer[nt],S,nt);else S.texture.mipmaps.length>0?K(x.__webglFramebuffer[0],S,0):K(x.__webglFramebuffer,S,0);else if(U){x.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[nt]),x.__webglDepthbuffer[nt]===void 0)x.__webglDepthbuffer[nt]=n.createRenderbuffer(),at(x.__webglDepthbuffer[nt],S,!1);else{let et=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=x.__webglDepthbuffer[nt];n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,ut)}}else if(S.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),at(x.__webglDepthbuffer,S,!1);else{let et=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,ut)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ft(S,x,U){let nt=i.get(S);x!==void 0&&le(nt.__webglFramebuffer,S,S.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),U!==void 0&&wt(S)}function Vt(S){let x=S.texture,U=i.get(S),nt=i.get(x);S.addEventListener("dispose",k),D(S);let et=S.textures,ut=S.isWebGLCubeRenderTarget===!0,dt=et.length>1;if(dt||(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=x.version,a.memory.textures++),ut){U.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(x.mipmaps.length>0){U.__webglFramebuffer[Q]=[];for(let j=0;j<x.mipmaps.length;j++)U.__webglFramebuffer[Q][j]=n.createFramebuffer()}else U.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(x.mipmaps.length>0){U.__webglFramebuffer=[];for(let Q=0;Q<x.mipmaps.length;Q++)U.__webglFramebuffer[Q]=n.createFramebuffer()}else U.__webglFramebuffer=n.createFramebuffer();if(dt)for(let Q=0,j=et.length;Q<j;Q++){let ft=i.get(et[Q]);ft.__webglTexture===void 0&&(ft.__webglTexture=n.createTexture(),a.memory.textures++)}if(S.samples>0&&it(S)===!1){U.__webglMultisampledFramebuffer=n.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let Q=0;Q<et.length;Q++){let j=et[Q];U.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,U.__webglColorRenderbuffer[Q]);let ft=r.convert(j.format,j.colorSpace),Ct=r.convert(j.type),C=A(j.internalFormat,ft,Ct,j.normalized,j.colorSpace,S.isXRRenderTarget===!0),J=Wt(S);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,C,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,U.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),S.depthBuffer&&(U.__webglDepthRenderbuffer=n.createRenderbuffer(),at(U.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ut){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),Rt(n.TEXTURE_CUBE_MAP,x);for(let Q=0;Q<6;Q++)if(x.mipmaps.length>0)for(let j=0;j<x.mipmaps.length;j++)le(U.__webglFramebuffer[Q][j],S,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,j);else le(U.__webglFramebuffer[Q],S,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);T(x)?w(n.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let Q=0,j=et.length;Q<j;Q++){let ft=et[Q],Ct=i.get(ft),C=n.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(C=S.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(C,Ct.__webglTexture),Rt(C,ft),le(U.__webglFramebuffer,S,ft,n.COLOR_ATTACHMENT0+Q,C,0),T(ft)&&w(C)}e.unbindTexture()}else{let Q=n.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(Q=S.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Q,nt.__webglTexture),Rt(Q,x),x.mipmaps.length>0)for(let j=0;j<x.mipmaps.length;j++)le(U.__webglFramebuffer[j],S,x,n.COLOR_ATTACHMENT0,Q,j);else le(U.__webglFramebuffer,S,x,n.COLOR_ATTACHMENT0,Q,0);T(x)?w(Q):x.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}S.depthBuffer&&wt(S)}function P(S){let x=S.textures;for(let U=0,nt=x.length;U<nt;U++){let et=x[U];if(T(et)&&et.mipmapsAutoUpdate===!0){let ut=E(S),dt=i.get(et).__webglTexture;e.bindTexture(ut,dt),w(ut),e.unbindTexture()}}}let re=[];function Jt(S){if(S.samples>0){if(it(S)===!1){let x=S.textures,U=S.width,nt=S.height,et=n.COLOR_BUFFER_BIT,ut=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=i.get(S),Q=x.length>1;if(Q)for(let ft=0;ft<x.length;ft++)e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),S.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ft=0;ft<x.length;ft++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,dt.__webglColorRenderbuffer[ft]);let Ct=i.get(x[ft]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ct,0)}n.blitFramebuffer(0,0,U,nt,0,0,U,nt,et,n.NEAREST),o===!0&&(re.length=0,re.push(n.COLOR_ATTACHMENT0+ft),S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&re.push(ut),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,re))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let ft=0;ft<x.length;ft++){e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,dt.__webglColorRenderbuffer[ft]);let Ct=i.get(x[ft]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,Ct,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&o){let x=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function Wt(S){return Math.min(s.maxSamples,S.samples)}function it(S){let x=i.get(S);return S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ie(S){let x=a.render.frame;h.get(S)!==x&&(h.set(S,x),S.update())}function Tt(S,x){let U=S.colorSpace,nt=S.format,et=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||U!==ia&&U!==Si&&(oe.getTransfer(U)===_e?(nt!==kn||et!==_n)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",U)),x}function Et(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(l.width=S.naturalWidth||S.width,l.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(l.width=S.displayWidth,l.height=S.displayHeight):(l.width=S.width,l.height=S.height),l}this.allocateTextureUnit=jt,this.resetTextureUnits=$,this.getTextureUnits=ht,this.setTextureUnits=St,this.setTexture2D=gt,this.setTexture2DArray=bt,this.setTexture3D=Ut,this.setTextureCube=_t,this.rebindTextures=Ft,this.setupRenderTarget=Vt,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=le,this.useMultisampledRTT=it,this.dispose=W}function z3(n,t){function e(i,s=Si){let r,a=oe.getTransfer(s);if(i===_n)return n.UNSIGNED_BYTE;if(i===Sc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ac)return n.UNSIGNED_SHORT_5_5_5_1;if(i===wu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Tu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Au)return n.BYTE;if(i===bu)return n.SHORT;if(i===pr)return n.UNSIGNED_SHORT;if(i===Mc)return n.INT;if(i===Bn)return n.UNSIGNED_INT;if(i===En)return n.FLOAT;if(i===zn)return n.HALF_FLOAT;if(i===Eu)return n.ALPHA;if(i===Ru)return n.RGB;if(i===kn)return n.RGBA;if(i===Kn)return n.DEPTH_COMPONENT;if(i===ti)return n.DEPTH_STENCIL;if(i===Cu)return n.RED;if(i===bc)return n.RED_INTEGER;if(i===Gi)return n.RG;if(i===wc)return n.RG_INTEGER;if(i===Tc)return n.RGBA_INTEGER;if(i===wa||i===Ta||i===Ea||i===Ra)if(a===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ec||i===Rc||i===Cc||i===Pc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ec)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Rc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Cc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Pc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ic||i===Dc||i===Lc||i===Nc||i===Uc||i===Ca||i===Fc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ic||i===Dc)return a===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Lc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Nc)return r.COMPRESSED_R11_EAC;if(i===Uc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ca)return r.COMPRESSED_RG11_EAC;if(i===Fc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Oc||i===Bc||i===zc||i===kc||i===Vc||i===Gc||i===Hc||i===Wc||i===Xc||i===qc||i===$c||i===Yc||i===Jc||i===Kc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Oc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Bc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===kc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Vc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Hc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Wc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===qc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$c)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Kc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zc||i===Qc||i===jc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Zc)return a===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Qc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===tl||i===el||i===Pa||i===nl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===tl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===el)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var k3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,V3=`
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

}`,t0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new _a(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ke({vertexShader:k3,fragmentShader:V3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Fe(new vi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},e0=class extends Zn{constructor(t,e){super();let i=this,s=null,r=1,a=null,c="local-floor",o=1,l=null,h=null,u=null,d=null,p=null,m=null,y=typeof XRWebGLBinding<"u",f=new t0,g={},M=e.getContextAttributes(),T=null,w=null,E=[],A=[],_=new Kt,b=null,D=null,R=new Ye;R.viewport=new be;let N=new Ye;N.viewport=new be;let k=[R,N],L=new xc,B=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let gt=E[Y];return gt===void 0&&(gt=new ir,E[Y]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(Y){let gt=E[Y];return gt===void 0&&(gt=new ir,E[Y]=gt),gt.getGripSpace()},this.getHand=function(Y){let gt=E[Y];return gt===void 0&&(gt=new ir,E[Y]=gt),gt.getHandSpace()};function Z(Y){let gt=A.indexOf(Y.inputSource);if(gt===-1)return;let bt=E[gt];bt!==void 0&&(bt.update(Y.inputSource,Y.frame,l||a),bt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",tt);for(let Y=0;Y<E.length;Y++){let gt=A[Y];gt!==null&&(A[Y]=null,E[Y].disconnect(gt))}B=null,W=null,f.reset();for(let Y in g)delete g[Y];if(t.setRenderTarget(T),p=null,d=null,u=null,s=null,w=null,jt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),D!==null){let Y=D.camera;Y.fov=D.fov,Y.zoom=D.zoom,Y.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){c=Y,i.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",z),s.addEventListener("inputsourceschange",tt),M.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Ut=null,_t=null;M.depth&&(_t=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=M.stencil?ti:Kn,Ut=M.stencil?xs:Bn);let H={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(H),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new mn(d.textureWidth,d.textureHeight,{format:kn,type:_n,depthTexture:new yi(d.textureWidth,d.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let bt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,bt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new mn(p.framebufferWidth,p.framebufferHeight,{format:kn,type:_n,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(o),l=null,a=await s.requestReferenceSpace(c),jt.setContext(s),jt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function tt(Y){for(let gt=0;gt<Y.removed.length;gt++){let bt=Y.removed[gt],Ut=A.indexOf(bt);Ut>=0&&(A[Ut]=null,E[Ut].disconnect(bt))}for(let gt=0;gt<Y.added.length;gt++){let bt=Y.added[gt],Ut=A.indexOf(bt);if(Ut===-1){for(let H=0;H<E.length;H++)if(H>=A.length){A.push(bt),Ut=H;break}else if(A[H]===null){A[H]=bt,Ut=H;break}if(Ut===-1)break}let _t=E[Ut];_t&&_t.connect(bt)}}function q(Y,gt){gt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(gt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let gt=Y.near,bt=Y.far;f.texture!==null&&(f.depthNear>0&&(gt=f.depthNear),f.depthFar>0&&(bt=f.depthFar)),L.near=N.near=R.near=gt,L.far=N.far=R.far=bt,(B!==L.near||W!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),B=L.near,W=L.far),L.layers.mask=Y.layers.mask|6,R.layers.mask=L.layers.mask&-5,N.layers.mask=L.layers.mask&-3;let Ut=Y.parent,_t=L.cameras;q(L,Ut);for(let H=0;H<_t.length;H++)q(_t[H],Ut);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&Y.isPerspectiveCamera&&(D={camera:Y,fov:Y.fov,zoom:Y.zoom}),$(Y,L,Ut)};function $(Y,gt,bt){bt===null?Y.matrix.copy(gt.matrixWorld):(Y.matrix.copy(bt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(gt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(gt.projectionMatrix),Y.projectionMatrixInverse.copy(gt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Zo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&p===null))return o},this.setFoveation=function(Y){o=Y,d!==null&&(d.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(L)},this.getCameraTexture=function(Y){return g[Y]};let ht=null;function St(Y,gt){if(h=gt.getViewerPose(l||a),m=gt,h!==null){let bt=h.views;p!==null&&(t.setRenderTargetFramebuffer(w,p.framebuffer),t.setRenderTarget(w));let Ut=!1;bt.length!==L.cameras.length&&(L.cameras.length=0,Ut=!0);for(let kt=0;kt<bt.length;kt++){let Rt=bt[kt],Bt=null;if(p!==null)Bt=p.getViewport(Rt);else{let Yt=u.getViewSubImage(d,Rt);Bt=Yt.viewport,kt===0&&(t.setRenderTargetTextures(w,Yt.colorTexture,Yt.depthStencilTexture),t.setRenderTarget(w))}let Dt=k[kt];Dt===void 0&&(Dt=new Ye,Dt.layers.enable(kt),Dt.viewport=new be,k[kt]=Dt),Dt.matrix.fromArray(Rt.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(Rt.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),kt===0&&(L.matrix.copy(Dt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ut===!0&&L.cameras.push(Dt)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let kt=u.getDepthInformation(bt[0]);kt&&kt.isValid&&kt.texture&&f.init(kt,s.renderState)}if(_t&&_t.includes("camera-access")&&y){t.state.unbindTexture(),u=i.getBinding();for(let kt=0;kt<bt.length;kt++){let Rt=bt[kt].camera;if(Rt){let Bt=g[Rt];Bt||(Bt=new _a,g[Rt]=Bt);let Dt=u.getCameraImage(Rt);Bt.sourceTexture=Dt}}}}for(let bt=0;bt<E.length;bt++){let Ut=A[bt],_t=E[bt];Ut!==null&&_t!==void 0&&_t.update(Ut,gt,l||a)}ht&&ht(Y,gt),gt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:gt}),m=null}let jt=new tp;jt.setAnimationLoop(St),this.setAnimationLoop=function(Y){ht=Y},this.dispose=function(){}}},G3=new ye,hp=new Zt;hp.set(-1,0,0,0,1,0,0,0,1);function H3(n,t){function e(f,g){f.matrixAutoUpdate===!0&&f.updateMatrix(),g.value.copy(f.matrix)}function i(f,g){g.color.getRGB(f.fogColor.value,Fu(n)),g.isFog?(f.fogNear.value=g.near,f.fogFar.value=g.far):g.isFogExp2&&(f.fogDensity.value=g.density)}function s(f,g,M,T,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(f,g):g.isMeshLambertMaterial?(r(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(f,g),u(f,g)):g.isMeshPhongMaterial?(r(f,g),h(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(f,g),d(f,g),g.isMeshPhysicalMaterial&&p(f,g,w)):g.isMeshMatcapMaterial?(r(f,g),m(f,g)):g.isMeshDepthMaterial?r(f,g):g.isMeshDistanceMaterial?(r(f,g),y(f,g)):g.isMeshNormalMaterial?r(f,g):g.isLineBasicMaterial?(a(f,g),g.isLineDashedMaterial&&c(f,g)):g.isPointsMaterial?o(f,g,M,T):g.isSpriteMaterial?l(f,g):g.isShadowMaterial?(f.color.value.copy(g.color),f.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(f,g){f.opacity.value=g.opacity,g.color&&f.diffuse.value.copy(g.color),g.emissive&&f.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(f.map.value=g.map,e(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.bumpMap&&(f.bumpMap.value=g.bumpMap,e(g.bumpMap,f.bumpMapTransform),f.bumpScale.value=g.bumpScale,g.side===rn&&(f.bumpScale.value*=-1)),g.normalMap&&(f.normalMap.value=g.normalMap,e(g.normalMap,f.normalMapTransform),f.normalScale.value.copy(g.normalScale),g.side===rn&&f.normalScale.value.negate()),g.displacementMap&&(f.displacementMap.value=g.displacementMap,e(g.displacementMap,f.displacementMapTransform),f.displacementScale.value=g.displacementScale,f.displacementBias.value=g.displacementBias),g.emissiveMap&&(f.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,f.emissiveMapTransform)),g.specularMap&&(f.specularMap.value=g.specularMap,e(g.specularMap,f.specularMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest);let M=t.get(g),T=M.envMap,w=M.envMapRotation;T&&(f.envMap.value=T,f.envMapRotation.value.setFromMatrix4(G3.makeRotationFromEuler(w)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(hp),f.reflectivity.value=g.reflectivity,f.ior.value=g.ior,f.refractionRatio.value=g.refractionRatio),g.lightMap&&(f.lightMap.value=g.lightMap,f.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,f.lightMapTransform)),g.aoMap&&(f.aoMap.value=g.aoMap,f.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,f.aoMapTransform))}function a(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,g.map&&(f.map.value=g.map,e(g.map,f.mapTransform))}function c(f,g){f.dashSize.value=g.dashSize,f.totalSize.value=g.dashSize+g.gapSize,f.scale.value=g.scale}function o(f,g,M,T){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.size.value=g.size*M,f.scale.value=T*.5,g.map&&(f.map.value=g.map,e(g.map,f.uvTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function l(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.rotation.value=g.rotation,g.map&&(f.map.value=g.map,e(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function h(f,g){f.specular.value.copy(g.specular),f.shininess.value=Math.max(g.shininess,1e-4)}function u(f,g){g.gradientMap&&(f.gradientMap.value=g.gradientMap)}function d(f,g){f.metalness.value=g.metalness,g.metalnessMap&&(f.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,f.metalnessMapTransform)),f.roughness.value=g.roughness,g.roughnessMap&&(f.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,f.roughnessMapTransform)),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)}function p(f,g,M){f.ior.value=g.ior,g.diffuseRoughness>0&&(f.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),g.sheen>0&&(f.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),f.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(f.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,f.sheenColorMapTransform)),g.sheenRoughnessMap&&(f.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,f.sheenRoughnessMapTransform))),g.clearcoat>0&&(f.clearcoat.value=g.clearcoat,f.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(f.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,f.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(f.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===rn&&f.clearcoatNormalScale.value.negate())),g.dispersion>0&&(f.dispersion.value=g.dispersion),g.retroreflectivity>0&&(f.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(f.iridescence.value=g.iridescence,f.iridescenceIOR.value=g.iridescenceIOR,f.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(f.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,f.iridescenceMapTransform)),g.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),g.transmission>0&&(f.transmission.value=g.transmission,f.transmissionSamplerMap.value=M.texture,f.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(f.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,f.transmissionMapTransform)),f.thickness.value=g.thickness,g.thicknessMap&&(f.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=g.attenuationDistance,f.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(f.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(f.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=g.specularIntensity,f.specularColor.value.copy(g.specularColor),g.specularColorMap&&(f.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,f.specularColorMapTransform)),g.specularIntensityMap&&(f.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,f.specularIntensityMapTransform))}function m(f,g){g.matcap&&(f.matcap.value=g.matcap)}function y(f,g){let M=t.get(g).light;f.referencePosition.value.setFromMatrixPosition(M.matrixWorld),f.nearDistance.value=M.shadow.camera.near,f.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function W3(n,t,e,i){let s={},r={};function a(M,T){let w=T.program;i.uniformBlockBinding(M,w,s[M.id])}function c(M,T){let w=s[M.id];w===void 0&&(m(M),w=o(M),s[M.id]=w,M.addEventListener("dispose",f));let E=T.program;i.updateUBOMapping(M,E);let A=t.render.frame;r[M.id]!==A&&(l(M),r[M.id]=A)}function o(M){let T=n.createBuffer(),w=M.__size,E=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,w,E),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function l(M){let T=s[M.id],w=M.uniforms,E=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let A=0,_=w.length;A<_;A++){let b=w[A];if(Array.isArray(b))for(let D=0,R=b.length;D<R;D++)h(b[D],A,D,E);else h(b,A,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(M,T,w,E){if(d(M,T,w,E)===!0){let A=M.__offset,_=M.value;if(Array.isArray(_)){let b=0;for(let D=0;D<_.length;D++){let R=_[D],N=y(R,!0);u(R,M.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,M.__data)}}function u(M,T,w){typeof M=="number"||typeof M=="boolean"?T[w]=M:M.isMatrix3?(T[w]=M.elements[0],T[w+1]=M.elements[1],T[w+2]=M.elements[2],T[w+3]=0,T[w+4]=M.elements[3],T[w+5]=M.elements[4],T[w+6]=M.elements[5],T[w+7]=0,T[w+8]=M.elements[6],T[w+9]=M.elements[7],T[w+10]=M.elements[8],T[w+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-w),w):M.toArray(T,w)}function d(M,T,w,E){let A=M.value,_=T+"_"+w;if(Array.isArray(A)){E[_]===void 0&&(E[_]=[]);let b=E[_],D=!1;for(let R=0;R<A.length;R++)p(A[R],b,R)===!0&&(D=!0);return D}return p(A,E,_)}function p(M,T,w){if(T[w]===void 0)return typeof M=="number"||typeof M=="boolean"?T[w]=M:ArrayBuffer.isView(M)?T[w]=M.slice():T[w]=M.clone(),!0;{let E=T[w];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return T[w]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(E.equals(M)===!1)return E.copy(M),!0}}return!1}function m(M){let T=M.uniforms,w=0,E=16;for(let _=0,b=T.length;_<b;_++){let D=Array.isArray(T[_])?T[_]:[T[_]];for(let R=0,N=D.length;R<N;R++){let k=D[R],L=Array.isArray(k.value)?k.value:[k.value],B=Array.isArray(T[_])||Array.isArray(k.value),W=w;for(let z=0,tt=L.length;z<tt;z++){let q=L[z],$=y(q,B),ht=w%E,St=ht%$.boundary,jt=ht+St;w+=St,jt!==0&&E-jt<$.storage&&(w+=E-jt),z===0&&(W=w),w+=$.storage}let Z=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new Z((w-W)/Float32Array.BYTES_PER_ELEMENT),k.__offset=W}}let A=w%E;return A>0&&(w+=E-A),M.__size=w,M.__cache={},this}function y(M,T){let w={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(w.boundary=4,w.storage=4):M.isVector2?(w.boundary=8,w.storage=8):M.isVector3||M.isColor?(w.boundary=16,w.storage=12):M.isVector4?(w.boundary=16,w.storage=16):M.isMatrix3?(w.boundary=16,w.storage=48):M.isMatrix4?(w.boundary=16,w.storage=64):M.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(w.boundary=16,w.storage=M.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function f(M){let T=M.target;T.removeEventListener("dispose",f),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:c,dispose:g}}var X3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ei=null;function q3(){return ei===null&&(ei=new ds(X3,16,16,Gi,zn),ei.name="DFG_LUT",ei.minFilter=sn,ei.magFilter=sn,ei.wrapS=$n,ei.wrapT=$n,ei.generateMipmaps=!1,ei.needsUpdate=!0),ei}var hl=class{constructor(t={}){let{canvas:e=Sf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=_n}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let y=p,f=new Set([Tc,wc,bc]),g=new Set([_n,Bn,pr,xs,Sc,Ac]),M=new Uint32Array(4),T=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,A=null,_=[],b=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,k=null,L=null,B=null,W=null;this._outputColorSpace=nn;let Z=0,z=0,tt=null,q=-1,$=null,ht=new be,St=new be,jt=null,Y=new he(0),gt=0,bt=e.width,Ut=e.height,_t=1,H=null,de=null,kt=new be(0,0,bt,Ut),Rt=new be(0,0,bt,Ut),Bt=!1,Dt=new fs,Yt=new nc,Qt=!1,Ee=!1,le=new ye,at=new G,K=new be,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ft=!1;function Vt(){return tt===null?_t:1}let P=i;function re(v,I){return e.getContext(v,I)}let Jt,Wt,it,ie,Tt,Et,S,x,U,nt,et,ut,dt,Q,j,ft,Ct,C,J,st,lt,xt,yt;try{let v={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),P===null){let I="webgl2";if(P=re(I,v),P===null)throw re(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xt()}catch(v){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Ht("WebGLRenderer: "+v.message),v}function Xt(){Jt=new ix(P),Jt.init(),lt=new z3(P,Jt),Wt=new q_(P,Jt,t,lt),it=new O3(P,Jt),Wt.reversedDepthBuffer&&d&&it.buffers.depth.setReversed(!0),L=P.createFramebuffer(),B=P.createFramebuffer(),W=P.createFramebuffer(),ie=new ax(P),Tt=new A3,Et=new B3(P,Jt,it,Tt,Wt,lt,ie),S=new nx(R),x=new rg(P),xt=new W_(P,x),U=new sx(P,x,ie,xt),nt=new cx(P,U,x,xt,ie),C=new ox(P,Wt,Et),j=new $_(Tt),et=new S3(R,S,Jt,Wt,xt,j),ut=new H3(R,Tt),dt=new w3,Q=new I3(Jt),Ct=new H_(R,S,it,nt,m,o),ft=new F3(R,nt,Wt),yt=new W3(P,ie,Wt,it),J=new X_(P,Jt,ie),st=new rx(P,Jt,ie),ie.programs=et.programs,R.capabilities=Wt,R.extensions=Jt,R.properties=Tt,R.renderLists=dt,R.shadowMap=ft,R.state=it,R.info=ie}y!==_n&&(D=new hx(y,e.width,e.height,c,s,r));let rt=new e0(R,P);this.xr=rt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let v=Jt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Jt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(v){v===void 0||v===_t||(_t=v,this.setSize(bt,Ut,!1))},this.getSize=function(v){return v.set(bt,Ut)},this.setSize=function(v,I,X=!0){if(rt.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=v,Ut=I,e.width=Math.floor(v*_t),e.height=Math.floor(I*_t),X===!0&&(e.style.width=v+"px",e.style.height=I+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,v,I)},this.getDrawingBufferSize=function(v){return v.set(bt*_t,Ut*_t).floor()},this.setDrawingBufferSize=function(v,I,X){bt=v,Ut=I,_t=X,e.width=Math.floor(v*X),e.height=Math.floor(I*X),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,v,I)},this.setEffects=function(v){if(y===_n){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let I=0;I<v.length;I++)if(v[I].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(ht)},this.getViewport=function(v){return v.copy(kt)},this.setViewport=function(v,I,X,O){v.isVector4?kt.set(v.x,v.y,v.z,v.w):kt.set(v,I,X,O),it.viewport(ht.copy(kt).multiplyScalar(Vt()).round())},this.getScissor=function(v){return v.copy(Rt)},this.setScissor=function(v,I,X,O){v.isVector4?Rt.set(v.x,v.y,v.z,v.w):Rt.set(v,I,X,O),it.scissor(St.copy(Rt).multiplyScalar(Vt()).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(v){it.setScissorTest(Bt=v)},this.setOpaqueSort=function(v){H=v},this.setTransparentSort=function(v){de=v},this.getClearColor=function(v){return v.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(v=!0,I=!0,X=!0){let O=0;if(v){let V=!1;if(tt!==null){let pt=tt.texture.format;V=f.has(pt)}if(V){let pt=tt.texture.type,Pt=g.has(pt),mt=Ct.getClearColor(),At=Ct.getClearAlpha(),zt=mt.r,qt=mt.g,ae=mt.b;Pt?(M[0]=zt,M[1]=qt,M[2]=ae,M[3]=At,P.clearBufferuiv(P.COLOR,0,M)):(T[0]=zt,T[1]=qt,T[2]=ae,T[3]=At,P.clearBufferiv(P.COLOR,0,T))}else O|=P.COLOR_BUFFER_BIT}I&&(O|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(O|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&P.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),k=v},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),D!==null&&D.dispose(),Ct.dispose(),dt.dispose(),Q.dispose(),Et.dispose(),Tt.dispose(),S.dispose(),nt.dispose(),U.dispose(),xt.dispose(),yt.dispose(),et.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",td),rt.removeEventListener("sessionend",ed),is.stop()};function te(v){v.preventDefault(),aa("WebGLRenderer: Context Lost."),N=!0}function Nt(){aa("WebGLRenderer: Context Restored."),N=!1;let v=ie.autoReset,I=ft.enabled,X=ft.autoUpdate,O=ft.needsUpdate,V=ft.type;Xt(),ie.autoReset=v,ft.enabled=I,ft.autoUpdate=X,ft.needsUpdate=O,ft.type=V}function vt(v){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function ee(v){let I=v.target;I.removeEventListener("dispose",ee),De(I)}function De(v){Dn(v),Tt.remove(v)}function Dn(v){let I=Tt.get(v).programs;I!==void 0&&(I.forEach(function(X){et.releaseProgram(X)}),(v.isShaderMaterial||v.isNodeMaterial)&&et.releaseShaderCache(v))}this.renderBufferDirect=function(v,I,X,O,V,pt){I===null&&(I=wt);let Pt=V.isMesh&&V.matrixWorld.determinantAffine()<0,mt=c1(v,I,X,O,V);it.setMaterial(O,Pt);let At=X.index,zt=1;if(O.wireframe===!0){if(At=U.getWireframeAttribute(X),At===void 0)return;zt=2}let qt=X.drawRange,ae=X.attributes.position,Lt=qt.start*zt,se=(qt.start+qt.count)*zt;pt!==null&&(Lt=Math.max(Lt,pt.start*zt),se=Math.min(se,(pt.start+pt.count)*zt)),At!==null?(Lt=Math.max(Lt,0),se=Math.min(se,At.count)):ae!=null&&(Lt=Math.max(Lt,0),se=Math.min(se,ae.count));let Pe=se-Lt;if(Pe<0||Pe===1/0)return;xt.setup(V,O,mt,X,At);let ve,xe=J;if(At!==null&&(ve=x.get(At),xe=st,xe.setIndex(ve)),V.isMesh)O.wireframe===!0?(it.setLineWidth(O.wireframeLinewidth*Vt()),xe.setMode(P.LINES)):xe.setMode(P.TRIANGLES);else if(V.isLine){let We=O.linewidth;We===void 0&&(We=1),it.setLineWidth(We*Vt()),V.isLineSegments?xe.setMode(P.LINES):V.isLineLoop?xe.setMode(P.LINE_LOOP):xe.setMode(P.LINE_STRIP)}else V.isPoints?xe.setMode(P.POINTS):V.isSprite&&xe.setMode(P.TRIANGLES);if(V.isBatchedMesh)if(Jt.get("WEBGL_multi_draw"))xe.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let We=V._multiDrawStarts,It=V._multiDrawCounts,tn=V._multiDrawCount,ge=At?x.get(At).bytesPerElement:1,ss=Tt.get(O).currentProgram.getUniforms();for(let Xe=0;Xe<tn;Xe++)ss.setValue(P,"_gl_DrawID",Xe),xe.render(We[Xe]/ge,It[Xe])}else if(V.isInstancedMesh)xe.renderInstances(Lt,Pe,V.count);else if(X.isInstancedBufferGeometry){let We=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,It=Math.min(X.instanceCount,We);xe.renderInstances(Lt,Pe,It)}else xe.render(Lt,Pe)};function j0(v,I,X,O){k!==null&&v.isNodeMaterial&&k.setObject(O,v),Qt===!0&&j.setState(v,X,!1),v.transparent===!0&&v.side===Qn&&v.forceSinglePass===!1?(v.side=rn,v.needsUpdate=!0,Yr(v,I,O),v.side=ki,v.needsUpdate=!0,Yr(v,I,O),v.side=Qn):Yr(v,I,O)}this.compile=function(v,I,X=null){X===null&&(X=v),k!==null&&k.renderStart(v,I,X),A=Q.get(X),A.init(I),b.push(A),X.traverseVisible(function(V){V.isLight&&V.layers.test(I.layers)&&(A.pushLight(V),V.castShadow&&A.pushShadow(V))}),v!==X&&v.traverseVisible(function(V){V.isLight&&V.layers.test(I.layers)&&(A.pushLight(V),V.castShadow&&A.pushShadow(V))}),A.setupLights(),k!==null&&k.updateLights(A.state.lightsArray),Ee=this.localClippingEnabled,Qt=j.init(this.clippingPlanes,Ee),Qt===!0&&j.setGlobalState(this.clippingPlanes,I),k!==null&&ft.render(A.state.shadowsArray,X,I);let O=new Set;return v.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let pt=V.material;if(pt)if(Array.isArray(pt))for(let Pt=0;Pt<pt.length;Pt++){let mt=pt[Pt];j0(mt,X,I,V),O.add(mt)}else j0(pt,X,I,V),O.add(pt)}),A=b.pop(),k!==null&&k.renderEnd(),O},this.compileAsync=function(v,I,X=null){let O=this.compile(v,I,X);return new Promise(V=>{function pt(){if(O.forEach(function(Pt){let At=Tt.get(Pt).currentProgram;(At===void 0||At.isReady())&&O.delete(Pt)}),O.size===0){V(v);return}setTimeout(pt,10)}Jt.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Eh=null;function a1(v){Eh&&Eh(v)}function td(){is.stop()}function ed(){is.start()}let is=new tp;is.setAnimationLoop(a1),typeof self<"u"&&is.setContext(self),this.setAnimationLoop=function(v){Eh=v,rt.setAnimationLoop(v),v===null?is.stop():is.start()},rt.addEventListener("sessionstart",td),rt.addEventListener("sessionend",ed),this.render=function(v,I){if(I!==void 0&&I.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;k!==null&&k.renderStart(v,I);let X=rt.enabled===!0&&rt.isPresenting===!0,O=D!==null&&(tt===null||X)&&D.begin(R,tt);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(I),I=rt.getCamera()),v.isScene===!0&&v.onBeforeRender(R,v,I,tt),A=Q.get(v,b.length),A.init(I),A.state.textureUnits=Et.getTextureUnits(),b.push(A),le.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?Yt.setFromArrayCamera(I):Dt.setFromProjectionMatrix(le,bn,I.reversedDepth),Ee=this.localClippingEnabled,Qt=j.init(this.clippingPlanes,Ee),E=dt.get(v,_.length),E.init(),_.push(E),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let Pt=R.xr.getDepthSensingMesh();Pt!==null&&Rh(Pt,I,-1/0,R.sortObjects)}Rh(v,I,0,R.sortObjects),E.finish(),k!==null&&k.updateLights(A.state.lightsArray),R.sortObjects===!0&&E.sort(H,de),Ft=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Ft&&Ct.addToRenderList(E,v),this.info.autoReset===!0&&this.info.reset(),Qt===!0&&j.beginShadows();let V=A.state.shadowsArray;if(ft.render(V,v,I),Qt===!0&&j.endShadows(),(O&&D.hasRenderPass())===!1){let Pt=E.opaque,mt=E.transmissive;if(A.setupLights(),I.isArrayCamera){let At=I.cameras;if(mt.length>0)for(let zt=0,qt=At.length;zt<qt;zt++){let ae=At[zt];id(Pt,mt,v,ae)}Ft&&Ct.render(v);for(let zt=0,qt=At.length;zt<qt;zt++){let ae=At[zt];nd(E,v,ae,ae.viewport)}}else mt.length>0&&id(Pt,mt,v,I),Ft&&Ct.render(v),nd(E,v,I)}tt!==null&&z===0&&(Et.updateMultisampleRenderTarget(tt),Et.updateRenderTargetMipmap(tt)),O&&D.end(R),v.isScene===!0&&v.onAfterRender(R,v,I),xt.resetDefaultState(),q=-1,$=null,b.pop(),b.length>0?(A=b[b.length-1],Et.setTextureUnits(A.state.textureUnits),Qt===!0&&j.setGlobalState(R.clippingPlanes,A.state.camera)):A=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,k!==null&&k.renderEnd()};function Rh(v,I,X,O){if(v.visible===!1)return;if(v.layers.test(I.layers)){if(v.isGroup)X=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(I);else if(v.isLight)A.pushLight(v),v.castShadow&&A.pushShadow(v);else if(v.isSprite){let Pt=I.isArrayCamera?Yt:Dt;if(!v.frustumCulled||v.intersectsFrustum(Pt)){O&&K.setFromMatrixPosition(v.matrixWorld).applyMatrix4(le);let mt=nt.update(v),At=v.material;At.visible&&E.push(v,mt,At,X,K.z,null,I)}}else if(v.isMesh||v.isLine||v.isPoints){let Pt=I.isArrayCamera?Yt:Dt;if(!v.frustumCulled||v.intersectsFrustum(Pt)){let mt=nt.update(v),At=v.material;if(O&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),K.copy(v.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),K.copy(mt.boundingSphere.center)),K.applyMatrix4(v.matrixWorld).applyMatrix4(le)),Array.isArray(At)){let zt=mt.groups;for(let qt=0,ae=zt.length;qt<ae;qt++){let Lt=zt[qt],se=At[Lt.materialIndex];se&&se.visible&&E.push(v,mt,se,X,K.z,Lt,I)}}else At.visible&&E.push(v,mt,At,X,K.z,null,I)}}}let pt=v.children;for(let Pt=0,mt=pt.length;Pt<mt;Pt++)Rh(pt[Pt],I,X,O)}function nd(v,I,X,O){let{opaque:V,transmissive:pt,transparent:Pt}=v;A.setupLightsView(X),Qt===!0&&j.setGlobalState(R.clippingPlanes,X),O&&it.viewport(ht.copy(O)),V.length>0&&ro(V,I,X),pt.length>0&&ro(pt,I,X),Pt.length>0&&ro(Pt,I,X),it.buffers.depth.setTest(!0),it.buffers.depth.setMask(!0),it.buffers.color.setMask(!0),it.setPolygonOffset(!1)}function id(v,I,X,O){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[O.id]===void 0){let Lt=Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[O.id]=new mn(1,1,{generateMipmaps:!0,type:Lt?zn:_n,minFilter:_s,samples:Math.max(4,Wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oe.workingColorSpace})}let pt=A.state.transmissionRenderTarget[O.id],Pt=O.viewport||ht;pt.setSize(Pt.z*R.transmissionResolutionScale,Pt.w*R.transmissionResolutionScale);let mt=R.getRenderTarget(),At=R.getActiveCubeFace(),zt=R.getActiveMipmapLevel();R.setRenderTarget(pt),R.getClearColor(Y),gt=R.getClearAlpha(),gt<1&&R.setClearColor(16777215,.5),R.clear(),Ft&&Ct.render(X);let qt=R.toneMapping;R.toneMapping=jn;let ae=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),A.setupLightsView(O),Qt===!0&&j.setGlobalState(R.clippingPlanes,O),ro(v,X,O),Et.updateMultisampleRenderTarget(pt),Et.updateRenderTargetMipmap(pt),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let se=0,Pe=I.length;se<Pe;se++){let ve=I[se],{object:xe,geometry:We,material:It,group:tn}=ve;if(It.side===Qn&&xe.layers.test(O.layers)){let ge=It.side;It.side=rn,It.needsUpdate=!0,sd(xe,X,O,We,It,tn),It.side=ge,It.needsUpdate=!0,Lt=!0}}Lt===!0&&(Et.updateMultisampleRenderTarget(pt),Et.updateRenderTargetMipmap(pt))}R.setRenderTarget(mt,At,zt),R.setClearColor(Y,gt),ae!==void 0&&(O.viewport=ae),R.toneMapping=qt}function ro(v,I,X){let O=I.isScene===!0?I.overrideMaterial:null;for(let V=0,pt=v.length;V<pt;V++){let Pt=v[V],{object:mt,geometry:At,group:zt}=Pt,qt=Pt.material;qt.allowOverride===!0&&O!==null&&(qt=O),mt.layers.test(X.layers)&&sd(mt,I,X,At,qt,zt)}}function sd(v,I,X,O,V,pt){k!==null&&V.isNodeMaterial&&k.setObject(v,V),v.onBeforeRender(R,I,X,O,V,pt),v.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),V.onBeforeRender(R,I,X,O,v,pt),V.transparent===!0&&V.side===Qn&&V.forceSinglePass===!1?(V.side=rn,V.needsUpdate=!0,R.renderBufferDirect(X,I,O,V,v,pt),V.side=ki,V.needsUpdate=!0,R.renderBufferDirect(X,I,O,V,v,pt),V.side=Qn):R.renderBufferDirect(X,I,O,V,v,pt),v.onAfterRender(R,I,X,O,V,pt)}function rd(v){let I=0;for(let X of v)X.texture!==null&&I++;return I}function Yr(v,I,X){I.isScene!==!0&&(I=wt);let O=Tt.get(v),V=A.state.lights,pt=A.state.shadowsArray,Pt=V.state.version,mt=et.getParameters(v,V.state,pt,I,X,A.state.lightProbeGridArray),At=et.getProgramCacheKey(mt),zt=O.programs;O.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,O.fog=I.fog;let qt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;O.envMap=S.get(v.envMap||O.environment,qt),O.envMapRotation=O.environment!==null&&v.envMap===null?I.environmentRotation:v.envMapRotation,zt===void 0&&(v.addEventListener("dispose",ee),zt=new Map,O.programs=zt,O.programVariants=new Map);let ae=zt.get(At);if(ae!==void 0){if(O.currentProgram===ae&&O.lightsStateVersion===Pt)return od(v,mt),ae}else mt.uniforms=et.getUniforms(v),k!==null&&v.isNodeMaterial&&k.build(v,X,mt),v.onBeforeCompile(mt,R),ae=et.acquireProgram(mt,At),zt.set(At,ae),O.uniforms=mt.uniforms;let Lt=O.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Lt.clippingPlanes=j.uniform),od(v,mt),O.needsLights=h1(v),O.lightsStateVersion=Pt,O.needsLights&&(Lt.ambientLightColor.value=V.state.ambient,Lt.sunLights.value=V.state.sun,Lt.sunLightShadows.value=V.state.sunShadow,Lt.directionalLights.value=V.state.directional,Lt.directionalLightShadows.value=V.state.directionalShadow,Lt.spotLights.value=V.state.spot,Lt.spotLightShadows.value=V.state.spotShadow,Lt.rectAreaLights.value=V.state.rectArea,Lt.ltc_1.value=V.state.rectAreaLTC1,Lt.ltc_2.value=V.state.rectAreaLTC2,Lt.pointLights.value=V.state.point,Lt.pointLightShadows.value=V.state.pointShadow,Lt.hemisphereLights.value=V.state.hemi,Lt.sunShadowMatrix.value=V.state.sunShadowMatrix,Lt.sunShadowCascade.value=V.state.sunShadowCascade,Lt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Lt.spotLightMatrix.value=V.state.spotLightMatrix,Lt.spotLightMap.value=V.state.spotLightMap,Lt.pointShadowMatrix.value=V.state.pointShadowMatrix),O.numLightProbeGrids=rd(A.state.lightProbeGridArray),O.currentProgram=ae,O.uniformsList=null,ae}function o1(v,I,X,O,V){let pt=Tt.get(v),Pt=pt.currentProgram.id+","+O+","+V,mt=pt.programVariants.get(Pt);return mt===void 0?(mt=Yr(v,I,X),pt.programVariants.set(Pt,mt)):(pt.currentProgram=mt,pt.uniformsList=null,pt.outputColorSpace=O,pt.toneMapping=V),mt}function ad(v){if(v.uniformsList===null){let I=v.currentProgram.getUniforms();v.uniformsList=mr.seqWithValue(I.seq,v.uniforms)}return v.uniformsList}function od(v,I){let X=Tt.get(v);X.outputColorSpace=I.outputColorSpace,X.batching=I.batching,X.batchingColor=I.batchingColor,X.instancing=I.instancing,X.instancingColor=I.instancingColor,X.instancingMorph=I.instancingMorph,X.skinning=I.skinning,X.morphTargets=I.morphTargets,X.morphNormals=I.morphNormals,X.morphColors=I.morphColors,X.morphTargetsCount=I.morphTargetsCount,X.numClippingPlanes=I.numClippingPlanes,X.numIntersection=I.numClipIntersection,X.vertexAlphas=I.vertexAlphas,X.vertexTangents=I.vertexTangents,X.toneMapping=I.toneMapping}function c1(v,I,X,O,V){I.isScene!==!0&&(I=wt),Et.resetTextureUnits();let pt=I.fog,Pt=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?I.environment:null,mt=tt===null?R.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:oe.workingColorSpace,At=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,zt=S.get(O.envMap||Pt,At),qt=O.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ae=!!X.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Lt=!!X.morphAttributes.position,se=!!X.morphAttributes.normal,Pe=!!X.morphAttributes.color,ve=jn;O.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(ve=R.toneMapping);let xe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,We=xe!==void 0?xe.length:0,It=Tt.get(O),tn=A.state.lights;if(Qt===!0&&(Ee===!0||v!==$)){let Se=v===$&&O.id===q;j.setState(O,v,Se)}let ge=!1,ss=!1;O.version===It.__version?It.needsLights&&It.lightsStateVersion!==tn.state.version||V.isBatchedMesh&&It.batching===!1||!V.isBatchedMesh&&It.batching===!0||V.isBatchedMesh&&It.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&It.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&It.instancing===!1||!V.isInstancedMesh&&It.instancing===!0||V.isSkinnedMesh&&It.skinning===!1||!V.isSkinnedMesh&&It.skinning===!0||V.isInstancedMesh&&It.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&It.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&It.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&It.instancingMorph===!1&&V.morphTexture!==null||It.envMap!==zt||O.fog===!0&&It.fog!==pt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==j.numPlanes||It.numIntersection!==j.numIntersection)||It.vertexAlphas!==qt||It.vertexTangents!==ae||It.morphTargets!==Lt||It.morphNormals!==se||It.morphColors!==Pe||It.morphTargetsCount!==We||It.numLightProbeGrids!==rd(A.state.lightProbeGridArray)?ge=!0:(It.outputColorSpace!==mt||It.toneMapping!==ve)&&(ss=!0):(ge=!0,It.__version=O.version);let Xe=It.currentProgram;(ge===!0||ss===!0)&&(Xe=ss===!0?o1(O,I,V,mt,ve):Yr(O,I,V),k&&O.isNodeMaterial&&k.onUpdateProgram(O,Xe,It));let ao=!1,Pi=!1,rs=!1,pe=Xe.getUniforms(),ze=It.uniforms;if(it.useProgram(Xe.program)&&(ao=!0,Pi=!0,rs=!0),O.id!==q&&(q=O.id,Pi=!0),ao||$!==v){it.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),pe.setValue(P,"projectionMatrix",v.projectionMatrix),pe.setValue(P,"viewMatrix",v.matrixWorldInverse);let Ue=pe.map.cameraPosition;Ue!==void 0&&Ue.setValue(P,at.setFromMatrixPosition(v.matrixWorld)),Wt.logarithmicDepthBuffer&&pe.setValue(P,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&pe.setValue(P,"isOrthographic",v.isOrthographicCamera===!0),$!==v&&($=v,Pi=!0,rs=!0)}if(It.needsLights&&(tn.state.sunShadowMap.length>0&&pe.setValue(P,"sunShadowMap",tn.state.sunShadowMap,Et),tn.state.directionalShadowMap.length>0&&pe.setValue(P,"directionalShadowMap",tn.state.directionalShadowMap,Et),tn.state.spotShadowMap.length>0&&pe.setValue(P,"spotShadowMap",tn.state.spotShadowMap,Et),tn.state.pointShadowMap.length>0&&pe.setValue(P,"pointShadowMap",tn.state.pointShadowMap,Et)),V.isSkinnedMesh){pe.setOptional(P,V,"bindMatrix"),pe.setOptional(P,V,"bindMatrixInverse");let Se=V.skeleton;Se&&(Se.boneTexture===null&&Se.computeBoneTexture(),pe.setValue(P,"boneTexture",Se.boneTexture,Et))}V.isBatchedMesh&&(pe.setOptional(P,V,"batchingTexture"),pe.setValue(P,"batchingTexture",V._matricesTexture,Et),pe.setOptional(P,V,"batchingIdTexture"),pe.setValue(P,"batchingIdTexture",V._indirectTexture,Et),pe.setOptional(P,V,"batchingColorTexture"),V._colorsTexture!==null&&pe.setValue(P,"batchingColorTexture",V._colorsTexture,Et));let Ln=X.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&C.update(V,X,Xe),(Pi||It.receiveShadow!==V.receiveShadow)&&(It.receiveShadow=V.receiveShadow,pe.setValue(P,"receiveShadow",V.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&I.environment!==null&&(ze.envMapIntensity.value=I.environmentIntensity),ze.dfgLUT!==void 0&&(ze.dfgLUT.value=q3()),Pi){if(pe.setValue(P,"toneMappingExposure",R.toneMappingExposure),It.needsLights&&l1(ze,rs),pt&&O.fog===!0&&ut.refreshFogUniforms(ze,pt),ut.refreshMaterialUniforms(ze,O,_t,Ut,A.state.transmissionRenderTarget[v.id]),It.needsLights&&It.numLightProbeGrids>0){let Se=w,Ue=0;for(let Wn of A.state.lightProbeGridArray)Wn.texture!==null&&(Se.textures[Ue]=Wn.texture,Se.min[Ue]=Wn.boundingBox.min,Se.max[Ue]=Wn.boundingBox.max,Se.resolution[Ue]=Wn.resolution,Se.intensity[Ue]=Wn.intensity,Ue++);for(let Wn in Se)Se[Wn].length=Ue;ze.probesSH.value=Se.textures,ze.probesMin.value=Se.min,ze.probesMax.value=Se.max,ze.probesResolution.value=Se.resolution,ze.probesIntensity.value=Se.intensity}mr.upload(P,ad(It),ze,Et)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(mr.upload(P,ad(It),ze,Et),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&pe.setValue(P,"center",V.center),pe.setValue(P,"modelViewMatrix",V.modelViewMatrix),pe.setValue(P,"normalMatrix",V.normalMatrix),pe.setValue(P,"modelMatrix",V.matrixWorld),O.uniformsGroups!==void 0){let Se=O.uniformsGroups;for(let Ue=0,Wn=Se.length;Ue<Wn;Ue++){let ld=Se[Ue];yt.update(ld,Xe),yt.bind(ld,Xe)}}return Xe}function l1(v,I){v.ambientLightColor.needsUpdate=I,v.sunLights.needsUpdate=I,v.sunLightShadows.needsUpdate=I,v.directionalLights.needsUpdate=I,v.directionalLightShadows.needsUpdate=I,v.pointLights.needsUpdate=I,v.pointLightShadows.needsUpdate=I,v.spotLights.needsUpdate=I,v.spotLightShadows.needsUpdate=I,v.rectAreaLights.needsUpdate=I,v.hemisphereLights.needsUpdate=I}function h1(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(v,I,X){let O=Tt.get(v);O.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Tt.get(v.texture).__webglTexture=I,Tt.get(v.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:X,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,I){let X=Tt.get(v);X.__webglFramebuffer=I,X.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(v,I=0,X=0){tt=v,Z=I,z=X;let O=null,V=!1,pt=!1;if(v){let mt=Tt.get(v);if(mt.__useDefaultFramebuffer!==void 0){it.bindFramebuffer(P.FRAMEBUFFER,mt.__webglFramebuffer),ht.copy(v.viewport),St.copy(v.scissor),jt=v.scissorTest,it.viewport(ht),it.scissor(St),it.setScissorTest(jt),q=-1;return}else if(mt.__webglFramebuffer===void 0)Et.setupRenderTarget(v);else if(mt.__hasExternalTextures)Et.rebindTextures(v,Tt.get(v.texture).__webglTexture,Tt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let qt=v.depthTexture;if(mt.__boundDepthTexture!==qt){if(qt!==null&&Tt.has(qt)&&(v.width!==qt.image.width||v.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Et.setupDepthRenderbuffer(v)}}let At=v.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(pt=!0);let zt=Tt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(zt[I])?O=zt[I][X]:O=zt[I],V=!0):v.samples>0&&Et.useMultisampledRTT(v)===!1?O=Tt.get(v).__webglMultisampledFramebuffer:Array.isArray(zt)?O=zt[X]:O=zt,ht.copy(v.viewport),St.copy(v.scissor),jt=v.scissorTest}else ht.copy(kt).multiplyScalar(_t).round(),St.copy(Rt).multiplyScalar(_t).round(),jt=Bt;if(X!==0&&(O=L),it.bindFramebuffer(P.FRAMEBUFFER,O)&&it.drawBuffers(v,O),it.viewport(ht),it.scissor(St),it.setScissorTest(jt),V){let mt=Tt.get(v.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+I,mt.__webglTexture,X)}else if(pt){let mt=I;for(let At=0;At<v.textures.length;At++){let zt=Tt.get(v.textures[At]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+At,zt.__webglTexture,X,mt)}}else if(v!==null&&X!==0){let mt=Tt.get(v.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,mt.__webglTexture,X)}q=-1};function cd(v){let I=Tt.get(v);return(I.__readFormat!==v.format||I.__readType!==v.type)&&(I.__readFormat=v.format,I.__readType=v.type,I.__formatReadable=Wt.textureFormatReadable(v.format),I.__typeReadable=Wt.textureTypeReadable(v.type)),I}this.readRenderTargetPixels=function(v,I,X,O,V,pt,Pt,mt=0){if(!(v&&v.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Tt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Pt!==void 0&&(At=At[Pt]),Array.isArray(At)&&(At=At[0]),At){let zt=it.getBoundFramebuffer(P.READ_FRAMEBUFFER);it.bindFramebuffer(P.READ_FRAMEBUFFER,At);try{let qt=v.textures[mt],ae=qt.format,Lt=qt.type;v.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+mt);let se=cd(qt);if(se.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(se.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=v.width-O&&X>=0&&X<=v.height-V&&P.readPixels(I,X,O,V,lt.convert(ae),lt.convert(Lt),pt)}finally{it.bindFramebuffer(P.READ_FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(v,I,X,O,V,pt,Pt,mt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Tt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Pt!==void 0&&(At=At[Pt]),Array.isArray(At)&&(At=At[0]),At)if(I>=0&&I<=v.width-O&&X>=0&&X<=v.height-V){let zt=it.getBoundFramebuffer(P.READ_FRAMEBUFFER);it.bindFramebuffer(P.READ_FRAMEBUFFER,At);let qt=v.textures[mt],ae=qt.format,Lt=qt.type;v.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+mt);let se=cd(qt);if(se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pe=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Pe),P.bufferData(P.PIXEL_PACK_BUFFER,pt.byteLength,P.STREAM_READ),P.readPixels(I,X,O,V,lt.convert(ae),lt.convert(Lt),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),it.bindFramebuffer(P.READ_FRAMEBUFFER,zt);let ve=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await bf(P,ve,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Pe),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,pt),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(Pe),P.deleteSync(ve),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,I=null,X=0){let O=Math.pow(2,-X),V=Math.floor(v.image.width*O),pt=Math.floor(v.image.height*O),Pt=I!==null?I.x:0,mt=I!==null?I.y:0;Et.setTexture2D(v,0),it.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,X,0,0,Pt,mt,V,pt),it.unbindTexture()},this.copyTextureToTexture=function(v,I,X=null,O=null,V=0,pt=0){let Pt,mt,At,zt,qt,ae,Lt,se,Pe,ve=v.isCompressedTexture?v.mipmaps[pt]:v.image;if(X!==null)Pt=X.max.x-X.min.x,mt=X.max.y-X.min.y,At=X.isBox3?X.max.z-X.min.z:1,zt=X.min.x,qt=X.min.y,ae=X.isBox3?X.min.z:0;else{let pe=Math.pow(2,-V);Pt=Math.floor(v.width*pe),mt=Math.floor(v.height*pe),v.isDataArrayTexture?At=ve.depth:v.isData3DTexture?At=Math.floor(ve.depth*pe):At=1,zt=0,qt=0,ae=0}O!==null?(Lt=O.x,se=O.y,Pe=O.z):(Lt=0,se=0,Pe=0);let xe=lt.convert(I.format),We=lt.convert(I.type),It;I.isData3DTexture?(Et.setTexture3D(I,0),It=P.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Et.setTexture2DArray(I,0),It=P.TEXTURE_2D_ARRAY):(Et.setTexture2D(I,0),It=P.TEXTURE_2D),it.activeTexture(P.TEXTURE0),it.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,I.flipY),it.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),it.pixelStorei(P.UNPACK_ALIGNMENT,I.unpackAlignment);let tn=it.getParameter(P.UNPACK_ROW_LENGTH),ge=it.getParameter(P.UNPACK_IMAGE_HEIGHT),ss=it.getParameter(P.UNPACK_SKIP_PIXELS),Xe=it.getParameter(P.UNPACK_SKIP_ROWS),ao=it.getParameter(P.UNPACK_SKIP_IMAGES);it.pixelStorei(P.UNPACK_ROW_LENGTH,ve.width),it.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ve.height),it.pixelStorei(P.UNPACK_SKIP_PIXELS,zt),it.pixelStorei(P.UNPACK_SKIP_ROWS,qt),it.pixelStorei(P.UNPACK_SKIP_IMAGES,ae);let Pi=v.isDataArrayTexture||v.isData3DTexture,rs=I.isDataArrayTexture||I.isData3DTexture;if(v.isDepthTexture){let pe=Tt.get(v),ze=Tt.get(I),Ln=Tt.get(pe.__renderTarget),Se=Tt.get(ze.__renderTarget);it.bindFramebuffer(P.READ_FRAMEBUFFER,Ln.__webglFramebuffer),it.bindFramebuffer(P.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Ue=0;Ue<At;Ue++)Pi&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Tt.get(v).__webglTexture,V,ae+Ue),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Tt.get(I).__webglTexture,pt,Pe+Ue)),P.blitFramebuffer(zt,qt,zt+Pt,qt+mt,Lt,se,Lt+Pt,se+mt,P.DEPTH_BUFFER_BIT,P.NEAREST);it.bindFramebuffer(P.READ_FRAMEBUFFER,null),it.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(V!==0||v.isRenderTargetTexture||Tt.has(v)){let pe=Tt.get(v),ze=Tt.get(I);it.bindFramebuffer(P.READ_FRAMEBUFFER,B),it.bindFramebuffer(P.DRAW_FRAMEBUFFER,W);for(let Ln=0;Ln<At;Ln++)Pi?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,pe.__webglTexture,V,ae+Ln):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,pe.__webglTexture,V),rs?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ze.__webglTexture,pt,Pe+Ln):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ze.__webglTexture,pt),V!==0?P.blitFramebuffer(zt,qt,zt+Pt,qt+mt,Lt,se,Lt+Pt,se+mt,P.COLOR_BUFFER_BIT,P.NEAREST):rs?P.copyTexSubImage3D(It,pt,Lt,se,Pe+Ln,zt,qt,Pt,mt):P.copyTexSubImage2D(It,pt,Lt,se,zt,qt,Pt,mt);it.bindFramebuffer(P.READ_FRAMEBUFFER,null),it.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else rs?v.isDataTexture||v.isData3DTexture?P.texSubImage3D(It,pt,Lt,se,Pe,Pt,mt,At,xe,We,ve.data):I.isCompressedArrayTexture?P.compressedTexSubImage3D(It,pt,Lt,se,Pe,ve.width,ve.height,At,xe,ve.data):P.texSubImage3D(It,pt,Lt,se,Pe,Pt,mt,At,xe,We,ve):v.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,pt,Lt,se,Pt,mt,xe,We,ve.data):v.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,pt,Lt,se,ve.width,ve.height,xe,ve.data):P.texSubImage2D(P.TEXTURE_2D,pt,Lt,se,Pt,mt,xe,We,ve);it.pixelStorei(P.UNPACK_ROW_LENGTH,tn),it.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ge),it.pixelStorei(P.UNPACK_SKIP_PIXELS,ss),it.pixelStorei(P.UNPACK_SKIP_ROWS,Xe),it.pixelStorei(P.UNPACK_SKIP_IMAGES,ao),pt===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&P.generateMipmap(It),it.unbindTexture()},this.initRenderTarget=function(v){Tt.get(v).__webglFramebuffer===void 0&&Et.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Et.setTextureCube(v,0):v.isData3DTexture?Et.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Et.setTexture2DArray(v,0):Et.setTexture2D(v,0),it.unbindTexture()},this.resetState=function(){Z=0,z=0,tt=null,it.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};$a();var _m=["Pratipada","Dwitiya","Tritiya","Chaturthi","Panchami","Shashthi","Saptami","Ashtami","Navami","Dashami","Ekadashi","Dwadashi","Trayodashi","Chaturdashi"],xm=["\u092A\u094D\u0930\u0924\u093F\u092A\u0926\u093E","\u0926\u094D\u0935\u093F\u0924\u0940\u092F\u093E","\u0924\u0943\u0924\u0940\u092F\u093E","\u091A\u0924\u0941\u0930\u094D\u0925\u0940","\u092A\u0902\u091A\u092E\u0940","\u0937\u0937\u094D\u0920\u0940","\u0938\u092A\u094D\u0924\u092E\u0940","\u0905\u0937\u094D\u091F\u092E\u0940","\u0928\u0935\u092E\u0940","\u0926\u0936\u092E\u0940","\u090F\u0915\u093E\u0926\u0936\u0940","\u0926\u094D\u0935\u093E\u0926\u0936\u0940","\u0924\u094D\u0930\u092F\u094B\u0926\u0936\u0940","\u091A\u0924\u0941\u0930\u094D\u0926\u0936\u0940"],ah=[..._m,"Purnima",..._m,"Amavasya"],ym=[...xm,"\u092A\u0942\u0930\u094D\u0923\u093F\u092E\u093E",...xm,"\u0905\u092E\u093E\u0935\u0938\u094D\u092F\u093E"],zr=["Ashwini","Bharani","Krittika","Rohini","Mrigashira","Ardra","Punarvasu","Pushya","Ashlesha","Magha","Purva Phalguni","Uttara Phalguni","Hasta","Chitra","Swati","Vishakha","Anuradha","Jyeshtha","Mula","Purva Ashadha","Uttara Ashadha","Shravana","Dhanishta","Shatabhisha","Purva Bhadrapada","Uttara Bhadrapada","Revati"],vm=["Sheratan in the Ram","three stars in the Ram","the Pleiades","Aldebaran","the head of Orion","Betelgeuse","Castor and Pollux","the middle of the Crab","the head of the Water Snake","Regulus","the back of the Lion","Denebola","the Crow","Spica","Arcturus","the Scales","the head of the Scorpion","Antares","the tail of the Scorpion","the bow of the Archer","the Archer","Altair","the Dolphin","the Water Bearer","the Square of Pegasus","the Square of Pegasus","the Fishes"],k0=["Chaitra","Vaishakha","Jyeshtha","Ashadha","Shravana","Bhadrapada","Ashwin","Kartik","Margashirsha","Pausha","Magha","Phalguna"],Uv=n=>n+(n>10&&n<14?"th":["th","st","nd","rd"][n%10]||"th"),V0=n=>n===14?"Full Moon day":n===29?"New Moon day":`The ${Uv(n%15+1)} day after the ${n<15?"new":"full"} Moon`,G0=[[/^Sankashti|^Sakat/,"Sankashti Chaturthi",n=>`A monthly fast for Ganesha. People eat after they see the Moon${n.moonrise?`, which rises at ${n.moonrise}`:""}.`,1],[/^Karwa Chauth$/,"Karwa Chauth",n=>`Married women fast from sunrise until they see the Moon${n.moonrise?`, which rises at ${n.moonrise}`:""}.`,2],[/^Vinayaka Chaturthi/,"Vinayaka Chaturthi","A monthly day of prayer to Ganesha.",1],[/^Pradosham/,"Pradosh","Prayers to Shiva in the hours after sunset.",1],[/^Masik Shivaratri/,"Masik Shivaratri","The monthly night of Shiva, with a fast and an evening prayer.",1],[/^Nirjala Ekadashi/,"Nirjala Ekadashi","A fast for Vishnu.",1],[/^Devshayani/,"Devshayani Ekadashi","A fast for Vishnu, who goes to sleep for four months in the old story.",1],[/^Devutthana/,"Devutthana Ekadashi","A fast for Vishnu, who wakes from his long sleep in the old story. The wedding season starts.",1],[/^(?!Gauna|Ekadashi).*Ekadashi/,n=>n.replace(/ \(.*/,""),"A fast for Vishnu on the 11th day of the Moon.",1],[/^Lohri/,"Lohri","A bonfire festival from Punjab with songs, sesame sweets and popcorn.",2],[/^Makar Sankranti/,"Makar Sankranti and Pongal","A harvest festival. It follows the Sun and not the Moon, so the date hardly moves.",2],[/^Mauni Amavasya/,"Mauni Amavasya","A day of silence and of bathing in holy rivers.",1],[/^Vasant Panchami/,"Vasant Panchami","Spring arrives. People wear yellow and pray to Saraswati.",2],[/^Thai Pusam/,"Thai Pusam","A festival for Murugan.",2],[/^Maha Shivaratri/,"Maha Shivaratri","The great night of Shiva. People fast and stay awake all night.",2],[/^Holika Dahan/,"Holika Dahan","Bonfires on the evening before Holi.",2],[/^Holi \(/,"Holi","The festival of colours.",2],[/^Ugadi/,"Ugadi and Gudi Padwa","New Year in several parts of India.",2],[/^Chaitra Navratri Ghata/,"Chaitra Navratri begins","Nine nights for the goddess Durga in spring.",2],[/^Tamil Puthandu/,"Puthandu","The Tamil New Year.",2],[/^Vaisakhi/,"Vaisakhi","New Year and harvest festival in Punjab.",2],[/^Vishu/,"Vishu","New Year in Kerala.",2],[/^Rama Navami/,"Rama Navami","The birthday of Rama.",2],[/^Hanuman Jayanti/,"Hanuman Jayanti","The birthday of Hanuman.",2],[/^Akshaya Tritiya/,"Akshaya Tritiya","A day for new beginnings, giving and buying gold.",2],[/^Buddha Purnima/,"Buddha Purnima","The birth and the enlightenment of the Buddha.",2],[/^Vat Savitri/,"Vat Savitri","Married women fast and walk around a banyan tree.",1],[/^Jagannath/,"Rath Yatra","The chariot festival of Jagannath.",2],[/^Guru Purnima/,"Guru Purnima","A day to thank your teachers.",2],[/^Nag Panchami/,"Nag Panchami","Prayers to snakes, with milk and flowers.",1],[/^Hariyali Teej/,"Hariyali Teej","A festival of the rains with swings and songs.",1],[/^Raksha Bandhan/,"Raksha Bandhan","Sisters tie a rakhi on the wrist of their brothers.",2],[/^Krishna Janmashtami/,"Janmashtami","The birthday of Krishna, celebrated at midnight.",2],[/^Hartalika Teej/,"Hartalika Teej","A fast for Shiva and Parvati.",1],[/^Ganesh Chaturthi$/,"Ganesh Chaturthi","The birthday of Ganesha. Ten days of celebration begin.",2],[/^Onam \(Thiru/,"Onam","The harvest festival of Kerala, with flower carpets and a big feast.",2],[/^Anant Chaturdashi$/,"Anant Chaturdashi","The statues of Ganesha are taken to the water.",2],[/^Sarva Pitru/,"Mahalaya","The most important day to remember ancestors.",2],[/^Navaratri Ghata/,"Navratri begins","Nine nights for the goddess Durga.",2],[/^Durga Ashtami \(Maha/,"Durga Ashtami","The 8th day of Navratri.",2],[/^Maha Navami$/,"Maha Navami","The 9th day of Navratri.",2],[/^Vijaya Dashami/,"Dussehra","Good wins over evil. Figures of Ravana are burned.",2],[/^Sharad Purnima/,"Sharad Purnima","The harvest full Moon. Sweet rice is left out in the moonlight.",2],[/^Ahoi Ashtami/,"Ahoi Ashtami","Mothers fast until the first stars come out.",1],[/^Dhanteras/,"Dhanteras","Prayers for wealth and health. Many people buy gold, silver or something for the kitchen.",2],[/^Naraka Chaturdashi/,"Choti Diwali","The day before Diwali. The first lamps are lit.",2],[/^Diwali/,"Diwali","The festival of lights, on the night of the new Moon.",2],[/^Govardhan Puja/,"Govardhan Puja","Krishna lifted a hill to protect the people of Braj. A mountain of food is offered.",2],[/^Bhai Dooj/,"Bhai Dooj","A day for brothers and sisters.",2],[/^Chhath.*Sandhya/,"Chhath","People stand in the water and pray to the setting Sun.",2],[/^Dev Diwali/,"Dev Diwali","Lamps light up the steps to the river in Varanasi.",2],[/^Guru Nanak/,"Guru Nanak Jayanti","The birthday of Guru Nanak, who founded Sikhism.",2],[/^Gita Jayanti/,"Gita Jayanti","The day Krishna taught the Bhagavad Gita to Arjuna.",1],[/^Karthigai Deepam/,"Karthigai Deepam","Lamps are lit in homes and temples across Tamil Nadu.",2],[/^Purnima$/,"Purnima","Full Moon, a day for giving and for prayer.",1],[/^Amavasya$/,"Amavasya","New Moon, a day to remember ancestors.",1]];function oi(n,t={}){let e=[];for(let[i,s,r,a]of G0){let c=n.find(l=>i.test(l));if(!c)continue;let o=typeof s=="function"?s(c):s;e.some(l=>l.name===o)||e.push({name:o,say:typeof r=="function"?r(t):r,big:a===2})}return e.some(i=>i.big)?e.sort((i,s)=>s.big-i.big):e}var oh={ekadashi:{name:"Ekadashi",test:/Ekadashi/,icon:[126,306],line:"A fast for Vishnu.",what:"The 11th day after every new Moon and every full Moon, so it comes twice a month. It belongs to Vishnu.",make:["Many people fast. Some take no food or water, some only water, and some only fruit.","Those who eat one meal leave out grains, rice and beans.","They pray to Vishnu and sing.","They break the fast the next morning, inside a set time."]},pradosh:{name:"Pradosh",test:/^Pradosh$/,icon:[150,330],line:"Evening prayers to Shiva.",what:"The 13th day after every new Moon and every full Moon. The name means the first part of the night.",make:["Many people fast during the day.","They pray to Shiva in the hours after sunset."]},purnima:{name:"Purnima",test:/Purnima$/,icon:[180],line:"Full Moon.",what:"The day of the full Moon.",make:["Many people fast, and some do so the day before, when the full Moon begins early.","Families hold a Satyanarayan Puja on this day or the day before.","Some bathe in a river or a temple tank."]},sankashti:{name:"Sankashti Chaturthi",test:/^Sankashti|^Karwa/,icon:[222],line:"A fast for Ganesha, until the Moon is up.",what:"The 4th day after every full Moon. It belongs to Ganesha, who removes obstacles.",make:["People fast through the day.","In the evening they pray to Ganesha and wait for the Moon.","They eat after they have seen it."]},amavasya:{name:"Amavasya",test:/Amavasya$|^Diwali$|^Mahalaya$/,icon:[0],line:"New Moon, for ancestors.",what:"The day of the new Moon, when the Moon cannot be seen.",make:["Families remember their ancestors and offer water, rice and black sesame.","Some people fast."]},festival:{name:"Next festival",icon:null}},Fv={"Holi 2027":"In India the calendars do not agree on Holi in 2027. Many say March 22. The central government and many states have the holiday on March 23.","Holika Dahan 2027":"In India the calendars do not agree on this day in 2027. Many say March 21. The central government and many states follow March 22.","Govardhan Puja 2026":"In India the calendars do not agree on this day in 2026. The government lists November 9 and others November 10.","Maha Navami 2026":"In India the calendars do not agree on this day in 2026. The government lists October 20 and others October 19."};oi.all=()=>G0.map(([,n])=>n).filter(n=>typeof n=="string");oi.split=(n,t)=>Fv[`${n} ${t}`]||"";oi.say=n=>{let t=G0.find(([,e])=>e===n);return t?typeof t[2]=="function"?t[2]({}):t[2]:""};$a();var Em=y1(Tm()),yn=(n,t)=>(n%t+t)%t,Zv=n=>yn(n+180,360)-180,un=n=>yn(As(n).lon-th(n).elon,360),Ya=n=>yn(As(n).lon-(0,Em.getAyanamsa)(n),360);var Ja=n=>Math.floor(un(n)/12)%30,Ka=n=>Math.floor(Ya(n)/(360/27))%27;function Vr(n,t,e,i=12.19){let s=+e;for(let r=0;r<9;r++){let a=Zv(t-n(new Date(s)));if(s+=a/i*864e5,Math.abs(a)<2e-6)break}return new Date(s)}var H0=n=>{let t=un(n);return Vr(un,(Math.floor(t/12)+1)*12,new Date(+n+(12-t%12)/12.19*864e5))},Rm=n=>{let t=13.333333333333334,e=Ya(n);return Vr(Ya,(Math.floor(e/t)+1)*t,new Date(+n+(t-e%t)/13.18*864e5),13.18)},Cm=n=>{let t=Yi(0,new Date(+n-26784e5),40).date;for(;;){let e=Yi(0,new Date(+t+864e5),40).date;if(e>n)return[t,e];t=e}},Pm=n=>{try{return new Intl.DateTimeFormat("en",{timeZone:n}),n}catch{return{"America/Coyhaique":"Etc/GMT+3"}[n]||"UTC"}},Qv={},jv=n=>Qv[n]||=new Intl.DateTimeFormat("en-US",{timeZone:n,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric"}),Im=(n,t)=>Object.fromEntries(jv(t).formatToParts(n).map(e=>[e.type,+e.value])),on=(n,t)=>{let e=Im(n,t);return Date.UTC(e.year,e.month-1,e.day)/864e5},In=(n,t,e)=>{let i=n*864e5+t*36e5,s=i;for(let r=0;r<3;r++){let a=Im(new Date(s),e);s+=i-Date.UTC(a.year,a.month-1,a.day,a.hour,a.minute,a.second)}return new Date(s)};var Te=Math.PI/180,Ge=(n,t,e)=>new G(n,t,e),tM=ih(),eM=23.857,Zi=16*Te,lh=10,ci=5.1,Qi=.56,Gr="#f7f1e3",W0="#ffb627",Dm="#ff86ab",nM="#06323f",X0=n=>{let t=Ts(tM,n),e=Math.hypot(t.x,t.y,t.z);return Ge(t.x/e,t.z/e,-t.y/e)},hh=(n,t,e,i)=>X0({x:n,y:t,z:e,t:i}),iM=n=>n<.5?4*n**3:1-(2-2*n)**3/2;function sM(n,t,e,i,s,r){let a=s<180,c=Math.cos(s*Te);n.save(),n.translate(t,e),a===!!r&&n.scale(-1,1),n.beginPath(),n.arc(0,0,i,-Math.PI/2,Math.PI/2),n.ellipse(0,0,i*Math.abs(c),i,0,Math.PI/2,-Math.PI/2,c>0),n.fill(),n.restore()}var Lm={v:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",f:`
varying vec3 p;uniform sampler2D map,nor;uniform vec3 L,C;uniform float rad,hasN,shine;
vec4 tx(sampler2D t,vec2 u){vec2 a=dFdx(u),b=dFdy(u);a.x-=floor(a.x+.5);b.x-=floor(b.x+.5);return textureGrad(t,u,a,b);}
void main(){vec3 q=normalize(p);vec2 u=vec2(atan(-q.z,q.x)/6.2831853+.5,asin(clamp(q.y,-1.,1.))/3.14159265+.5);
vec3 e=normalize(vec3(q.z,0.,-q.x)+1e-6),n0=cross(q,e);vec2 g=(tx(nor,u).xy*2.-1.)*hasN;g=sign(g)*g*g*.9*1.7;vec3 n=normalize(q-g.x*e-g.y*n0),v=normalize(C-q*rad);
vec3 al=pow(tx(map,u).rgb,vec3(2.5));float m0=max(dot(n,L),0.),m=max(dot(q,v),.02),k=smoothstep(-.03,.06,dot(q,L));
vec3 lit=al*vec3(1.05,1.,.92)*(1.95*m0/(m0+m+.06))*k;vec3 dark=vec3(.0035,.026,.036)+al*vec3(.02,.05,.06)*shine;
gl_FragColor=vec4(pow(lit+dark*(1.-k*.8),vec3(1./2.2)),1.);}`},Nm={v:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",f:`
varying vec3 p;uniform sampler2D map;uniform vec3 L,P;uniform float op;
void main(){vec3 q=normalize(p);float x=atan(-q.z,q.x)/6.2831853+.5;vec2 u=vec2(x,asin(clamp(q.y,-1.,1.))/3.14159265+.5),a=dFdx(u),b=dFdy(u);a.x-=floor(a.x+.5);b.x-=floor(b.x+.5);
vec3 c=pow(textureGrad(map,u,a,b).rgb,vec3(2.));float k=smoothstep(-.12,.25,dot(q,L));c=c*(.16+1.5*k);float d=distance(q,P);c=mix(vec3(1.,.47,.02),c,smoothstep(.10,.125,d));c=mix(c,vec3(1.),smoothstep(.10,.115,d)*(1.-smoothstep(.15,.17,d)));gl_FragColor=vec4(pow(c,vec3(1./2.2)),op);}`},uh=(n,t,e)=>{let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new ma(i);return s.colorSpace=nn,s.anisotropy=8,s};function Um(n,t){let e=new hl({canvas:n,antialias:!0,alpha:!0,powerPreference:"high-performance"});e.autoClear=!1,e.setClearColor(0,0);let i=new ca,s=new Ye(30,1,.1,400),r=new Ye(15,1,.1,400),a=new ya,c=new Jn;i.add(c),r.layers.set(1);let o={s:0,from:0,to:0,t0:0,w:1,h:1,box:[0,0,1,1],lat:47,lon:8,up:1,d:new Date,dirty:!0,inset:null},l=0,h=new ds(new Uint8Array([128,128,128,255]),1,1),u=new ds(new Uint8Array([170,168,162,255]),1,1);h.needsUpdate=u.needsUpdate=!0;let d=(at,K)=>a.load("data/"+at,wt=>{wt.anisotropy=8,wt.wrapS=Qs,K(wt),Yt()}),p=new Ke({vertexShader:Lm.v,fragmentShader:Lm.f,uniforms:{map:{value:u},nor:{value:h},L:{value:Ge(1,0,0)},C:{value:Ge(0,0,1)},rad:{value:Qi},hasN:{value:0},shine:{value:0}}}),m=new Fe(new lr(Qi,128,64),p);m.layers.enable(1),m.renderOrder=5,i.add(m),d("moon-s.webp",at=>{p.uniforms.map.value===u&&(p.uniforms.map.value=at),d("moon.webp",K=>p.uniforms.map.value=K),d("moon-n.webp",K=>{p.uniforms.nor.value=K,p.uniforms.hasN.value=1})});let y=new Ke({vertexShader:Nm.v,fragmentShader:Nm.f,transparent:!0,uniforms:{map:{value:u},L:{value:Ge(1,0,0)},P:{value:Ge(1,0,0)},op:{value:0}}}),f=new Fe(new lr(.82,64,32),y);f.renderOrder=5,i.add(f),d("earth.webp",at=>y.uniforms.map.value=at);let g=[],M=(at,K=1)=>(at.transparent=!0,at.depthWrite=!1,g.push([at,K]),at),T=(at,K)=>M(new or({side:2,...at}),K),w=(at,K,wt=1)=>(at.rotation.x=-Math.PI/2,at.position.y=K,at.renderOrder=wt,at),E=uh(256,256,(at,K)=>{let wt=at.createRadialGradient(K/2,K/2,0,K/2,K/2,K/2);wt.addColorStop(0,"#fff6d8"),wt.addColorStop(.3,"#ffd569"),wt.addColorStop(.36,W0),wt.addColorStop(.4,"rgba(255,182,39,.38)"),wt.addColorStop(1,"rgba(255,182,39,0)"),at.fillStyle=wt,at.fillRect(0,0,K,K)}),A=new da(M(new rr({map:E,depthTest:!1})));A.scale.setScalar(2.3),A.position.set(6.3*Math.cos(Zi),.05,-6.3*Math.sin(Zi)),A.renderOrder=6,i.add(A);let _=4.45,b=at=>uh(2048,2048,(K,wt)=>{let Ft=wt/2,Vt=Ft/_;K.translate(Ft,Ft);for(let P=0;P<30;P++){let re=-(Zi+P*12*Te),Jt=re-12*Te,Wt=(re+Jt)/2,it=P*12+6;K.beginPath(),K.arc(0,0,4.35*Vt,re,Jt,!0),K.arc(0,0,1.95*Vt,Jt,re,!1),K.closePath(),K.fillStyle=at?W0:P<15?"#12718a":"#0a4c60",K.fill(),K.strokeStyle=nM,K.lineWidth=.035*Vt,K.stroke();let ie=Math.cos(Wt),Tt=Math.sin(Wt);K.fillStyle=at?"#8a5a00":"#052a36",K.beginPath(),K.arc(ie*3.86*Vt,Tt*3.86*Vt,.285*Vt,0,7),K.fill(),K.fillStyle=at?"#fffaf0":Gr,sM(K,ie*3.86*Vt,Tt*3.86*Vt,.285*Vt,it,o.up<0),K.fillStyle=at?"#231500":Gr,K.font=`700 ${.4*Vt}px Anek`,K.textAlign="center",K.textBaseline="middle",K.fillText(P%15+1,ie*3.12*Vt,Tt*3.12*Vt+.03*Vt)}if(!at)for(let[P,re,Jt]of[["The Moon grows",90,1],["The Moon shrinks",270,-1]]){K.font=`600 ${.31*Vt}px Anek`,K.fillStyle=Gr;let Wt=[...P].map(Et=>K.measureText(Et).width),it=Wt.reduce((Et,S)=>Et+S),ie=2.3*Vt,Tt=-it/2;for(let Et=0;Et<Wt.length;Et++){let S=re*Te-Jt*(Tt+Wt[Et]/2)/ie;K.save(),K.translate(ie*Math.cos(S),-ie*Math.sin(S)),K.rotate(Jt>0?Math.PI/2-S:-Math.PI/2-S+Math.PI*2),K.fillText([...P][Et],0,0),K.restore(),Tt+=Wt[Et]}}}),D=M(new Ke({side:2,uniforms:{a:{value:null},b:{value:null},k:{value:0},op:{value:0}},vertexShader:"varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 q;uniform sampler2D a,b;uniform float k,op;void main(){vec2 u=q/${(2*_).toFixed(3)}+.5;vec4 x=texture2D(a,u),y=texture2D(b,u);float w=mod(atan(q.y,q.x)-${Zi.toFixed(5)}+12.5663706,6.2831853)/.20943951;vec4 c=(floor(w)==k)?y:x;gl_FragColor=vec4(c.rgb,c.a*op);
#include <colorspace_fragment>
}`})),R=w(new Fe(new vi(2*_,2*_),D),0);i.add(R);let N=()=>{for(let at of["a","b"])D.uniforms[at].value?.dispose(),D.uniforms[at].value=b(at==="b")},k=M(new Ke({side:2,uniforms:{e:{value:0},op:{value:0}},vertexShader:"varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 q;uniform float e,op;void main(){float w=mod(atan(q.y,q.x)-${Zi.toFixed(5)}+12.5663706,6.2831853);if(w>e)discard;gl_FragColor=vec4(1.,.468,.0203,op);
#include <colorspace_fragment>
}`}));i.add(w(new Fe(new ps(1.22,1.62,160,1),k),.01,2));let L=(at,K,wt)=>{let Ft=new Fe(new vi(1,K).translate(.5,0,0),T({color:at},wt));return Ft.rotation.order="YXZ",Ft.rotation.x=-Math.PI/2,Ft.position.y=.02,Ft.renderOrder=3,i.add(Ft),Ft},B=L(W0,.05,1),W=L(Gr,.05,1),Z=L(Dm,.05,1);B.scale.x=6,B.rotation.y=Zi,i.add(w(new Fe(new ps(ci-.02,ci+.02,200,1),T({color:Gr},.75)),0));let z=360/27*Te,tt=[],q=null,$=(at,K,wt,Ft)=>new Fe(new ps(at,K,14,1,.006,z-.012),T({color:wt},Ft));for(let at=0;at<27;at++){let K=new Jn,wt=$(7,8.25,at%2?"#0a4c60":"#0d5a70",1),Ft=$(8.31,lh,"#073b4a",.9);K.add(w(wt,0),w(Ft,0)),K.rotation.y=at*z+eM*Te,c.add(K);let Vt=(P,re,Jt)=>{let Wt=new Fe(new vi(re,Jt),T({color:"#fff"},1));return Wt.rotation.order="YXZ",Wt.position.set(P*Math.cos(z/2),.015,-P*Math.sin(z/2)),Wt.renderOrder=4,K.add(Wt),Wt};tt.push({g:K,a:wt,b:Ft,name:Vt(7.63,1.84,1.15),fig:Vt(9.16,1.62,1.62),i:at})}let ht=()=>{for(let at of tt)at.name.material.map=uh(368,230,(K,wt,Ft)=>{K.fillStyle="#fff",K.textAlign="center",K.textBaseline="middle";let Vt=zr[at.i].split(" ");K.font="600 66px Anek",Vt.forEach((P,re)=>K.fillText(P,wt/2,Ft/2+6+(re-(Vt.length-1)/2)*68,wt-52))}),at.name.material.needsUpdate=!0,q&&(at.fig.material.map=uh(256,256,(K,wt)=>{let Ft=q[at.i].flat(),Vt=Ft[0][0],P=S=>-(yn(S[0]-Vt+180,360)-180)*Math.cos(S[1]*Te),re=S=>-S[1],Jt=Ft.map(P),Wt=Ft.map(re),it=(Math.min(...Jt)+Math.max(...Jt))/2,ie=(Math.min(...Wt)+Math.max(...Wt))/2,Tt=168/Math.max(5,Math.max(...Jt)-Math.min(...Jt),Math.max(...Wt)-Math.min(...Wt)),Et=S=>[wt/2+(P(S)-it)*Tt,wt/2+(re(S)-ie)*Tt];K.strokeStyle="rgba(255,255,255,.6)",K.lineWidth=4;for(let S of q[at.i])K.beginPath(),S.forEach((x,U)=>K[U?"lineTo":"moveTo"](...Et(x))),K.stroke();K.fillStyle="#fff";for(let S of Ft)K.beginPath(),K.arc(...Et(S),Ft.length<3?13:10,0,7),K.fill()}),at.fig.material.needsUpdate=!0)},St=new Ke({transparent:!0,depthWrite:!1,uniforms:{px:{value:1},op:{value:1},cut:{value:new Kt(-9,9)}},vertexShader:"attribute vec2 m;uniform float px;uniform vec2 cut;varying vec3 c;varying float a;void main(){float b=clamp(m.y,-.2,1.8);c=mix(vec3(.72,.85,1.),vec3(1.,.97,.9),smoothstep(-.1,.6,b));c=mix(c,vec3(1.,.72,.45),smoothstep(.7,1.7,b));float s=pow(1.36,5.8-m.x);a=clamp(.35+s*.16,.35,1.);gl_PointSize=px*clamp(1.2+s*.62,1.4,9.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);vec2 n=gl_Position.xy/gl_Position.w;a*=smoothstep(cut.x-.02,cut.x+.1,n.x)*smoothstep(cut.y+.02,cut.y-.05,n.y);}",fragmentShader:"varying vec3 c;varying float a;uniform float op;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c,a*op*smoothstep(1.,.35,d));}"});fetch("data/sky.json").then(at=>at.json()).then(at=>{let K=at.stars.length/4,wt=new Float32Array(K*3),Ft=new Float32Array(K*2);for(let P=0;P<K;P++){let[re,Jt,Wt,it]=at.stars.slice(P*4,P*4+4);wt.set([200*Math.cos(Jt*Te)*Math.cos(re*Te),200*Math.sin(Jt*Te),-200*Math.cos(Jt*Te)*Math.sin(re*Te)],P*3),Ft.set([Wt,it],P*2)}let Vt=new ln;Vt.setAttribute("position",new cn(wt,3)),Vt.setAttribute("m",new cn(Ft,2)),o.stars=new fa(Vt,St),o.stars.frustumCulled=!1,o.stars.renderOrder=-2,c.add(o.stars),q=at.figures,ht(),Yt()});let jt=Ge(),Y=new wn,gt=Ge(0,1,0),bt=Ge(),Ut=Ge(),_t=Ge(),H=new ye,de=Ge();function kt(at){o.d=at,o.dirty=!0;let K=X0(xn(F.Sun,at,!0)),wt=X0(hn(at)),Ft=Zi-Math.atan2(-K.z,K.x);c.rotation.y=Ft,Y.setFromAxisAngle(gt,Ft),o.sun=K.applyQuaternion(Y),o.moon=wt.applyQuaternion(Y),m.position.copy(o.moon).multiplyScalar(ci);let Vt=(it,ie,Tt)=>{let Et=z0(it,at),S=Et.north,x=Math.hypot(S.x,S.y),U=(Tt??Et.spin)*Te,nt=[-S.y/x,S.x/x,0],et=[S.y*nt[2]-S.z*nt[1],S.z*nt[0]-S.x*nt[2],S.x*nt[1]-S.y*nt[0]],ut=Math.cos(U),dt=Math.sin(U);bt.copy(hh(nt[0]*ut+et[0]*dt,nt[1]*ut+et[1]*dt,nt[2]*ut+et[2]*dt,S.t)).applyQuaternion(Y),Ut.copy(hh(S.x,S.y,S.z,S.t)).applyQuaternion(Y),_t.crossVectors(bt,Ut),ie.quaternion.setFromRotationMatrix(H.makeBasis(bt,Ut,_t))};Vt(F.Moon,m),Vt(F.Earth,f);let P=(it,ie)=>ie.clone().applyQuaternion(it.quaternion.clone().invert());p.uniforms.L.value.copy(P(m,o.sun)),y.uniforms.L.value.copy(P(f,o.sun)),p.uniforms.shine.value=(1+o.sun.dot(o.moon))/2,o.e=un(at),o.n=Ya(at),D.uniforms.k.value=Math.floor(o.e/12),k.uniforms.e.value=o.e*Te;let re=Math.atan2(-o.moon.z,o.moon.x);W.rotation.y=Z.rotation.y=re,W.scale.x=ci,Z.scale.x=7-ci-Qi,Z.position.set((ci+Qi)*Math.cos(re),.02,-(ci+Qi)*Math.sin(re));let Jt=Math.floor(o.n/(360/27));for(let it of tt){let ie=it.i===Jt;it.a.material.color.set(ie?Dm:it.i%2?"#0a4c60":"#0d5a70"),it.b.material.color.set(ie?"#7c2f4c":"#073b4a"),it.name.material.color.set(ie?"#2c0614":Gr);let Tt=yn((it.g.rotation.y+z/2+Ft)/Te,360),Et=Tt<180;for(let S of[it.name,it.fig])S.rotation.set(-Math.PI/2,z/2+(Et?-Math.PI/2:Math.PI/2),0)}let Wt=o.lat<0?-1:1;Wt!==o.up&&(o.up=Wt,D.uniforms.a.value&&N()),Yt()}function Rt(){let[at,K,wt,Ft]=o.box,Vt=iM(o.s),P=Math.tan(15*Te),re=(wt<Ft*1.15?72:54)*Te,Jt=2*Qi*o.h/(2*P*.8*Math.min(wt,Ft)),Wt=Math.max(2*lh*1.05*o.h/(2*P*wt),2*lh*1*o.h/(2*P*Ft)),it=o.moon.clone().multiplyScalar(ci),ie=o.moon.clone().multiplyScalar(ci-Jt),Tt=Ge(0,Math.sin(re),Math.cos(re)).multiplyScalar(Wt),Et=hh(0,0,1,o.d?hn(o.d).t:0).applyQuaternion(Y).multiplyScalar(o.up);s.position.lerpVectors(ie,Tt,Vt),s.up.lerpVectors(Et,Ge(0,1,0),Vt).normalize(),s.fov=30,s.aspect=o.w/o.h,s.near=.05,s.setViewOffset(o.w,o.h,o.w/2-(at+wt/2),o.h/2-(K+Ft/2),o.w,o.h),de.copy(it).multiplyScalar(1-Vt).add(Ge(0,0,.42).multiplyScalar(Vt)),s.lookAt(de),s.updateMatrixWorld(),o.stars&&o.stars.position.copy(s.position).applyQuaternion(Y.clone().invert()),St.uniforms.op.value=1-.72*Vt;let S=Math.max(0,(Vt-.35)/.65);for(let[x,U]of g)x.uniforms?x.uniforms.op.value=U*S:x.opacity=U*S,x.visible=S>0;y.uniforms.op.value=S,f.visible=S>0,p.uniforms.C.value.copy(m.worldToLocal(s.position.clone())),m.updateMatrixWorld(),i.updateMatrixWorld()}let Bt=at=>{let K=at.clone().project(s);return[(K.x+1)/2*o.w,(1-K.y)/2*o.h]};function Dt(){l=0;let at=performance.now();if(o.s!==o.to){let K=Math.min(1,(at-o.t0)/o.len);o.s=o.from+(o.to-o.from)*K,o.dirty=!0}if(!(!o.moon||!o.dirty)){if(o.dirty=!1,Rt(),e.setScissorTest(!1),e.setViewport(0,0,o.w,o.h),e.clear(),e.render(i,s),o.inset&&o.s>.6){let[K,wt,Ft]=o.inset;r.position.set(0,0,0),r.up.copy(hh(0,0,1,hn(o.d).t).applyQuaternion(Y).multiplyScalar(o.up)),r.fov=2*Math.atan(Qi*1.06/ci)/Te,r.lookAt(m.position),r.updateProjectionMatrix(),p.uniforms.C.value.copy(m.worldToLocal(Ge(0,0,0))),e.setScissorTest(!0),e.setScissor(K,o.h-wt-Ft,Ft,Ft),e.setViewport(K,o.h-wt-Ft,Ft,Ft),e.clear(),e.render(i,r),e.setScissorTest(!1)}t?.({s:o.s,moon:Bt(m.position),sun:Bt(A.position),earth:Bt(Ge(0,0,0)),ring:Bt(o.moon.clone().setY(0).normalize().multiplyScalar(lh+1.3)),px:o.h/(2*Math.tan(15*Te))/s.position.distanceTo(m.position)*Qi}),o.s!==o.to&&Yt()}}let Yt=()=>{o.dirty=!0,l||(l=requestAnimationFrame(Dt))},Qt=new Ma,Ee=new pn(Ge(0,1,0),0);return{A:o,set:kt,go:Yt,pick:(at,K)=>{Qt.setFromCamera(new Kt(at/o.w*2-1,1-K/o.h*2),s);let wt=Qt.ray.intersectPlane(Ee,Ge());return wt&&{r:Math.hypot(wt.x,wt.z),a:yn((Math.atan2(-wt.z,wt.x)-Zi)/Te,360)}},ready(){N(),ht(),Yt()},place(at,K){o.lat=at,o.lon=K;let wt=Math.cos(at*Te);y.uniforms.P.value.set(wt*Math.cos(K*Te),Math.sin(at*Te),-wt*Math.sin(K*Te))},size(at,K,wt,Ft,Vt){St.uniforms.cut.value.set(...Vt),o.w=at,o.h=K,o.box=wt,o.inset=Ft;let P=Math.min(devicePixelRatio||1,2);e.setPixelRatio(P),e.setSize(at,K,!1),St.uniforms.px.value=P,Yt()},view(at,K){at===o.to&&o.s===at||(o.from=o.s,o.to=at,o.t0=performance.now(),o.len=K?1:1700,Yt())}}}var dh={"Asia/Shanghai":["Shanghai","CN",31.222,121.458],"Africa/Kinshasa":["Kinshasa","CD",-4.328,15.314],"Europe/Istanbul":["Istanbul","TR",41.014,28.95],"Africa/Lagos":["Lagos","NG",6.454,3.395],"Asia/Ho_Chi_Minh":["Ho Chi Minh City","VN",10.823,106.63],"Asia/Karachi":["Lahore","PK",31.558,74.351],"Asia/Kolkata":["New Delhi","IN",28.621,77.215],"America/Sao_Paulo":["S\xE3o Paulo","BR",-23.547,-46.636],"America/Mexico_City":["Mexico City","MX",19.428,-99.128],"Europe/Moscow":["Moscow","RU",55.752,37.618],"Asia/Dhaka":["Dhaka","BD",23.71,90.407],"Asia/Seoul":["Seoul","KR",37.566,126.978],"Asia/Tokyo":["Tokyo","JP",35.69,139.692],"Africa/Cairo":["Cairo","EG",30.063,31.25],"Africa/Johannesburg":["Johannesburg","ZA",-26.202,28.044],"Europe/London":["London","GB",51.509,-.126],"America/New_York":["New York City","US",40.714,-74.006],"Asia/Jakarta":["Jakarta","ID",-6.215,106.845],"Asia/Bangkok":["Hanoi","VN",21.024,105.841],"Asia/Taipei":["Taipei","TW",25.053,121.526],"America/Lima":["Lima","PE",-12.043,-77.028],"America/Bogota":["Bogot\xE1","CO",4.61,-74.082],"Asia/Hong_Kong":["Hong Kong","HK",22.278,114.175],"Asia/Baghdad":["Baghdad","IQ",33.341,44.401],"Asia/Tehran":["Tehran","IR",35.694,51.422],"Africa/Abidjan":["Abidjan","CI",5.354,-4.002],"Australia/Sydney":["Sydney","AU",-33.868,151.207],"Asia/Singapore":["Singapore","SG",1.29,103.85],"Australia/Melbourne":["Melbourne","AU",-37.814,144.963],"Africa/Dar_es_Salaam":["Dar es Salaam","TZ",-6.823,39.27],"America/Santiago":["Santiago","CL",-33.457,-70.648],"Asia/Riyadh":["Jeddah","SA",21.49,39.186],"Asia/Yangon":["Yangon","MM",16.805,96.156],"Asia/Kabul":["Kabul","AF",34.528,69.172],"Africa/Nairobi":["Nairobi","KE",-1.283,36.817],"Africa/Bamako":["Bamako","ML",12.609,-7.975],"Asia/Urumqi":["\xDCr\xFCmqi","CN",43.801,87.6],"Africa/Addis_Ababa":["Addis Ababa","ET",9.025,38.747],"America/Los_Angeles":["Los Angeles","US",34.052,-118.244],"Asia/Dubai":["Dubai","AE",25.077,55.309],"Africa/Casablanca":["Casablanca","MA",33.588,-7.611],"Europe/Berlin":["Berlin","DE",52.524,13.411],"Europe/Madrid":["Madrid","ES",40.416,-3.703],"Asia/Pyongyang":["Pyongyang","KP",39.034,125.754],"Asia/Manila":["Quezon City","PH",14.649,121.051],"America/Caracas":["Caracas","VE",10.488,-66.879],"Europe/Kyiv":["Kyiv","UA",50.455,30.524],"America/Argentina/Buenos_Aires":["Buenos Aires","AR",-34.613,-58.377],"America/Toronto":["Toronto","CA",43.653,-79.384],"America/Guayaquil":["Quito","EC",-.23,-78.525],"Australia/Brisbane":["Brisbane","AU",-27.468,153.028],"Africa/Luanda":["Luanda","AO",-8.837,13.234],"America/Bahia":["Salvador","BR",-12.976,-38.491],"America/Chicago":["Chicago","US",41.85,-87.65],"Africa/Dakar":["Dakar","SN",14.694,-17.444],"Africa/Mogadishu":["Mogadishu","SO",2.037,45.344],"Africa/Accra":["Kumasi","GH",6.688,-1.624],"Africa/Ouagadougou":["Ouagadougou","BF",12.366,-1.534],"America/Fortaleza":["Fortaleza","BR",-3.717,-38.543],"Australia/Perth":["Perth","AU",-31.952,115.861],"Africa/Algiers":["Algiers","DZ",36.732,3.087],"Asia/Baku":["Baku","AZ",40.378,49.892],"Europe/Rome":["Rome","IT",41.892,12.511],"Africa/Lubumbashi":["Lubumbashi","CD",-11.661,27.479],"America/Manaus":["Manaus","BR",-3.102,-60.025],"Africa/Lusaka":["Lusaka","ZM",-15.407,28.287],"America/Santo_Domingo":["Santo Domingo","DO",18.472,-69.892],"Africa/Lome":["Lom\xE9","TG",6.129,1.222],"America/Havana":["Havana","CU",23.133,-82.383],"Europe/Paris":["Paris","FR",48.853,2.349],"America/Argentina/Cordoba":["C\xF3rdoba","AR",-31.406,-64.189],"Asia/Damascus":["Aleppo","SY",36.201,37.161],"America/La_Paz":["La Paz","BO",-16.5,-68.15],"Africa/Brazzaville":["Brazzaville","CG",-4.266,15.283],"Asia/Tashkent":["Tashkent","UZ",41.265,69.216],"Asia/Almaty":["Almaty","KZ",43.252,76.912],"Africa/Khartoum":["Khartoum","SD",15.552,32.532],"Asia/Aden":["Sanaa","YE",15.355,44.206],"Africa/Conakry":["Conakry","GN",9.538,-13.677],"America/Tijuana":["Tijuana","MX",32.503,-117.004],"Asia/Beirut":["Beirut","LB",33.893,35.502],"Europe/Bucharest":["Bucharest","RO",44.432,26.106],"Europe/Minsk":["Minsk","BY",53.9,27.567],"Europe/Budapest":["Budapest","HU",47.498,19.04],"Europe/Warsaw":["Warsaw","PL",52.23,21.012],"Europe/Vienna":["Vienna","AT",48.208,16.372],"Africa/Kampala":["Kampala","UG",.316,32.582],"America/Recife":["Recife","BR",-8.054,-34.881],"America/Phoenix":["Phoenix","US",33.448,-112.074],"Asia/Novosibirsk":["Novosibirsk","RU",55.023,82.932],"Asia/Phnom_Penh":["Phnom Penh","KH",11.562,104.916],"Pacific/Auckland":["Auckland","NZ",-36.849,174.763],"Africa/Harare":["Harare","ZW",-17.828,31.053],"Africa/Monrovia":["Monrovia","LR",6.301,-10.797],"Europe/Stockholm":["Stockholm","SE",59.329,18.069],"America/Ciudad_Juarez":["Ciudad Ju\xE1rez","MX",31.72,-106.461],"America/Belem":["Bel\xE9m","BR",-1.456,-48.504],"Asia/Yekaterinburg":["Yekaterinburg","RU",56.857,60.615],"America/Asuncion":["Asunci\xF3n","PY",-25.286,-57.647],"Asia/Makassar":["Makassar","ID",-5.149,119.432],"Australia/Adelaide":["Adelaide","AU",-34.929,138.599],"Asia/Kuala_Lumpur":["Kuala Lumpur","MY",3.141,101.687],"Asia/Kathmandu":["Kathmandu","NP",27.702,85.321],"Africa/Ndjamena":["N'Djamena","TD",12.107,15.044],"Indian/Antananarivo":["Antananarivo","MG",-18.914,47.536],"Africa/Douala":["Douala","CM",4.048,9.704],"Asia/Tbilisi":["Tbilisi","GE",41.691,44.834],"Africa/Niamey":["Niamey","NE",13.514,2.11],"America/Edmonton":["Calgary","CA",51.05,-114.085],"Africa/Tripoli":["Tripoli","LY",32.887,13.187],"Asia/Amman":["Amman","JO",31.955,35.945],"Europe/Belgrade":["Belgrade","RS",44.804,20.465],"America/Montevideo":["Montevideo","UY",-34.903,-56.188],"Africa/Maputo":["Maputo","MZ",-25.966,32.583],"America/Port-au-Prince":["Port-au-Prince","HT",18.543,-72.339],"America/Merida":["M\xE9rida","MX",20.967,-89.623],"Africa/Nouakchott":["Nouakchott","MR",18.086,-15.979],"Asia/Omsk":["Omsk","RU",54.992,73.369],"Europe/Prague":["Prague","CZ",50.088,14.421],"Europe/Samara":["Samara","RU",53.208,50.136],"Europe/Copenhagen":["Copenhagen","DK",55.676,12.566],"Europe/Sofia":["Sofia","BG",42.698,23.324],"Asia/Yerevan":["Yerevan","AM",40.178,44.513],"America/Monterrey":["Monterrey","MX",25.684,-100.317],"Africa/Kigali":["Kigali","RW",-1.95,30.059],"Africa/Blantyre":["Lilongwe","MW",-13.967,33.787],"Asia/Krasnoyarsk":["Krasnoyarsk","RU",56.037,92.931],"Europe/Oslo":["Oslo","NO",59.913,10.746],"America/Maceio":["Macei\xF3","BR",-9.666,-35.735],"Asia/Ashgabat":["Ashgabat","TM",37.95,58.383],"Europe/Dublin":["Dublin","IE",53.333,-6.249],"Europe/Brussels":["Brussels","BE",50.85,4.349],"Europe/Volgograd":["Volgograd","RU",48.714,44.498],"America/Guatemala":["Guatemala City","GT",14.641,-90.513],"America/Managua":["Managua","NI",12.133,-86.25],"Asia/Jerusalem":["Jerusalem","IL",31.769,35.216],"America/Jamaica":["Kingston","JM",17.997,-76.794],"America/Chihuahua":["Chihuahua","MX",28.635,-106.089],"America/Campo_Grande":["Campo Grande","BR",-20.443,-54.646],"Asia/Bishkek":["Bishkek","KG",42.87,74.59],"America/Cancun":["Canc\xFAn","MX",21.174,-86.847],"America/Indiana/Indianapolis":["Indianapolis","US",39.768,-86.158],"Europe/Amsterdam":["Rotterdam","NL",51.922,4.479],"America/Tegucigalpa":["Tegucigalpa","HN",14.082,-87.207],"Africa/Libreville":["Libreville","GA",.392,9.454],"Europe/Saratov":["Saratov","RU",51.54,45.99],"Asia/Ulaanbaatar":["Ulan Bator","MN",47.908,106.883],"Asia/Vientiane":["Vientiane","LA",17.967,102.6],"Africa/Bangui":["Bangui","CF",4.361,18.555],"America/Hermosillo":["Hermosillo","MX",29.089,-110.967],"America/Mazatlan":["Culiac\xE1n","MX",24.802,-107.394],"Africa/Freetown":["Freetown","SL",8.487,-13.236],"Asia/Muscat":["Muscat","OM",23.584,58.408],"Africa/Bujumbura":["Bujumbura","BI",-3.382,29.361],"America/Winnipeg":["Winnipeg","CA",49.884,-97.147],"Europe/Riga":["Riga","LV",56.946,24.106],"America/Denver":["Denver","US",39.739,-104.985],"Europe/Sarajevo":["Sarajevo","BA",43.849,18.356],"Africa/Tunis":["Tunis","TN",36.819,10.166],"Asia/Pontianak":["Pontianak","ID",-.032,109.325],"Asia/Dushanbe":["Dushanbe","TJ",38.536,68.779],"Africa/Porto-Novo":["Cotonou","BJ",6.365,2.418],"Europe/Athens":["Athens","GR",37.984,23.728],"Europe/Zagreb":["Zagreb","HR",45.814,15.978],"America/Vancouver":["Vancouver","CA",49.25,-123.119],"Europe/Helsinki":["Helsinki","FI",60.17,24.935],"Asia/Macau":["Macau","MO",22.201,113.546],"Asia/Colombo":["Colombo","LK",6.935,79.849],"America/Detroit":["Detroit","US",42.331,-83.046],"Asia/Kuwait":["Al A\u1E29mad\u012B","KW",29.077,48.084],"Europe/Chisinau":["Chisinau","MD",47.009,28.859],"Asia/Barnaul":["Barnaul","RU",53.362,83.728],"Europe/Ulyanovsk":["Ulyanovsk","RU",54.328,48.387],"Africa/Djibouti":["Djibouti","DJ",11.589,43.145],"America/Kentucky/Louisville":["Louisville","US",38.254,-85.759],"Asia/Irkutsk":["Irkutsk","RU",52.296,104.291],"Asia/Vladivostok":["Khabarovsk","RU",48.462,135.097],"America/Cuiaba":["Cuiab\xE1","BR",-15.596,-56.097],"Asia/Samarkand":["Samarkand","UZ",39.655,66.964],"America/Matamoros":["Reynosa","MX",26.08,-98.285],"Asia/Tomsk":["Tomsk","RU",56.5,84.982],"Africa/Asmara":["Asmara","ER",15.338,38.932],"Asia/Novokuznetsk":["Kemerovo","RU",55.354,86.104],"America/Porto_Velho":["Porto Velho","BR",-8.762,-63.904],"America/Argentina/Tucuman":["San Miguel de Tucum\xE1n","AR",-26.816,-65.211],"Europe/Simferopol":["Sevastopol","UA",44.608,33.521],"Europe/Vilnius":["Vilnius","LT",54.689,25.28],"Europe/Astrakhan":["Astrakhan","RU",46.35,48.041],"America/El_Salvador":["San Salvador","SV",13.689,-89.187],"America/Argentina/Salta":["Salta","AR",-24.806,-65.42],"Europe/Lisbon":["Lisbon","PT",38.725,-9.15],"Europe/Kirov":["Kirov","RU",58.598,49.658],"Asia/Aqtobe":["Aktobe","KZ",50.28,57.207],"Asia/Kuching":["Kota Kinabalu","MY",5.975,116.072],"Europe/Kaliningrad":["Kaliningrad","RU",54.706,20.511],"Europe/Skopje":["Skopje","MK",41.996,21.431],"America/Halifax":["Halifax","CA",44.643,-63.577],"Africa/Juba":["Juba","SS",4.852,31.582],"Africa/Bissau":["Bissau","GW",11.864,-15.598],"Asia/Hebron":["East Jerusalem","PS",31.783,35.234],"Europe/Bratislava":["Bratislava","SK",48.148,17.107],"America/Boa_Vista":["Boa Vista","BR",2.82,-60.673],"America/Rio_Branco":["Rio Branco","BR",-9.975,-67.81],"Europe/Tirane":["Tirana","AL",41.327,19.819],"America/Puerto_Rico":["San Juan","PR",18.466,-66.106],"Europe/Zurich":["Z\xFCrich","CH",47.367,8.55],"Asia/Jayapura":["Jayapura","ID",-2.534,140.718],"Asia/Gaza":["Gaza","PS",31.502,34.467],"America/Panama":["Panama City","PA",8.994,-79.52],"Europe/Tallinn":["Tallinn","EE",59.437,24.754],"Africa/Windhoek":["Windhoek","NA",-22.559,17.083],"Atlantic/Canary":["Las Palmas de Gran Canaria","ES",28.102,-15.416],"America/Santarem":["Santar\xE9m","BR",-2.443,-54.708],"Africa/Maseru":["Maseru","LS",-29.317,27.483],"Asia/Qyzylorda":["Qyzylorda","KZ",44.853,65.509],"Pacific/Honolulu":["Honolulu","US",21.307,-157.858],"Asia/Chita":["Chita","RU",52.043,113.492],"Asia/Qatar":["Doha","QA",25.285,51.531],"Africa/Banjul":["Serekunda","GM",13.438,-16.678],"America/Costa_Rica":["San Jos\xE9","CR",9.934,-84.085],"Asia/Oral":["Oral","KZ",51.246,51.426],"America/Araguaina":["Palmas","BR",-10.167,-48.328],"Asia/Atyrau":["Atyrau","KZ",47.105,51.884],"America/Anchorage":["Anchorage","US",61.218,-149.9],"Pacific/Port_Moresby":["Port Moresby","PG",-9.477,147.151],"Europe/Ljubljana":["Ljubljana","SI",46.051,14.505],"America/Regina":["Saskatoon","CA",52.132,-106.669],"America/Argentina/Jujuy":["San Salvador de Jujuy","AR",-24.193,-65.293],"Australia/Hobart":["Hobart","AU",-42.879,147.329],"Africa/Gaborone":["Gaborone","BW",-24.655,25.909],"Europe/Podgorica":["Podgorica","ME",42.441,19.263],"America/Boise":["Boise","US",43.614,-116.203],"Asia/Yakutsk":["Yakutsk","RU",62.031,129.723],"America/Guyana":["Georgetown","GY",6.804,-58.155],"America/Nassau":["Nassau","BS",25.058,-77.343],"America/Paramaribo":["Paramaribo","SR",5.866,-55.167],"Asia/Qostanay":["Kostanay","KZ",53.214,63.625],"Asia/Nicosia":["Nicosia","CY",35.173,33.354],"Asia/Sakhalin":["Yuzhno-Sakhalinsk","RU",46.954,142.736],"Africa/El_Aaiun":["Laayoune","EH",27.142,-13.188],"America/Argentina/Mendoza":["Ciudad de Las Heras","AR",-32.851,-68.836],"Asia/Kamchatka":["Petropavlovsk-Kamchatsky","RU",53.064,158.628],"America/Argentina/La_Rioja":["La Rioja","AR",-29.413,-66.856],"Asia/Bahrain":["Al Muharraq","BH",26.257,50.612],"Africa/Malabo":["Bata","GQ",1.864,9.766],"America/Argentina/San_Luis":["San Luis","AR",-33.291,-66.325],"America/Argentina/Catamarca":["Catamarca","AR",-28.47,-65.785],"Indian/Mauritius":["Port Louis","MU",-20.162,57.499],"Indian/Reunion":["Saint-Denis","RE",-20.882,55.45],"Asia/Dili":["Dili","TL",-8.559,125.574],"Asia/Aqtau":["Aktau","KZ",43.661,51.174],"Australia/Darwin":["Darwin","AU",-12.461,130.842],"Atlantic/Cape_Verde":["Praia","CV",14.932,-23.513],"America/Argentina/San_Juan":["Rawson","AR",-31.582,-68.542],"America/Curacao":["Willemstad","CW",12.122,-68.886],"Atlantic/Reykjavik":["Reykjav\xEDk","IS",64.135,-21.895],"America/Punta_Arenas":["Punta Arenas","CL",-53.163,-70.909],"Africa/Mbabane":["Manzini","SZ",-26.499,31.38],"America/St_Johns":["St. John's","CA",47.565,-52.709],"America/Glace_Bay":["Sydney","CA",46.135,-60.183],"Atlantic/Madeira":["Funchal","PT",32.666,-16.925],"Indian/Maldives":["Male","MV",4.175,73.509],"Asia/Thimphu":["Thimphu","BT",27.466,89.642],"America/Barbados":["Bridgetown","BB",13.107,-59.62],"America/Argentina/Rio_Gallegos":["R\xEDo Gallegos","AR",-51.625,-69.252],"Pacific/Noumea":["Noum\xE9a","NC",-22.274,166.449],"Asia/Magadan":["Magadan","RU",59.563,150.802],"Pacific/Fiji":["Nasinu","FJ",-18.071,178.513],"America/Martinique":["Fort-de-France","MQ",14.604,-61.074],"America/Moncton":["Moncton","CA",46.095,-64.796],"Africa/Ceuta":["Melilla","ES",35.294,-2.938],"Europe/Luxembourg":["Luxembourg","LU",49.61,6.133],"Indian/Comoro":["Moroni","KM",-11.702,43.255],"America/Port_of_Spain":["Chaguanas","TT",10.517,-61.417],"America/Belize":["Belize City","BZ",17.5,-88.198],"Asia/Brunei":["Bandar Seri Begawan","BN",4.89,114.94],"America/Cayenne":["Cayenne","GF",4.938,-52.335],"America/Argentina/Ushuaia":["Ushuaia","AR",-54.811,-68.316],"Pacific/Guadalcanal":["Honiara","SB",-9.433,159.95],"Indian/Mayotte":["Mamoudzou","YT",-12.782,45.229],"America/Guadeloupe":["Les Abymes","GP",16.273,-61.505],"Africa/Sao_Tome":["S\xE3o Tom\xE9","ST",.338,6.73],"America/Antigua":["Saint John\u2019s","AG",17.121,-61.843],"America/St_Thomas":["Saint Croix","VI",17.728,-64.747],"Pacific/Saipan":["Saipan","MP",15.212,145.755],"America/Coyhaique":["Coyhaique","CL",-45.575,-72.066],"Pacific/Guam":["Dededo Village","GU",13.518,144.839],"America/Eirunepe":["Benjamin Constant","BR",-4.376,-70.032],"Asia/Famagusta":["Famagusta","CY",35.125,33.941],"Pacific/Apia":["Apia","WS",-13.833,-171.767],"Pacific/Tarawa":["Tarawa","KI",1.328,172.977],"Pacific/Bougainville":["Arawa","PG",-6.23,155.566],"Pacific/Efate":["Port-Vila","VU",-17.736,168.314],"Europe/Monaco":["Monaco","MC",43.737,7.421],"Europe/Malta":["San Pawl il-Ba\u0127ar","MT",35.951,14.416],"America/Juneau":["Juneau","US",58.302,-134.42],"Asia/Hovd":["Ulaangom","MN",49.981,92.067],"America/Aruba":["Oranjestad","AW",12.524,-70.027],"Pacific/Tahiti":["Faaa","PF",-17.559,-149.604],"America/Cayman":["George Town","KY",19.287,-81.374],"America/Whitehorse":["Whitehorse","CA",60.716,-135.054],"America/Ojinaga":["Ojinaga","MX",29.567,-104.545],"Europe/Jersey":["Saint Helier","JE",49.188,-2.105],"Europe/Gibraltar":["Gibraltar","GI",36.145,-5.353],"Europe/Isle_of_Man":["Douglas","IM",54.15,-4.483],"Pacific/Majuro":["Majuro","MH",7.09,171.38],"America/St_Lucia":["Gros Islet","LC",14.067,-60.95],"America/St_Vincent":["Kingstown","VC",13.155,-61.227],"America/Grand_Turk":["Providenciales","TC",21.783,-72.252],"Indian/Mahe":["Victoria","SC",-4.62,55.455],"Pacific/Tongatapu":["Nuku\u2018alofa","TO",-21.137,-175.201],"America/Dawson_Creek":["Fort St. John","CA",56.25,-120.853],"America/North_Dakota/New_Salem":["Mandan","US",46.827,-100.89],"Europe/Andorra":["Andorra la Vella","AD",42.508,1.521],"America/Bahia_Banderas":["Mezcales","MX",20.73,-105.283],"Atlantic/Azores":["Ponta Delgada","PT",37.74,-25.669],"Australia/Broken_Hill":["Broken Hill","AU",-31.965,141.451],"America/Swift_Current":["Swift Current","CA",50.283,-107.801],"America/Dominica":["Roseau","DM",15.302,-61.388],"Europe/Guernsey":["Saint Peter Port","GG",49.46,-2.535],"Asia/Anadyr":["Anadyr","RU",64.734,177.51],"America/Indiana/Vincennes":["Jasper","US",38.391,-86.931],"America/Nuuk":["Nuuk","GL",64.183,-51.722],"Pacific/Rarotonga":["Avarua","CK",-21.207,-159.775],"Atlantic/Faroe":["T\xF3rshavn","FO",62.01,-6.772],"America/St_Kitts":["Basseterre","KN",17.296,-62.725],"Pacific/Pago_Pago":["Pago Pago","AS",-14.278,-170.702],"Europe/Mariehamn":["Mariehamn","AX",60.097,19.935],"America/Kralendijk":["Kralendijk","BQ",12.15,-68.267],"America/Tortola":["Road Town","VG",18.427,-64.621],"America/Grenada":["Saint George's","GD",12.053,-61.752],"Pacific/Pohnpei":["Palikir","FM",6.925,158.161],"Pacific/Funafuti":["Funafuti","TV",-8.524,179.194],"America/Miquelon":["Saint-Pierre","PM",46.779,-56.177],"America/St_Barthelemy":["Gustavia","BL",17.895,-62.851],"America/Marigot":["Marigot","MF",18.068,-63.083],"Europe/Vaduz":["Vaduz","LI",47.142,9.522],"Europe/San_Marino":["San Marino","SM",43.937,12.446],"Arctic/Longyearbyen":["Longyearbyen","SJ",78.223,15.647],"Atlantic/Stanley":["Stanley","FK",-51.694,-57.857],"America/Anguilla":["The Valley","AI",18.217,-63.058],"America/Lower_Princes":["Philipsburg","SX",18.026,-63.046],"Indian/Christmas":["Flying Fish Cove","CX",-10.422,105.679],"Pacific/Wallis":["Mata-Utu","WF",-13.282,-176.175],"Pacific/Nauru":["Yaren","NR",-.551,166.925],"America/Montserrat":["Brades","MS",16.792,-62.211],"Atlantic/Bermuda":["Hamilton","BM",32.295,-64.783],"Pacific/Norfolk":["Kingston","NF",-29.055,167.966],"Europe/Vatican":["Vatican City","VA",41.903,12.454],"Atlantic/St_Helena":["Jamestown","SH",-15.925,-5.718],"Pacific/Niue":["Alofi","NU",-19.053,-169.92],"Indian/Cocos":["West Island","CC",-12.157,96.823],"Pacific/Pitcairn":["Adamstown","PN",-25.066,-130.101],"Indian/Kerguelen":["Port-aux-Fran\xE7ais","TF",-49.349,70.219],"Atlantic/South_Georgia":["Grytviken","GS",-54.281,-36.509],"Pacific/Palau":["Ngerulmud","PW",7.501,134.624],"Asia/Calcutta":["New Delhi","IN",28.621,77.215]};$a();var q0=new Map,aM=n=>new Promise(t=>setTimeout(t,n)),Fm="forecast",zm=async(n,t)=>{let e=await fetch(n,{signal:AbortSignal.any?AbortSignal.any([t,AbortSignal.timeout(12e3)]):t,cache:"no-store"});if(!e.ok)throw Error(e.status);return e.json()},Om=(n,t,e)=>zm(`https://api.open-meteo.com/v1/forecast?latitude=${n}&longitude=${t}&current=temperature_2m,weather_code&hourly=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=16&timeformat=unixtime`,e).then(i=>i.hourly?i:Promise.reject(Error("empty"))),oM=[[/thunder/,95],[/^(light|heavy)?snowshowers/,85],[/showers/,80],[/snow/,71],[/rain|sleet/,61],[/^clearsky/,0],[/^fair/,1],[/^partly/,2],[/^fog/,48]],cM=n=>(oM.find(t=>t[0].test(n))||[0,3])[1];function lM(n,t){let e=n.properties.timeseries,i={time:[],temperature_2m:[],weather_code:[]},s=new Map;for(let a=0;a<e.length-1;a++){let c=e[a],o=e[a+1],l=Date.parse(c.time),h=Math.round((Date.parse(o.time)-l)/36e5),u=c.data.next_1_hours||c.data.next_6_hours;if(!u)break;let d=c.data.instant.details.air_temperature,p=o.data.instant.details.air_temperature;for(let m=0;m<h;m++)i.time.push(l/1e3+m*3600),i.temperature_2m.push(d+(p-d)*m/h),i.weather_code.push(cM(u.summary.symbol_code))}i.time.forEach((a,c)=>{let o=on(new Date(a*1e3),t),l=i.temperature_2m[c],h=s.get(o)||[l,l,0];s.set(o,[Math.min(h[0],l),Math.max(h[1],l),Math.max(h[2],i.weather_code[c])])});let r=[...s];return{current:{temperature_2m:i.temperature_2m[0],weather_code:i.weather_code[0]},hourly:i,daily:{time:r.map(([a])=>In(a,0,t)/1e3),temperature_2m_min:r.map(a=>a[1][0]),temperature_2m_max:r.map(a=>a[1][1]),weather_code:r.map(a=>a[1][2])}}}async function hM(n,t,e){let i=new AbortController,s=i.signal,r=Om(n,t,s),a=(c,o)=>Promise.race([aM(c),r.catch(()=>0)]).then(()=>o());try{let c=await Promise.any([r,a(1500,()=>Om(n,t,s)),a(3e3,()=>zm(`https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=${n}&lon=${t}`,s).then(o=>lM(o,e)))]);i.abort();try{localStorage[Fm]=JSON.stringify({k:n+t,at:Date.now(),r:c})}catch{}return c}catch{}try{let c=JSON.parse(localStorage[Fm]);if(c.k===n+t&&Date.now()-c.at<864e5){let o=c.r.hourly.time.findIndex(l=>l*1e3>Date.now())-1;return{...c.r,current:o>=0?{temperature_2m:c.r.hourly.temperature_2m[o],weather_code:c.r.hourly.weather_code[o]}:null}}}catch{}return null}function km(n){let t=n.la.toFixed(1),e=n.lo.toFixed(1),i=t+e,s=q0.get(i);if(s&&Date.now()-s.at<18e5)return s.p;let r=hM(t,e,n.z);return q0.set(i,{at:Date.now(),p:r}),r.then(a=>a||q0.delete(i)),r}var Bm=[[0,"clear","sun"],[1,"mostly clear","sun"],[2,"some clouds","part"],[3,"cloudy","cloud"],[48,"fog","fog"],[57,"drizzle","rain"],[67,"rain","rain"],[77,"snow","snow"],[82,"showers","rain"],[86,"snow showers","snow"],[99,"thunderstorms","storm"]],Hr=n=>Bm.find(t=>n<=t[0])||Bm[3],Za='<path fill="#dfe9ea" d="M8 21a5 5 0 0 1 .4-10 7 7 0 0 1 13.3 1.5A4.3 4.3 0 0 1 22 21z"/>',$0=(n,t)=>`<path stroke="${t}" stroke-width="2.2" stroke-linecap="round" d="M${n} 23.5l-1.2 4"/>`;function Vm(n,t){return`<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">${{sun:t?'<path fill="#f7f1e3" d="M19 6a9 9 0 1 0 7 13A8 8 0 0 1 19 6z"/>':'<circle cx="16" cy="16" r="6.5" fill="#ffb627"/><path stroke="#ffb627" stroke-width="2.2" stroke-linecap="round" d="M16 4v2.5M16 25.5V28M4 16h2.5M25.5 16H28M7.5 7.5l1.8 1.8M22.7 22.7l1.8 1.8M24.5 7.5l-1.8 1.8M9.3 22.7l-1.8 1.8"/>',part:(t?'<path fill="#f7f1e3" d="M22 3a6 6 0 1 0 5 9A5.5 5.5 0 0 1 22 3z"/>':'<circle cx="21" cy="10" r="5.5" fill="#ffb627"/>')+Za,cloud:Za,fog:'<path stroke="#dfe9ea" stroke-width="2.6" stroke-linecap="round" d="M6 11h20M4 16.5h18M9 22h18"/>',rain:Za+$0(11,"#7fd0ff")+$0(16,"#7fd0ff")+$0(21,"#7fd0ff"),snow:Za+'<g fill="#fff"><circle cx="10" cy="25.5" r="1.7"/><circle cx="16" cy="27" r="1.7"/><circle cx="22" cy="25.5" r="1.7"/></g>',storm:Za+'<path fill="#ffb627" d="M17 20l-5 6.5h3.5L14 31l6-7h-3.8z"/>'}[n]}</svg>`}var ot=n=>document.getElementById(n),vn=864e5,$m=matchMedia("(prefers-reduced-motion:reduce)").matches,eo=new URLSearchParams(location.hash.slice(1)),Ym=new Intl.DisplayNames(["en"],{type:"region"}),Jm=new Set("IN PK NP BD LK US CA AU NZ PH MY SG AE SA EG ZA KE NG GH".split(" ")),Qe=n=>String(n).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Gt,ui=!0,me=new Date,Mn=!1,je=null,fh=[],ph="",Ci=null,mh="",Hn=null,ts=null,Xr="",qr=0,xh=0,Y0=!1;function uM(){try{let e=JSON.parse(localStorage.city);if(e?.z)return e}catch{}let n=Intl.DateTimeFormat().resolvedOptions().timeZone,t=dh[n]||dh["Asia/Kolkata"];return{n:t[0],cc:t[1],la:t[2],lo:t[3],z:dh[n]?n:"Asia/Kolkata"}}var dM={},es=(n,t)=>(dM[Gt.z+JSON.stringify(t)]||=new Intl.DateTimeFormat("en-US",{timeZone:Gt.z,...t})).format(n),Sn=n=>es(new Date(Math.round(n/6e4)*6e4),Jm.has(Gt.cc)?{hour:"numeric",minute:"2-digit",hour12:!0}:{hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).replace(/\s(?=[AP]M)/i,"\xA0"),Ah=n=>es(n,{weekday:"long",month:"long",day:"numeric"});function to(n,t="at "){let e=on(me,Gt.z),i=on(n,Gt.z)-e,s=e===on(new Date,Gt.z);return i===0?`${t}${Sn(n)}${s&&t?" today":""}`:i===1?`${t}${Sn(n)} ${s?"tomorrow":"the next day"}`:`${t?"on ":""}${Ah(n)} at ${Sn(n)}`}var fM=n=>{let t=Math.round(n/6e4);return`${Math.floor(t/60)} hours${t%60?` and ${t%60} minute${t%60>1?"s":""}`:""}`},Km=new Worker("worker.js?my4kyokl"),yh=new Map,Gm=0;Km.onmessage=({data:n})=>{yh.get(n.id)?.(n.r),yh.delete(n.id),n.error&&console.error(n.error)};var bh=n=>new Promise(t=>{yh.set(++Gm,t),Km.postMessage({id:Gm,...n,c:{la:Gt.la,lo:Gt.lo,z:Gt.z}})}),Hm="";function Zm(){let n=Ja(me),t=un(me),e=ah[n];e!==Hm&&(ot("name").textContent=Hm=e,ot("deva").textContent=ym[n],K0()),ot("date").textContent=es(me,{weekday:"long",month:"long",day:"numeric",year:"numeric"});let i=H0(me),s=ah[(n+1)%30];if(ot("plain").textContent=`${V0(n)}. `+(n===14?`It ends ${to(i)}, when the Moon is exactly full.`:n===29?`It ends ${to(i)}, at the exact new Moon.`:`It ends ${to(i)}, then ${s} begins.`),ot("c").setAttribute("aria-valuenow",n+1),ot("c").setAttribute("aria-valuetext",`${e}, ${V0(n)}, ${ot("date").textContent}`),Mn){let r=Vr(un,n*12,new Date(+me-t%12/12.19*vn));ot("h1").textContent=`The Moon is ${Math.floor(t)}\xB0 ahead of the Sun. Every 12\xB0 is one tithi, so this is number ${n+1} of 30.`,ot("h2").textContent=`Behind it are the stars of ${zr[Ka(me)]}, one of 27 groups along its path. In the old story they are 27 sisters, all married to the Moon.`,ot("h3").textContent=`This tithi lasts ${fM(i-r)}. Others take from 20 to 27 hours, because the Moon moves faster when it is closer to us.`}ot("now").hidden=ot("now2").hidden=ui,AM()}var pM=n=>{let t=document.createRange();return t.selectNodeContents(n),t.getBoundingClientRect().width};function K0(){let n=ot("name"),t=innerWidth>900,e=t?innerHeight<=760?84:100:80,i=ot("txt").getBoundingClientRect().width;n.style.setProperty("--fs",e+"px");let s=pM(n);s>i&&n.style.setProperty("--fs",Math.floor(e*i/s)+"px")}var Z0=n=>n===0?"today":n===1?"tomorrow":n<0?"":`in ${n} days`,vh=n=>Ah(In(n,12,Gt.z)),ns=()=>on(new Date,Gt.z),Ri=n=>`${Sn(n[0])} to ${Sn(n[1])}`,gh=n=>Math.round(["US","BS","KY","PW","FM","MH","LR"].includes(Gt.cc)?n*1.8+32:n)+"\xB0",Wm=n=>{let t=Hn?.hourly;if(!t)return null;let e=Math.round((n/1e3-t.time[0])/3600);return e>=0&&t.temperature_2m[e]!=null?[t.temperature_2m[e],t.weather_code[e]]:null};function J0(){let n=Ci;if(!n)return;let t=c=>c&&Sn(c),e=oi(n.names,{moonrise:t(n.moonrise)}),i=e.some(c=>c.big),s=e.filter(c=>(c.big||!i)&&!(e.length>1&&(/^(Amavasya|Purnima)$/.test(c.name)||c.name==="Sankashti Chaturthi"&&e.some(o=>o.name==="Karwa Chauth")))).slice(0,2),r=[],a=n.n===ns();for(let c of s){let o=n.puja.find(u=>u.of===c.name),l=/Ekadashi/.test(c.name)&&n.breakFast?` Break it ${a?"tomorrow":"the next morning"} from ${Ri(n.breakFast)}.`:c.name==="Pradosh"&&n.pradosh?` That is ${Ri(n.pradosh)}.`:o?` ${o.name} from ${Ri(o.w)}.`:"",h=oi.split(c.name,new Date(n.n*vn).getUTCFullYear());r.push(`<div class="fest"><b>${Qe(c.name)}</b>${Qe(c.say)}${Qe(l)}${h?" "+Qe(h):""}</div>`)}n.breakToday&&!s.some(c=>c.big)&&r.unshift(`<div class="fest"><b>Break the Ekadashi fast</b>From ${Ri(n.breakToday)}.</div>`),ot("today").innerHTML=r.slice(0,2).join(""),ot("today").hidden=Mn||!r.length,t1(),Qm(),jm(),gM()}function Qm(){let n=Ci;if(!n)return;let t="Not today",e=[["Sunrise",n.sunrise?Sn(n.sunrise):t],["Sunset",n.sunset?Sn(n.sunset):t],["Moonrise",n.moonrise?Sn(n.moonrise):t]],i=Hn?.current,s=Hn?Hn.daily.time.findIndex(r=>on(new Date(r*1e3+432e5),Gt.z)===n.n):-1;Hn===!1&&Math.abs(n.n-ns())<9?e.push(["Weather","No answer"]):ui&&i?e.push(["Weather now",`${gh(i.temperature_2m)}, ${Hr(i.weather_code)[1]}`]):s>=0&&e.push(["Weather",`${gh(Hn.daily.temperature_2m_min[s])} to ${gh(Hn.daily.temperature_2m_max[s])}, ${Hr(Hn.daily.weather_code[s])[1]}`]),ot("facts").innerHTML=e.map(([r,a])=>`<div><dt>${r}</dt><dd>${a}</dd></div>`).join("")}var mM=(n,t,e)=>"#"+[1,3,5].map(i=>Math.round(parseInt(n.slice(i,i+2),16)*(1-e)+parseInt(t.slice(i,i+2),16)*e).toString(16).padStart(2,"0")).join("");function jm(){let n=Ci,t=n.times,e=n.n===ns();if(ot("prayH").textContent=`Good and bad times ${e?"today":"on "+vh(n.n)}`,!t){ot("lead").textContent="The Sun does not rise or set here on this day, so there are no prayer times to work out.",ot("hours").innerHTML="";return}ot("lead").textContent="By tradition some hours are good for prayer, and in others people do not start anything new. The hours follow the Sun, so they change every day and in every city.";let i=[],s=(f,g,M,T="good")=>f&&i.push({w:f,title:g,text:M,kind:T}),r=+n.sunrise,a=+n.sunset,c=/^(Sankashti|Karwa)/,o=oi(n.names).some(f=>c.test(f.name));s(t.dawn,"Morning prayer",`It ends at sunrise. If you are up early, ${Ri(t.brahma)} is Brahma Muhurta, the best time for meditation.`),n.breakToday&&s(n.breakToday,"Break the Ekadashi fast","For everyone who fasted yesterday.");for(let f of n.puja)s(f.w,f.name,f.say||`The best time for ${f.of} prayers.`);n.pradosh&&s(n.pradosh,"Pradosh prayers","For Shiva, in the hours after sunset.");let l=t.noon,h="";for(let[f,g]of[[t.rahu,"Rahu Kaal"],[t.yama,"Yamaganda"]])l&&f&&f[0]<l[1]&&f[1]>l[0]&&(h=g,l=f[1]<l[1]?[f[1],l[1]]:f[0]>l[0]?[l[0],f[0]]:null);if(s(l,"Good time to start something new",h?`Abhijit Muhurta, the middle of the day. It runs from ${Ri(t.noon)}, but ${h} covers part of it.`:"Abhijit Muhurta, the middle of the day."),s(t.dusk,"Evening prayer","It starts at sunset."),s(t.rahu,"Do not start anything new","Rahu Kaal, an unlucky time by tradition. What you already began can go on.","wait"),s(t.yama,"Do not start anything new","Yamaganda, another time that people avoid.","wait"),n.moonrise&&Ja(n.moonrise)!==29&&(o||+n.moonrise>a-36e5)){let f=Wm(n.moonrise),g=f&&f[1]>2,M=f?g?` The forecast is ${Hr(f[1])[1]}, so it may be hidden.`:` The forecast is ${Hr(f[1])[1]}, so you should see it.`:"";s([n.moonrise,null],o?"The Moon rises and the fast ends":"The Moon rises",(o?"People eat when they have seen it.":"")+M,"moon")}i.sort((f,g)=>f.w[0]-g.w[0]);let u=Date.now(),d=e?i.find(f=>f.w[0]>u):null,p=d&&Math.round((d.w[0]-u)/6e4),m=p>=60?`${Math.floor(p/60)} h${p%60?` ${p%60} min`:""}`:`${p} min`,y=f=>{let g=Math.max(0,Math.min(1,(Math.min(f-r,a-f)+36e5)/72e5));return mM("#0a1f3d","#3f9fb8",g)};ot("hours").className=Jm.has(Gt.cc)?"ampm":"",ot("hours").innerHTML=i.map((f,g)=>{let M=e&&f.w[1]&&u>=f.w[0]&&u<f.w[1],T=e&&(f.w[1]||f.w[0])<u,w=Wm(f.w[0]),E=y(+f.w[0]),A=i[g+1]?y(+i[g+1].w[0]):E,_=M?"Now":f===d?`Next, in ${m}`:T?"Over":"";return`<li class="${f.kind}${M?" on":""}"><i style="background:linear-gradient(${E},${A})"></i><div class="h"><b>${Sn(f.w[0])}</b>${f.w[1]?`<span>to ${Sn(f.w[1])}</span>`:""}</div><div class="w"><b>${Qe(f.title)}</b>${_?` <em>${_}</em>`:""}<p>${Qe(f.text.trim())}</p></div>${w?`<div class="f">${Vm(Hr(w[1])[2],f.w[0]<r||f.w[0]>=a)}<span>${gh(w[0])}</span></div>`:""}</li>`}).join("")}function gM(){let n=Ci,t=Ja(me),e=Rm(me),i=k0[(n.masa+11)%12];ot("words").innerHTML=[["Tithi",`${ah[t]} until ${to(H0(me),"")}`,"A day of the Moon. There are 30 from one new Moon to the next. A new one starts each time the Moon has moved 12\xB0 further from the Sun."],["Nakshatra",`${zr[Ka(me)]} until ${to(e,"")}`,`The group of stars behind the Moon. There are 27, and the Moon stays about one day in each. To find this one, look for ${vm[Ka(me)]}.`],["Month",`${n.extra?"Extra ":""}${k0[n.masa]}, year ${n.year}`,`In north India the month ends at the full Moon. In Gujarat and Maharashtra it ends at the new Moon${n.dark&&!n.extra?`, so there it is still ${i}`:""}.`],["Muhurta","A slice of the day","Day and night are each cut into 15 equal parts. They are longer or shorter with the season, so the prayer times change every day and in every city."]].map(([s,r,a])=>`<div><dt>${s}</dt><dd><b>${Qe(r)}</b>${Qe(a)}</dd></div>`).join("")}var _M=n=>un(In(n,18,Gt.z));function t1(){let n=ts,t=ot("nextup");if(t.hidden=Mn||!ui||!n,t.hidden)return;let e=ns(),i=[[Ja(me)%15===10?"Ekadashi fast":"Next Ekadashi",n.ekadashi?.[0],"ekadashi"],["Next festival",n.festival?.find(s=>s.n>e),"festival"]].filter(s=>s[1]&&s[1].n>e);t.innerHTML=i.map(([s,r,a])=>`<button data-k="${a}"><span>${s}</span><span>${a==="festival"?Qe(r.name)+", ":""}${vh(r.n)}, ${Z0(r.n-e)}</span></button>`).join("")}async function xM(){let n=ns()+Gt.n+Gt.la;if(Xr===n)return;Xr=n,ts=null,ot("list").innerHTML="";let t=ns(),e={};for(let[i,s]of[["ekadashi",1],["festival",2],["purnima",1],["amavasya",1],["pradosh",1],["sankashti",1]]){let r=await bh({what:"series",kind:i,n:t,count:s,reach:95});if(Xr!==n)return;e[i]=r||[],i==="festival"&&(ts=e,t1())}ts=e,yM()}function yM(){let n=ns(),t=Object.entries(ts).filter(([,i])=>i[0]).map(([i,s])=>[i,s[0]]).sort((i,s)=>i[1].n-s[1].n||(s[0]==="festival")-(i[0]==="festival")),e=new Set;ot("list").innerHTML=t.filter(([i,s])=>i==="festival"||!e.has(i)).map(([i,s])=>{let r=oi([s.name]),a=i==="festival"?e1(s.name):oh[i].line,c=i==="festival"||i==="ekadashi"?s.name:oh[i].name;return`<button data-k="${i}">${i1(_M(s.n),Gt.la<0)}<span><b>${Qe(c)}</b>${Qe(a)}</span><span class="d">${es(In(s.n,12,Gt.z),{weekday:"short",month:"short",day:"numeric"})}<em>${Z0(s.n-n)}</em></span></button>`}).join("")}var e1=n=>oi.say(n);async function vM(n){let t=ns(),e=oh[n],i=ot("guide"),s=ts?.[n]||[],r=o=>{let l=s[0],h=n==="festival",u=l&&[l.breakFast&&`Fast from sunrise at ${Sn(l.sunrise)}. Break the fast on ${Ah(l.breakFast[0])}, from ${Ri(l.breakFast)}.`,l.also&&`Some groups fast on ${vh(l.also)}.`,l.pradosh&&`Pray from ${Ri(l.pradosh)}.`,(n==="sankashti"||n==="purnima")&&l.moonrise&&`The Moon rises at ${Sn(l.moonrise)}.`,h&&e1(l.name),h&&l.puja&&`${l.puja.name} from ${Ri(l.puja.w)}.`,h&&oi.split(l.name,new Date(l.n*vn).getUTCFullYear())].filter(Boolean);i.innerHTML=`<h2>${h?"Festivals":e.name}</h2>${l?`<div class="next"><b>${h||n==="ekadashi"?Qe(l.name)+", ":""}${vh(l.n)}${l.n-t>=0?", "+Z0(l.n-t):""}</b>${u.map(d=>`<p>${Qe(d)}</p>`).join("")}</div>`:""}${h?"":`<p>${e.what}</p><h3>What people do</h3><ul>${e.make.map(d=>`<li>${d}</li>`).join("")}</ul>`}<h3>After that</h3><ul class="dates">${o?s.slice(1).map(d=>`<li><button data-n="${d.n}"><span>${es(In(d.n,12,Gt.z),{weekday:"long",month:"long",day:"numeric",year:"numeric"})}</span><span>${h||n==="ekadashi"?Qe(d.name.replace(/ Ekadashi$/,"")):""}</span></button></li>`).join(""):"<li>Working out the dates.</li>"}</ul>${n==="ekadashi"?"<p>Some groups, such as ISKCON, count the day in another way and may fast a day later.</p>":""}<div class="ends">${l?`<button class="go" data-n="${l.n}">Show this day</button>`:""}${["ekadashi","purnima","amavasya"].includes(n)?`<a class="link" style="color:inherit" href="${n}/">All dates</a>`:""}<button class="link" data-shut>Close</button></div>`};r(!1),ot("gd").showModal(),ot("gd").scrollTop=0,i.querySelector(".go,.link")?.focus({preventScroll:!0});let a=Xr,c=await bh({what:"series",kind:n,n:t,count:MM(n),reach:220});a!==Xr||!c||(s=c,r(!0))}var MM=n=>n==="festival"?9:6,Xm=0;function n1(n){clearTimeout(Xm),Xm=setTimeout(async()=>{let t=on(me,Gt.z),e=t+Gt.n+Gt.la;if(e!==mh){mh=e;let i=await bh({what:"day",n:t});if(mh!==e)return;Ci=i,J0(),$r&&($r(),$r=null),xM()}else J0()},n?0:140)}var ji=12;function i1(n,t){let e=n<180,i=Math.cos(n*Math.PI/180);return`<svg viewBox="-13 -13 26 26"><circle r="${ji}" fill="#0d4657"/><path fill="#f7f1e3" d="M0,${-ji}A${ji},${ji} 0 0 1 0,${ji}A${(ji*Math.abs(i)).toFixed(2)},${ji} 0 0 ${i>0?0:1} 0,${-ji}"${e===t?' transform="scale(-1,1)"':""}/></svg>`}function SM(){let[n,t]=Cm(new Date(+me)),e=on(n,Gt.z)+1,i=on(t,Gt.z),s=e+Gt.n+Gt.la;if(s===ph)return;ph=s,fh=[];for(let c=e;c<=i;c++)fh.push(c);let r=on(new Date,Gt.z),a=c=>es(In(c,12,Gt.z),{month:"short"});ot("mon").textContent=a(e)===a(i)?es(In(e,12,Gt.z),{month:"long"}):`${a(e)} to ${a(i)}`,ot("days").innerHTML=fh.map((c,o)=>{let l=In(c,18,Gt.z),h=es(l,{day:"numeric"});return`<button data-n="${c}"${c===r?' class="now"':""} aria-label="${Ah(l)}">${i1(un(l),Gt.la<0)}${h}${h==="1"||!o?`<small>${a(c)}</small>`:""}</button>`}).join(""),$r=()=>bh({what:"days",n:e,to:i}).then(c=>{ph!==s||!c||c.forEach((o,l)=>{if(!o.length)return;let h=ot("days").children[l];h.insertAdjacentHTML("beforeend",`<i${o[0].big?"":' class="s"'}></i>`),h.title=o.map(u=>u.name).join(", "),h.setAttribute("aria-label",h.getAttribute("aria-label")+", "+h.title)})}),Ci&&($r(),$r=null),ja=null}var $r=null,ja=null;function AM(){SM();let n=on(me,Gt.z),t=fh.indexOf(n);if(t===ja)return;let e=ot("days").children;ja!==null&&e[ja]?.removeAttribute("aria-current"),ja=t;let i=e[t];if(i){i.setAttribute("aria-current","true");let s=ot("days");s.scrollWidth>s.clientWidth&&s.scrollTo({left:i.offsetLeft-s.offsetLeft-s.clientWidth/2+23,behavior:"auto"})}}function hi(n,t){+n<-22089888e5||+n>41024448e5||(me=new Date(+n),je?.set(me),Zm(),n1(t))}function Is(n,t=!1){no(),cancelAnimationFrame(xh);let e=+me,i=+n,s=performance.now(),r=$m||Math.abs(i-e)>45*vn?0:Math.min(1100,350+Math.abs(i-e)/vn*40);if(ui=t,!r)return hi(n,1);let a=()=>{let c=Math.min(1,(performance.now()-s)/r),o=c<.5?2*c*c:1-(2-2*c)**2/2;hi(new Date(e+(i-e)*o),c===1),c<1&&(xh=requestAnimationFrame(a))};a()}var s1=()=>Is(new Date,!0);function r1(n){if(n===on(new Date,Gt.z))return s1();let t=L0(F.Sun,new Es(Gt.la,Gt.lo,0),1,In(n,0,Gt.z),1)?.date;Is(t&&on(t,Gt.z)===n?new Date(+t+6e4):In(n,12,Gt.z))}function no(){qr&&cancelAnimationFrame(qr),qr=0,ot("play").textContent="Play one month"}function bM(){if(qr)return no();cancelAnimationFrame(xh),ui=!1,ot("play").textContent="Stop",_h();let n=+me,t=performance.now(),e=()=>{let i=(performance.now()-t)/15e3;if(i>=1)return hi(new Date(n+29.53*vn),1),no();hi(new Date(n+i*29.53*vn)),qr=requestAnimationFrame(e)};qr=requestAnimationFrame(e)}var _h=()=>{Y0=!0,ot("grab").hidden=ot("halo").hidden=!0};function io(n){Mn=n,document.body.classList.toggle("sky",n),ot("how").hidden=!n;for(let t of["a1","facts"])ot(t).hidden=n;if(Ci&&J0(),ot("in").hidden=!0,!n)for(let t of["pS","pE","pN","grab","halo"])ot(t).hidden=!0;n||no(),Zm(),wh(),je?.view(n?1:0,$m),ot("hero").getBoundingClientRect().top<-40&&scrollTo({top:0})}function wh(){if(!je)return;let n=ot("stage").getBoundingClientRect(),t=n.width,e=n.height,i=innerWidth>900,s=i?ot("txt").getBoundingClientRect().right-n.left+20:0,r=i?[s+10,14,t-s-34,e-28]:[0,Mn?34:4,t,e-(Mn?34:8)],a=i?Math.min(132,e*.15):84,c=i?t-a-30:14,o=i?26:14;Object.assign(ot("in").style,{left:c+"px",top:o+"px",width:a+"px",height:a+"px"}),ot("inS").textContent=`Seen from ${Gt.n}`,je.size(t,e,r,[c,o,a],i?[(s+10)/t*2-1,9]:[-9,9]),K0()}var Qa=(n,t,e,i)=>{let s=ot(n);s.hidden=!i,i&&(s.style.transform=`translate(${t}px,${e}px) translate(-50%,-50%)`)};function wM(n){let t=Mn&&n.s>.85;ot("in").hidden=!(Mn&&n.s>.6),Qa("pS",n.sun[0],n.sun[1]+n.px*1.45+2,t&&Math.hypot(n.moon[0]-n.sun[0],n.moon[1]-n.sun[1])>n.px*3),Qa("pE",n.earth[0],n.earth[1]+n.px*.1,!1);let e=innerWidth<=900;e&&(ot("pN").textContent=zr[Ka(me)]),Qa("pN",Math.min(document.documentElement.clientWidth-74,Math.max(74,n.ring[0])),n.ring[1],t&&e),Qa("grab",e?document.documentElement.clientWidth-82:n.moon[0]+(n.moon[0]<n.earth[0]?-1:1)*(n.px+84),e?34:n.moon[1],t&&!Y0),Qa("halo",n.moon[0],n.moon[1],t&&!Y0),ot("halo").style.width=ot("halo").style.height=n.px*2+14+"px"}function TM(){let n=ot("c"),t=null,e=s=>{let r=n.getBoundingClientRect();return[s.clientX-r.left,s.clientY-r.top]};n.onpointerdown=s=>{if(s.button)return;let[r,a]=e(s);if(Mn){let c=je.pick(r,a);if(!c||c.r>6.9)return;t={a:c.a,e:un(me),x:r,y:a,k:c}}else t={x:r,y:a,t0:+me};no(),cancelAnimationFrame(xh),n.setPointerCapture(s.pointerId),n.classList.add("drag")},n.onpointermove=s=>{let[r,a]=e(s);if(!t){if(Mn){let c=je.pick(r,a);n.style.cursor=c&&c.r<6.9?"":"default"}else n.style.cursor="";return}if(!(!t.go&&Math.hypot(r-t.x,a-t.y)<5))if(t.go=!0,ui=!1,Mn){_h();let c=je.pick(r,a);if(!c||c.r<.5)return;let o=yn(c.a-t.a+180,360)-180;t.a=c.a,t.e+=o,hi(Vr(un,yn(t.e,360),new Date(+me+o/12.19*vn)))}else hi(new Date(t.t0+(r-t.x)/Math.max(320,n.clientWidth*.45)*15*vn))};let i=()=>{if(t){if(n.classList.remove("drag"),!t.go&&Mn&&t.k.r>1.9&&t.k.r<4.4){let s=Math.floor(t.k.a/12)*12+6,r=yn(s-un(me)+180,360)-180;_h(),Is(Vr(un,s,new Date(+me+r/12.19*vn)))}else t.go&&n1(1);t=null}};n.onpointerup=i,n.onpointercancel=i,n.onkeydown=s=>{let r={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[s.key];r&&(s.preventDefault(),_h(),Is(new Date(+me+r*vn)))}}var EM=null,Mh=n=>n.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),Th=()=>EM||=fetch("data/cities.txt").then(n=>n.text()).then(n=>{let t=n.trim().split(`
`),e=t.shift().split("|");return t.map(i=>{let[s,r,a,c,o,l,h,u]=i.split("|");return{n:s,ad:c,cc:o,la:+l,lo:+h,z:e[u],k:[s,r,...a.split(",")].filter(Boolean).map(Mh)}})}),qm=0;function Q0(n=0){let t=Gt;clearTimeout(qm),km(Gt).then(e=>{Gt===t&&(Hn=e||!1,Ci&&(Qm(),jm()),e||(qm=setTimeout(Q0,n?3e5:3e4,n+1)))})}addEventListener("online",()=>Hn||Q0());function so(n){Gt={n:n.n,cc:n.cc,la:n.la,lo:n.lo,z:Pm(n.z)};try{localStorage.city=JSON.stringify(Gt)}catch{}ot("city").textContent=`${Gt.n}, ${Ym.of(Gt.cc)}`,ph=mh=Xr="",Ci=ts=Hn=null,Q0(),je?.place(Gt.la,Gt.lo),ui&&(me=new Date),wh(),hi(me,1)}var li=[],Wr=0;async function RM(){let n=Mh(ot("q").value.trim());if(!n)return li=[],Sh();let t=await Th();if(n!==Mh(ot("q").value.trim()))return;let e=[],i=[];for(let s of t)if(s.k.some(r=>r.startsWith(n))?e.push(s):i.length<8&&s.k.some(r=>r.includes(" "+n))&&i.push(s),e.length>40)break;e.sort((s,r)=>r.k.includes(n)-s.k.includes(n)),li=[...e,...i].slice(0,8),Wr=0,Sh(n)}function Sh(n){ot("msg").hidden=!(n&&!li.length),ot("msg").textContent="No city with that name. Try a bigger one close by.",ot("res").innerHTML=li.map((t,e)=>`<li><button data-i="${e}"${e===Wr?' class="on"':""}>${Qe(t.n)}<span>${Qe([t.ad,Ym.of(t.cc)].filter(Boolean).join(", "))}</span></button></li>`).join("")}ot("city").onclick=()=>{ot("q").value="",li=[],Sh(),ot("dlg").showModal(),ot("q").focus(),Th()};ot("q").oninput=RM;ot("q").onkeydown=n=>{n.key==="Enter"&&li[Wr]&&(n.preventDefault(),so(li[Wr]),ot("dlg").close());let t={ArrowDown:1,ArrowUp:-1}[n.key];t&&li.length&&(n.preventDefault(),Wr=yn(Wr+t,li.length),Sh(1))};ot("res").onclick=n=>{let t=n.target.closest("button");t&&(so(li[t.dataset.i]),ot("dlg").close())};ot("dlg").onclick=n=>{n.target===ot("dlg")&&ot("dlg").close()};ot("here").onclick=()=>{let n=t=>{ot("msg").hidden=!1,ot("msg").textContent=t};if(!navigator.geolocation)return n("This browser does not share a location. Type your city instead.");n("Looking for you."),navigator.geolocation.getCurrentPosition(async t=>{let{latitude:e,longitude:i}=t.coords,s=await Th(),r=Math.cos(e*Math.PI/180),a=null,c=1e9;for(let o of s){let l=(o.la-e)**2+((yn(o.lo-i+180,360)-180)*r)**2;l<c&&(c=l,a=o)}so({...a,la:e,lo:i,z:Intl.DateTimeFormat().resolvedOptions().timeZone||a.z}),ot("dlg").close()},()=>n("The location is switched off for this page. Type your city instead."),{timeout:12e3,maximumAge:6e5})};ot("why").onclick=()=>io(!0);ot("back").onclick=()=>io(!1);ot("play").onclick=bM;ot("now").onclick=ot("now2").onclick=s1;ot("days").onclick=n=>{let t=n.target.closest("button");t&&r1(+t.dataset.n)};ot("prev").onclick=()=>Is(new Date(+me-29.53*vn));ot("next").onclick=()=>Is(new Date(+me+29.53*vn));Gt=uM();eo.get("t")&&(me=new Date(eo.get("t")),ui=!1);for(let n of["nextup","list"])ot(n).onclick=t=>{let e=t.target.closest("button");e&&vM(e.dataset.k)};ot("gd").onclick=n=>{let t=n.target.closest("[data-n]");t?(ot("gd").close(),Mn&&io(!1),r1(+t.dataset.n),scrollTo({top:0})):(n.target===ot("gd")||n.target.closest("[data-shut]"))&&ot("gd").close()};try{je=Um(ot("c"),wM),TM()}catch(n){console.error(n),document.body.classList.add("nogl"),ot("why").hidden=!0}eo.get("city")&&Th().then(n=>{let t=Mh(eo.get("city")),e=n.find(i=>i.k.includes(t));e&&so(e)});so(Gt);eo.has("sky")&&(je&&(je.A.s=je.A.to=1),io(!0));document.fonts.load("700 40px Anek").then(()=>document.fonts.ready).then(()=>{je?.ready(),K0()});new ResizeObserver(()=>wh()).observe(ot("hero"));addEventListener("resize",()=>{wh(),je&&je.go()});setInterval(()=>{ui&&!document.hidden&&hi(new Date)},2e4);document.addEventListener("visibilitychange",()=>{ui&&!document.hidden&&hi(new Date)});window.panchang={get t(){return me},get busy(){return yh.size+(ts?0:1)},get city(){return Gt},to:hi,fly:Is,view:io,sc:je};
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
