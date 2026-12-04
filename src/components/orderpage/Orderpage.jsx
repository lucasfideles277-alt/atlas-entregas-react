import { useLocation, useSearchParams } from "react-router-dom";
import Header from "../header/Header";
import ButtonBack from "../button-back/Back";
import Orderinfos from "../orderinfos/Orderinfos.jsx";

function Orderpage() {
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");

  return (
    <>
      <Header />
      <ButtonBack />
      <Orderinfos id={id}/>
    </>
  );
}

export default Orderpage;
