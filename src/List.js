//List.js
import * as motion from "motion/react-client"
import {variants} from './motion'

function List({item}) {

  function contrl(id){
    alert(id)
  }

  return (    
    <motion.li onClick={function(){   contrl(item.id)   }} variants={variants} initial="initial" animate="animate">
        <img src={item.photo} alt=""/>
        <p>{item.title}</p>
    </motion.li>
    
  )
}

export default List