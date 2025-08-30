import Header from "./header"
import Main from "./main"
import EnterText from "./enterText"
const home = () => {
  return (
    <>
        <Header/>
         <main className="grid container grid-cols-3 w-full h-screen">
            <EnterText />
           <div className="col-span-2 bg-gray-400">Cột 2</div>
         </main>
    </>
  )
}
export default home
      
