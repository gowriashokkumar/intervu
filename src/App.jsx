import React, { useCallback, useEffect, useState } from "react";
import {
  clearSchoolData,
  setSchoolData,
  useAuthServiceMutation,
  useLazyGetSchoolInfoServiceQuery,
} from "./lib/slice/auth.slice";
import { useDispatch, useSelector } from "react-redux";

const App = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [authApiService] = useAuthServiceMutation();
  const [getSchoolData] = useLazyGetSchoolInfoServiceQuery();
  const dispatch = useDispatch();

  const schoolData = useSelector((state) => state.auth.schoolData);

  const handleGetSchoolData = useCallback(async () => {
    try {
      const res = await getSchoolData().unwrap();
      dispatch(setSchoolData(res));
    } catch (error) {
      console.error(error);
      dispatch(clearSchoolData());
    }
  }, [getSchoolData, dispatch]);

  useEffect(() => {
    handleGetSchoolData();
  }, [handleGetSchoolData]);

  const handleUserLoginService = async (e) => {
    e.preventDefault();
    try {
      const res = await authApiService({ email, password }).unwrap();
      console.log(res);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen">
    <section className="border shadow-black-300 py-4 px-6 text-center bg-gray-200">
      <form onSubmit={handleUserLoginService}>
        <div>
          <label htmlFor="">Email: </label>
          <input
            className="border-2"
            type="email"
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <br></br>
        <div>
          <label htmlFor="">Date Of Birth: </label>
          <input
            className="border-2"
            type="text"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <br></br>
        <div>
          <button className="border-2 px-6 py-2 shadow-black-200" type="submit">
            Login
          </button>
        </div>
      </form>
      <div>{schoolData && <div>Online</div>}</div>
    </section>
    </div>
  );
};

export default App;
