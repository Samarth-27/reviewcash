import { useState } from "react";
const base={width:"100%",padding:"10px 14px",borderRadius:8,fontSize:14,outline:"none",transition:"border .2s"};
export function Field({label,error,hint,type="text",rows=4,...p}) {
  const [f,sf]=useState(false);
  const bc=error?"#ff4d4f":f?"var(--orange)":"var(--gray-200)";
  return <div style={{marginBottom:16}}>
    {label&&<label style={{display:"block",marginBottom:5,fontWeight:500,fontSize:14}}>{label}</label>}
    {type==="textarea"
      ?<textarea {...p} rows={rows} onFocus={()=>sf(true)} onBlur={()=>sf(false)} style={{...base,border:`1.5px solid ${bc}`,resize:"vertical",fontFamily:"DM Sans,sans-serif",background:"#fff",...p.style}}/>
      :<input type={type} {...p} onFocus={()=>sf(true)} onBlur={()=>sf(false)} style={{...base,border:`1.5px solid ${bc}`,background:"#fff",...p.style}}/>}
    {error&&<p style={{color:"#ff4d4f",fontSize:12,marginTop:4}}>{error}</p>}
    {hint&&<p style={{color:"var(--gray-500)",fontSize:12,marginTop:4}}>{hint}</p>}
  </div>;
}
export function SelectField({label,children,error,...p}) {
  return <div style={{marginBottom:16}}>
    {label&&<label style={{display:"block",marginBottom:5,fontWeight:500,fontSize:14}}>{label}</label>}
    <select {...p} style={{width:"100%",padding:"10px 14px",border:`1.5px solid ${error?"var(--red)":"var(--gray-200)"}`,borderRadius:8,fontSize:14,outline:"none",background:"#fff",...p.style}}>{children}</select>
    {error&&<p style={{color:"var(--red)",fontSize:12,marginTop:4}}>{error}</p>}
  </div>;
}
export default Field;