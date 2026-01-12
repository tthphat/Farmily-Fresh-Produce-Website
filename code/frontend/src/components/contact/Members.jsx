import MemberCard from './MemberCard'
import '../../style/contact/Members.css'

export default function Members() {
    const members = [
        {name: 'Trương Thành Phát',mssv: 23120319 ,role: 'Team lead + Dev', img: '/avatar/tphat.png'},
        {name: 'Nguyễn Đức Mạnh' ,mssv: 23120295 ,role: 'Design + Dev', img: '/avatar/dmanh.png'},
        {name: 'Nguyễn Khả Như',mssv: 23120311 ,role: 'BA + Dev', img: '/avatar/knhu.png'},
        {name: 'Thái Thiên Phú',mssv: 23120327 ,role: 'Dev + Tester', img: '/avatar/tphu.png'},
        {name: 'Bửu Huỳnh Vĩnh Phúc',mssv: 23120328 ,role: 'Dev + Tester', img: '/avatar/vphuc.png'},
    ]

    return (
        <div className='members-container'>
            { members.map((member, index) => (
                <MemberCard key={index} {...member}/>
            ))}     
        </div>
    )
}