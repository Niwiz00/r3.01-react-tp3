export default function Avatar({ prenom, avatar = prenom?.charAt(0).toUpperCase() || 'NON' }) {
    return <div className="avatar">{avatar}</div>;
}
