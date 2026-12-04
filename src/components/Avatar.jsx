export default function Avatar({ prenom }) {
    return <div className="avatar">{prenom?.charAt(0).toUpperCase()|| 'NON'}</div>;
}
