import { Routes, Route } from "react-router-dom";
import HasAuthority from "./guards/AuthGuard";
import IsLoggedIn from "./guards/NonAuthGuard";
import Colis from "./pages/Colis";
import Home from "./pages/Home";
import LoginComponent from "./pages/Login";
import NotFound from "./pages/NotFound";
import { Profile } from "./pages/Profile";
import RegisterComponent from "./pages/Register";
import Unauthorized from "./pages/Unauthorized";
import ColisDetails from "./pages/ColisDetails";
import CreateColis from "./pages/CreateColis";
import TestComponent from "./pages/TestComponent";

export default function Routing() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/colis" element={
        <HasAuthority allowedRoles={["Manager", "Sender", "Livreur", "Receiver"]}>
          <Colis />
        </HasAuthority>
      } />
      <Route path="/colis/:id" element={
        <HasAuthority allowedRoles={["Manager", "Sender", "Livreur", "Receiver"]}>
          <ColisDetails />
        </HasAuthority>
      } />
      <Route path="/auth/login" element={
        <IsLoggedIn>
          <LoginComponent />
        </IsLoggedIn>
      } />
      <Route path="/auth/register" element={
        <IsLoggedIn>
          <RegisterComponent />
        </IsLoggedIn>
      } />
      <Route path='/admin/users' element={
        <HasAuthority allowedRoles={["Manager"]}>
          <Profile />
        </HasAuthority>
      } />
      <Route path="/colis/create" element={
        <HasAuthority allowedRoles={["Manager", "Sender"]}>
          <CreateColis />
        </HasAuthority>
      } />
      <Route path="/unauthorized" element={<Unauthorized />} />
      <Route path="/test" element={<TestComponent />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}