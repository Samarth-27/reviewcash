import { STATUS } from "@/utils/helpers";
export default function Badge({ status }) {
  const c = STATUS[status] || { bg:"#f5f5f5", color:"#888", label:status };
  return <span style={{background:c.bg,color:c.color,padding:"3px 10px",borderRadius:20,fontSize:12,fontWeight:600,whiteSpace:"nowrap",display:"inline-block"}}>{c.label}</span>;
}
