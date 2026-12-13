// 1. Learning React 1st
// import './App.css'
// function App() {
//     const name = "Alex";
//     const age = 16;

//     return (
//         <div>
//            {/* Main heading */}
//           <h1 className="title">Hello React!</h1>
//             <h4>Hello, {name}!</h4>
//             <p>I am {age} years old.</p>
//             <label htmlFor="username">Username:</label>
//             <input id="username" type="text"></input>
//             <input type="text" placeholder="Enter your name" />
//             <br />
//             <p>{10 + 20}</p>
//             <p>{name}</p>
//             <p>{age > 18 ? "Adult" : "Minor"}</p>
//         </div>
//     );
// }

// export default App;

// 2nd Learning  of making component
// import './App.css';

// function Welcome() {
//     return (
//         <h2>Welcome to my React app!</h2>
//     );
// }

// function App() {
//     return (
//         <div>
//             <h1>Hello React!</h1>
//             <Welcome />

//         </div>
//     );
// }

// export default App;

// Lesson 4: Reusable components

// import './App.css';

// // Reusable Product Component
// function ProductCard() {
//     return (
//         <div>
//             <h2>Laptop</h2>
//             <p>Price: $500</p>
//         </div>
//     );
// }

// // Student Component with default props
// function StudentCard({
//     name = "Unknown Student",
//     course = "Not Assigned",
//     age = 12,
//     onGreet
// }) {
//     return (
//         <div>
//             <h2>{name}</h2>
//             <p>Course: {course}</p>
//             <p>Age: {age}</p>

//             <button onClick={() => onGreet(name)}>
//                 Say Hello
//             </button>

//             <p>
//                 {age >= 18 ? "Adult" : "Minor"}
//             </p>
//         </div>
//     );
// }

// // Conditional Rendering Component
// function UserStatus({ isLogin }) {
//     return (
//         <div>
//             <h2>
//                 {isLogin ? "Welcome Back!" : "Please Login!"}
//                 {isLogin && <p>Welcome Back!</p>}


//             </h2>
//         </div>
//     );
// }

// // Main App Component
// function App() {
//     const hasPermission = true;
//     const students = ["Ali", "Ahmed", "Sara", "John"];
//     const fruits  = ["Apple", "Mango", "Grapes"];
//     const products = [
//   { id: 1, name: "Laptop" },
//   { id: 2, name: "Mobile" },
//   { id: 3, name: "Keyboard" }
// ];

//     function greetStudent(studentName) {
//         alert("Hello " + studentName + "!");
//     }

//     return (
//         <div>
//             <h1>Our Products</h1>
//             {hasPermission&&(
//                 <p>You have hasPermission to access this page.</p>
//             )}

//             <ProductCard />
//             <ProductCard />
//             <ProductCard />

//             <h1>Our Students</h1>

//             <StudentCard
//                 name="Ali"
//                 course="React"
//                 age={20}
//                 onGreet={greetStudent}
//             />
//             {students.map((student) => (
//                 <p>{student}</p>
//             ))}
//             {fruits.map((fruit)=>(
//                    <p>{fruit}</p>
//             ))}
//             <StudentCard
//                 name="Ahmed"
//                 course="Python"
//                 onGreet={greetStudent}
//             />
//             {products.map((product) => (
//   <p key={product.id}>{product.name}</p>
// ))}
//             <StudentCard
//                 name="Sara"
//                 course="JavaScript"
//                 age={22}
//                 onGreet={greetStudent}
//             />

//             <h1>User Status</h1>

//             <UserStatus isLogin={true} />
//             <UserStatus isLogin={false} />

//         </div>
//     );
// }

// export default App;

// ------> Components End

// Lesson 5 : useState
// import { useState } from "react";
// function App() {
//     const [count, setCount] = useState(10)
//     const [name, setName] = useState("Ali");
//     const [age, setAge] = useState(20);
//     const [isLogin, setIsLogin] = useState(true);
//      const [user, setUser] = useState({
//         name: "Ali",
//         age: 20,
//         city: "Lahore"
//      })
//     const [students, setStudents] = useState([
//     { id: 1, name: "Ali" },
//     { id: 2, name: "Ahmed" },
//     { id: 3, name: "Sara" }
//   ]);
// function addStudent() {
//     setStudents([...students, "John"]);
//   }
// function removeStudent(id){
//     setStudents(
//         students.filter((student)=> student.id != id)
//     )
// }

