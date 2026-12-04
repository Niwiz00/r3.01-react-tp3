export default function Carte({children,className}){
    return (<div className={`carte ${className}`.trim()}>{children}</div>)
}