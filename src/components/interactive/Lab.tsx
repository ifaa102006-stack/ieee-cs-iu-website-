"use client";
import {useState} from "react";
import Link from "next/link";
const tasks = [
["C++","int a[] = {3, 7, 9};\ncout << a[1] + a[0];",["7","10","16"],1,"Indexing starts at 0. Add 7 and 3.","العدّ يبدأ من الصفر، فنجمع ٧ و٣.","competitive-programming"],
["CSS",".grid { display: grid;\n  grid-template-columns: 1fr 2fr;\n  width: 300px; gap: 0; }",["100px","150px","200px"],2,"The second column gets two of three equal shares.","العمود الثاني بياخذ حصتين من أصل ثلاث حصص متساوية.","fullstack-cloud"],
["DATA","x = [2, 4, 6, 8, 90]\nmedian(x)",["6","22","8"],0,"The middle value of the sorted list is 6. The mean is 22.","الوسيط هو القيمة بالنص بعد الترتيب، أي ٦. المتوسط الحسابي ٢٢.","ai-data-science"]
] as const;
export function Lab({ar}:{ar:boolean}){
 const [i,setI]=useState(0),[answer,setAnswer]=useState(-1);
 const [name,code,choices,right,en,arabic,path]=tasks[i];
 return <section id="lab" className="rounded-3xl bg-[#032438] shadow-2xl border border-sky/40 p-5 sm:p-7 space-y-5">
 <div dir="ltr" className="flex justify-between text-sm font-mono text-sky"><b>IU / CODE LAB</b><span>0{i+1} — 03</span></div>
 <h2 className="text-xl font-bold text-white">{i===1?(ar?"كم عرض العمود الثاني؟":"How wide is column two?"):(ar?"شو الناتج؟":"What’s the output?")}</h2>
 <div dir="ltr" className="border-s-2 border-yellow bg-white/5 p-4 rounded-e-xl font-mono"><small className="text-yellow">{name}</small><pre className="whitespace-pre-wrap break-words text-sm mt-2 leading-7">{code}</pre></div>
 <div dir="ltr" className="grid grid-cols-3 gap-2">{choices.map((v,j)=><button key={v} onClick={()=>setAnswer(j)} className={'rounded-xl py-3 font-bold border cursor-pointer '+(answer>=0&&j===right?'bg-yellow text-navy-deep':answer===j?'border-red-300 text-red-200':'border-sky/50 hover:bg-white/10')}>{v}</button>)}</div>
 <div aria-live="polite">{answer>=0&&<><p><strong className="text-yellow">{answer===right?(ar?"صح! ":"Correct! "):(ar?"جرّب مرة ثانية. ":"Try again. ")}</strong>{ar?arabic:en}</p><Link className="underline text-sky" href={'/'+(ar?'ar':'en')+'/tracks/'+path+'/'}>{ar?"استكشف المسار":"Explore this track"}</Link></>}</div>
 <button className="text-yellow font-bold cursor-pointer hover:underline" onClick={()=>{setI((i+1)%tasks.length);setAnswer(-1)}}>{ar?"التحدّي التالي ←":"Next challenge →"}</button>
 </section>
}
