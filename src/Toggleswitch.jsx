
import {useState} from 'react'
 
function Toggleswitch(){

   const [darkMode,setDarMode] = useState(false);
    function Theme(){
        setDarMode(!darkMode)
    }


   return(
    <div className={darkMode ? 'container':'darkmode'}>
        <button className='button' onClick={Theme}>
            Switch Theme
        </button>
    </div>
   );


}

export default Toggleswitch