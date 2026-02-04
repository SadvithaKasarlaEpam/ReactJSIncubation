import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Title from './Components/Title'
import Blog from './Components/Blog'


export interface List{
    Id:number;
    Name:string;
    IsEmployee:boolean;
    IsSkilled:boolean
}
function App() {
  const [count, setCount] = useState(0)
  const  listofEmployees :List[]=[
  {
    Id:1,
    Name:"Aaa",
    IsEmployee:true,
    IsSkilled:true
  },
 {
    Id:1,
    Name:"Aaa",
    IsEmployee:true,
    IsSkilled:true
  },
   {
    Id:1,
    Name:"Bbb",
    IsEmployee:false,
    IsSkilled:true
  },
   {
    Id:1,
    Name:"Ccc",
    IsEmployee:true,
    IsSkilled:false
  },
   {
    Id:1,
    Name:"Ddd",
    IsEmployee:false,
    IsSkilled:false
  },
]

  return (
    <Title title="All Employees" footer="©Feb 2026">
      <Blog list={listofEmployees}/>
    </Title>
  )
}

export default App
