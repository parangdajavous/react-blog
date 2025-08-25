import axios from "axios";
import React, { useState } from "react";
import { Button, Form } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { login } from "../../store";

const LoginForm = (props) => {
  const dispatch = useDispatch(); // reducer 호출
  const navigate = useNavigate();

  const [user, setUser] = useState({
    username: "",
    password: "",
  });

  async function submitLogin(e) {
    e.preventDefault();

    // 통신코드
    try {
      let response = await axios({
        method: "POST",
        url: "http://localhost:8080/login",
        data: user, // body - axios는 js 오브젝트를 전달하면 json으로 변환해서 전달함
        headers: {
          "Content-Type": "application/json",
        },
      });

      console.log(response);

      let jwt = response.headers.authorization;
      localStorage.setItem("jwt", jwt);

      dispatch(login(jwt));

      navigate("/"); // 회원가입 되면 login-form으로 이동
    } catch (error) {
      //console.log(error);
      alert(error.response.data.msg); // error.response - 객체 / data.msg - spring의 오류 메세지
    }
  }

  const changeValue = (e) => {
    // 통신해서 유효성 검사

    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <Form>
      <Form.Group>
        <Form.Label>Username</Form.Label>
        <Form.Control
          type="text"
          placeholder="Enter username"
          name="username"
          onChange={changeValue}
        />
      </Form.Group>

      <Form.Group>
        <Form.Label>Password</Form.Label>
        <Form.Control
          type="password"
          placeholder="Enter password"
          name="password"
          onChange={changeValue}
        />
      </Form.Group>
      <Button variant="primary" type="submit" onClick={submitLogin}>
        로그인
      </Button>
    </Form>
  );
};

export default LoginForm;
