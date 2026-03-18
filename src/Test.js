//Test.js
import * as motion from "motion/react-client"
import {variants} from './motion'
import './App.css';

let name = "홍길동";

function Test(){

  return(
    <motion.div className="App" variants={variants} initial="initial" animate="animate">
      1. nodejs 설치 <br/>
      2. 스크립트 실행정책 변경 (set-executionpolicy remotesigned) <br/>
      3. react폴더생성<br/>
      ㄴ npm i -g create-react-app<br/>
      4. npx create-react-app tutorial (튜토리얼 프로젝트 생성)<br/>
      5. cd tutorial (폴더 진입)<br/>
      6. npm start (실시간 미리보기)
    </motion.div>
  );
}

export default Test;
