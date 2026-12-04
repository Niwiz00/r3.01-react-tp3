export default function Carte({children,className}){
    const classe = ['carte',className].join(' ')
    return (<div className={classe}>{children}</div>)
}