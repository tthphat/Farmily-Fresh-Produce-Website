import Image from "next/image";
export default function MemberCard(prop) {
    const name = prop.name;
    const role = prop.role;
    const mssv = prop.mssv;
    const img = prop.img;
    return (
        <div>
            <Image
                src={img}
                alt={name}
                width={150}
                height={150}
                className="rounded-full object-cover"
            />
            <div></div>
        </div>
    )
}