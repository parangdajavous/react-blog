import React, { useEffect, useState, useCallback } from "react";
import { Form, FormControl, Pagination } from "react-bootstrap";
import BoardItem from "../../components/BoardItem";
import axios from "axios";
import _ from "lodash";

const Home = () => {
  const [page, setPage] = useState(0);
  const [keyword, setKeyword] = useState("");
  const [model, setModel] = useState({
    totalPage: undefined,
    number: 0,
    isFirst: true,
    isLast: false,
    boards: [],
  });

  async function apiHome(page, keyword) {
    //let response = await axios.get("http://localhost:8080");
    let response = await axios({
      method: "get",
      url: `http://localhost:8080?page=${page}&keyword=${keyword}`,
    });

    setModel(response.data.body);
  }

  // 디바운스 함수 (keyword만 처리)
  const debouncedSearch = useCallback(
    _.debounce((value) => {
      apiHome(0, value); // 검색은 항상 첫 페이지부터 시작
      setPage(0);
    }, 500),
    []
  );

  useEffect(() => {
    apiHome(page, keyword);
  }, [page]); // 페이지나 키워드가 바뀌었을 때 통신해서 데이터를 다시 받아와야 한다 - 의존성 배열이라고 함

  // 검색어 바뀌면 디바운싱 호출
  useEffect(() => {
    debouncedSearch(keyword);
  }, [keyword, debouncedSearch]);

  function prev() {
    setPage(page - 1);
  }
  function next() {
    setPage(page + 1);
  }

  function changeValue(e) {
    setKeyword(e.target.value);
  }

  return (
    <div>
      <Form className="d-flex mb-4" onSubmit={""}>
        <FormControl
          type="search"
          placeholder="Search"
          className="me-2"
          aria-label="Search"
          value={keyword}
          onChange={changeValue}
        />
      </Form>

      {model.boards.map((board) => (
        <BoardItem key={board.id} id={board.id} title={board.title} page={0} />
      ))}

      <br />
      <div className="d-flex justify-content-center">
        <Pagination>
          <Pagination.Item onClick={prev} disabled={model.isFirst}>
            Prev
          </Pagination.Item>

          <Pagination.Item onClick={next} disabled={model.isLast}>
            Next
          </Pagination.Item>
        </Pagination>
      </div>
    </div>
  );
};

export default Home;
