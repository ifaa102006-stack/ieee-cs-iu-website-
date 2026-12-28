(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,70753,a=>{"use strict";var b=a.i(43476),c=a.i(18071);function d(a){return new Date(a).toISOString().replace(/[-:]/g,"").replace(/\.\d{3}Z$/,"Z")}function e(a){return a.replace(/\\/g,"\\\\").replace(/\r?\n/g,"\\n").replace(/,/g,"\\,").replace(/;/g,"\\;")}var f=a.i(56420);let g={name:"calendar-plus",size:24,node:[["path",{d:"M16 18h6",key:"987eiv"}],["path",{d:"M16 2v3",key:"otl347"}],["path",{d:"M19 15v6",key:"10aioa"}],["path",{d:"M21 11.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8.3",key:"19px6g"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M8 2v3",key:"1ioesn"}]]};g.node;let h=(0,f.f)(g);a.s(["AddToCalendarButton",0,function({event:a,locale:f,label:g,className:i=""}){return(0,b.jsxs)("button",{type:"button",onClick:()=>{let b,g,h,i,j,k,l,m,n;l=new Blob([(b=e((0,c.O)(a.title,f)),g=e(`${(0,c.O)(a.summary,f)}

${a.registrationUrl}`),h=e((0,c.O)(a.location,f)),i=d(new Date().toISOString()),j=d(a.startIso),k=d(a.endIso),`BEGIN:VCALENDAR\r
VERSION:2.0\r
PRODID:-//IEEE Computer Society Al-Isra University//Events//EN\r
CALSCALE:GREGORIAN\r
METHOD:PUBLISH\r
BEGIN:VEVENT\r
UID:${a.slug}@ieee-cs-iu\r
DTSTAMP:${i}\r
DTSTART:${j}\r
DTEND:${k}\r
SUMMARY:${b}\r
DESCRIPTION:${g}\r
LOCATION:${h}\r
END:VEVENT\r
END:VCALENDAR`)],{type:"text/calendar;charset=utf-8"}),m=URL.createObjectURL(l),(n=document.createElement("a")).href=m,n.download=`${a.slug}.ics`,document.body.appendChild(n),n.click(),document.body.removeChild(n),URL.revokeObjectURL(m)},className:`inline-flex items-center justify-center gap-2 rounded-lg border border-sky/60 bg-white px-5 py-3 text-sm font-bold text-navy hover:bg-sky-soft hover:border-navy transition-colors cursor-pointer ${i}`,children:[(0,b.jsx)(h,{className:"h-4 w-4 text-navy","aria-hidden":"true"}),(0,b.jsx)("span",{children:g})]})}],70753)}]);