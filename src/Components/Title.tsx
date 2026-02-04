import React from 'react'

const Title = ({title,children,footer}:{title:string;children:React.ReactNode;footer:string}) => {
  return (
   <>
   <header>
   <h1>{title}</h1>
   </header>
   <main>
    {children}
   </main>
   <footer>
  <p>  {footer}</p>
   </footer>
   
   </>
  )
}

export default Title