//     return (
//         <div>
//             <h1>Counter : {count}</h1>
//             <h1>Name : {name}</h1>
//             <h1>{user.name}</h1>
//       <p>Age: {user.age}</p>
//       <p>City: {user.city}</p>
//             <h1>{isLogin ? "Welcome Back!" : "Please Login"}</h1>
//             <button onClick={() => setName("Ahmed")}>
//                 Change Name
//             </button>
//             <button
//         onClick={() => setUser({ ...user, city: "Karachi" })}
//       >
//         Change City
//       </button>
//             <button onClick={() => setIsLogin(!isLogin)}>
//                 Login / Logout
//             </button>
//             <button onClick={() => setCount(count + 1)}>
//                 Increase
//             </button>
//             <button onClick={() =>
//   setUser({ ...user, age: user.age + 1 })
// }>
//   Increase Age
// </button>
//             <button onClick={() => setCount((previousCount) => previousCount + 1)}>
//                 Increase
//             </button>
//             <button onClick={() => setCount((previousCount) => previousCount + 1)}>
//                 Increase
//             </button>
//             <button onClick={() => setCount((previousCount) => previousCount + 1)}>
//                 Increase
//             </button>
//             <button onClick={() => setCount(count - 1)}>
//                 Decrese
//             </button>
//             <button onClick={() => setCount(0)}>
//                 Reset
//             </button>
//             {students.map((student, index) => (
//         <p key={index}>{student}</p>
//       ))}

//       <button onClick={addStudent}>
//         Add Student
//       </button>
//         </div>
//     )
// }

// export default App;

// Lesson 7 : Form Validation component
// import { use, useState } from "react";

// import { useState } from "react";

// function App(){
//     const [name, setName] = useState("")
//     const [email, setEmail] = useState("")
//     const [error, setError] = useState("")
//     function handleSubmit(event) {
//       event.preventDefault();
//       if(name.trim() == ""){
//         setError("Name is required!")
//       }else if (email.trim() === "") {
//         setError("Email is required!");
//       } else {
//         setError("");
//         alert("Form submitted successfully!");
//     }
        
//     }

//   return(
//     <div>
//         <h2>Registration Form</h2>
//         <form onSubmit={handleSubmit}>
//           <input value={name} onChange={(event)=>setName(event.target.value)}
//           placeholder="Enter your name"/>
//           <input
//           type="email"
//           value={email}
//           onChange={(event) => setEmail(event.target.value)}
//           placeholder="Enter your email"
//         />
//         {error && <p>{error}</p>}

//         <button type="submit">Register</button>

//         </form>



      
//     </div>
//   )
// }

// export default App;

// Lesson 8 : Form Validation component
// import { useState, useRef } from "react";

// function App() {
//   const [name, setname] = useState("Ali");
//   const [age, setAge] = useState(18);

//   const nameInputRef = useRef(null);

//   return (
//     <div>
//       <h1>Welcome to React!</h1>

//       <h1>Name: {name}</h1>
//       <h1>Age: {age}</h1>

//       <button onClick={() => setname("Ahmed")}>
//         Change Name to Ahmed
//       </button>

//       <button onClick={() => setname("Abdullah")}>
//         Change Name to Abdullah
//       </button>

//       <button onClick={() => setAge(age + 1)}>
//         Increase Age
//       </button>

//       <hr />

//       <h1>useRef Example</h1>

//       <input
//         ref={nameInputRef}
//         placeholder="Enter your name"
//       />

//       <button onClick={() => nameInputRef.current.focus()}>
//         Focus Name Input
//       </button>
//     </div>
//   );
// }

// export default App;

// Lesson 8 : useContext

// // Parent component:
// function App() {
//   const user = "Ali";

//   return <Profile name={user} />;
// }
// // First, create Context:
// import { createContext, useContext } from "react";

// const UserContext = createContext();
// // Parent component (Provider):
// function App() {
//   const user = "Ali";

//   return (
//     <UserContext.Provider value={user}>
//       <Profile />
//     </UserContext.Provider>
//   );
// }



// // Child component:
// function Profile({ name }) {
//   return <h1>Hello {name}</h1>;
// }

// // Child component (Consumer):
// function Profile() {
//   const user = useContext(UserContext);

//   return <h1>Hello {user}</h1>;
// }

// Lesson 9: both use useContext and useState

import { createContext, useContext, useState } from "react";

const UserContext = createContext()
function App(){
  const [cartCount , setCartCount]= useState(0)
  return(

    <UserContext.Provider value={[{cartCount, setCartCount}]}>
      <Navbar />
      <Checkout />


    </UserContext.Provider>
  )
}
function Navbar() {
  const { cartCount } = useContext(UserContext);

  return (
    <h2>Cart: {cartCount}</h2>
  );
}
function Checkout() {
  const { cartCount, setCartCount } = useContext(UserContext);

  return (
    <div>
      <h2>Items in cart: {cartCount}</h2>

      <button onClick={() => setCartCount(cartCount + 1)}>
        Add Product
      </button>
    </div>
  );
}