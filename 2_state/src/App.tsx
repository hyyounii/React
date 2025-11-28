import { useState } from "react";
import "./App.css";
import Avatar from "./components/Avatar";
import Profile from "./components/Profile";
import InputUser from "./components/inputUser";
import Userlist from "./components/Userlist";

function App() {
  return (
    <>
      <Avatar
        image="https://media.bunjang.co.kr/product/288873278_1_1726026001_w360.jpg"
        isNew={true}
      />
      <Avatar
        image="https://cdn.tvj.co.kr/news/photo/202412/105152_245001_4723.jpg"
        isNew={false}
      />
      <Profile
        image="https://media.bunjang.co.kr/product/288873278_1_1726026001_w360.jpg"
        name="오렌지"
        title="백엔드 개발자"
        isNew={true}
      />
      <Profile
        image="https://cdn.tvj.co.kr/news/photo/202412/105152_245001_4723.jpg"
        name="반하나"
        title="AI 개발자"
        isNew={false}
      />
      <hr />
      <InputUser />
      <hr />
      <Userlist />
    </>
  );
}
export default App;
