//Props.js
import * as motion from "motion/react-client"
import {variants} from './motion'
import List from './List';
import CountList from './CountList';

function Props() {

  let data = [
    {id:1, title:'아바타', photo:'./imgs/logo192.png'},
    {id:2, title:'슈퍼맨', photo:'./imgs/logo192.png'},
    {id:3, title:'해안선', photo:'./imgs/logo192.png'},
    {id:3, title:'해안선', photo:'./imgs/logo192.png'},
    {id:3, title:'해안선', photo:'./imgs/logo192.png'}
  ];

  let count = [
    {id:1, value:10},
    {id:2, value:100}
  ];

  return (
    <motion.div  variants={variants} initial="initial" animate="animate">
        <h2>Props</h2>
        <ul>
            {
                data.map(function(item){
                    return <List key={item.id} item={item} />
                })
            }
        </ul>

        <div>
            {
                count.map(function(item){
                    return <CountList key={item.id}  num={item}/>
                })
            }
            
        </div>
    </motion.div>
  )
}

export default Props