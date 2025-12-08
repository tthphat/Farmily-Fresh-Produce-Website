import Image from "next/image";
import '../../style/contact/MemberCard.css'

export default function MemberCard(prop) {
    const name = prop.name;
    const role = prop.role;
    const mssv = prop.mssv;
    const img = prop.img;
    return (
        <div className="card-container">
            <Image
                src={img}
                alt={name}
                width={110}
                height={110}
                className="rounded-full object-cover"
            />
            <div className="card-decs">
                <div className="cardMem-text"><span>Tên: </span>{name}</div>
                <div className="cardMem-text"><span>MSSV: </span>{mssv}</div>
                <div className="cardMem-text"><span>Vai trò: </span>{role}</div>
            </div>
        </div>
    )
}