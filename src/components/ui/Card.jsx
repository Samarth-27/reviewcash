export default function Card({children,padding=24,style={},className=""}) {
  return <div className={className} style={{background:"var(--white)",borderRadius:"var(--r)",border:"1px solid var(--gray-200)",boxShadow:"var(--sh-sm)",padding,...style}}>{children}</div>;
}
