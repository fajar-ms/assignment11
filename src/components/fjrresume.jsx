import React,{useEffect,useState} from "react";
import "../assets/css/style.css";
function Fajar(){
    const [resume,setResume]=useState(null);
    useEffect(()=>{
        fetch("http://localhost:5000/api/resume")
        .then((res)=>res.json())
        .then((data)=>setResume(data))
        .catch((err)=>console.error(err));
    },[]);
    if (!resume) return <h2>Loading...</h2>;

    return (
    <div className="container">
        {/* LEFT COLUMN */}
        <div className="left-column">
        <h1>{resume.name}</h1>

        <div style={{ textAlign: "center" }}>
            <img
            src={resume.profilePicture}
            alt={resume.name}
            height="150px"
            width="115px"
            />
        </div>

        <h2 className="htwol">CONTACT</h2>
        <p className="paragraph">
            {resume.contact.email}<br />
            {resume.contact.phone}<br />
            {resume.contact.address}
        </p>

        <h2 className="htwol">SKILLS</h2>
        <ul className="paragraph">
            {resume.skills.map((skill, i) => (
            <li key={i}>{skill}</li>
            ))}
        </ul>

        <h2 className="htwol">LANGUAGES</h2>
        <p className="paragraph">{resume.languages.join(" | ")}</p>
        </div>

        {/* RIGHT COLUMN */}
        <div className="right-column">
        <h2 className="htwor">OBJECTIVE</h2>
        <p>{resume.objective}</p>

        <h2 className="htwor">EDUCATION</h2>
        {resume.education.map((edu, i) => (
            <p key={i} className="paragraph">
            <b>{edu.course}</b><br />
            {edu.institution}<br />
            {edu.duration}
            </p>
        ))}

        <h2 className="htwor">PROJECTS</h2>
        {resume.projects.map((p, i) => (
            <p key={i} className="paragraph">
            <b>{p.title}</b><br />
            {p.description}
            </p>
        ))}

        <h2 className="htwor">INTERESTS</h2>
        <p className="paragraph">{resume.interests.join(" | ")}</p>
        </div>
    </div>
    );



}
export default Fajar;