// student : h1 name p rollno p departement p cgpa  p email p phone p address

// function Card(props) {
//     return (
//         <>
//             <h1>{props.name}</h1>
//             <p>Roll No: {props.rollno}</p>
//             <p>Department: {props.department}</p>
//             <p>CGPA: {props.cgpa}</p>
//             <p>Email: {props.email}</p>
//         </>
//     )
// }

function Card ({name, rollno, dept, cgpa, email, skills=[]}) {
    return (
        <div className="shadow-xl rounded-xl p-5 bg-blue-100">
            <h2 className="text-xl font-bold">Name: {name}</h2>
            <p className="font-bold">Roll No: {rollno}</p>
            <p className="font-bold">Department : {dept}</p>
            <p className="font-bold">CGPA : {cgpa}</p>
            <p className="font-bold">Email : {email}</p>
            <p className="font-bold">Skills : {skills.join(", ")}</p>
            <button className="font-bold mx-auto mt-2 bg-blue-500 text-white rounded-lg p-1 hover:text-blue-500 ">Increment CGPA</button>

                      

        </div>
        // <>  
        //     <h2>Name: {name}</h2>
        //     <p>Roll No: {rollno}</p>
        //     <p>Department: {department}</p>
        //     <p>CGPA: {cgpa}</p>
        //     <p>Email: {email}</p>
        //     <p>skills: {skills.join(", ")}</p>
        // </>
    )
}
export default Card