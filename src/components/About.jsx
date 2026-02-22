import avatar from "../assets/avatar.png"

function About(){
    return (
    <div>
        <div className="text-left pt-5 pl-30 max-w-screen">
            <p>Prerequisite to get started react.js</p>
            <ul className="list-inside">
                <li>HTML</li>
                <li>CSS</li>
                <li>JavaScript</li>
            </ul>
        </div>
        <div className="text-left pb-5 pl-20 max-w-screen">
            <img src={avatar} alt="Avatar" className="rounded-full" />
            <p className="text-lg pt-5 pl-10">Asabeneh Yetayeh</p>
        </div>
    </div>
    );
}

export default About;