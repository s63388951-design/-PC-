import { createBrowserRouter, Outlet } from "react-router";
import { ListPage } from "./pages/ListPage";
import { FormPage } from "./pages/FormPage";
import { SignPage } from "./pages/SignPage";
import { SignAgreementPage } from "./pages/SignAgreementPage";
import { SuccessPage } from "./pages/SuccessPage";
import { DetailPage } from "./pages/DetailPage";
import { ReviewCompletePage } from "./pages/ReviewCompletePage";
import { PaymentPage } from "./pages/PaymentPage";
import { CancelledPage } from "./pages/CancelledPage";
import { ApplicationList } from "../pages/decoration/ApplicationList";
import { ApplicationDetail } from "../pages/decoration/ApplicationDetail";

function MobileLayout() {
  return (
    <div className="bg-gray-100 min-h-screen font-sans flex justify-center">
      <div className="w-full max-w-md min-h-screen bg-[#F7F8FA] shadow-sm relative overflow-x-hidden text-[#333]">
        <Outlet />
      </div>
    </div>
  );
}

function AdminLayout() {
  return (
    <div className="bg-gray-100 min-h-screen font-sans">
      <Outlet />
    </div>
  );
}

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MobileLayout />,
    children: [
      { index: true, Component: ListPage },
      { path: "apply", Component: FormPage },
      { path: "sign", Component: SignPage },
      { path: "sign-agreement/:id", Component: SignAgreementPage },
      { path: "success", Component: SuccessPage },
      { path: "detail", Component: DetailPage },
      { path: "review-complete/:id", Component: ReviewCompletePage },
      { path: "payment/:id", Component: PaymentPage },
      { path: "cancelled/:id", Component: CancelledPage },
    ],
  },
  // PC端管理后台路由
  {
    path: "/admin/decoration",
    element: <AdminLayout />,
    children: [
      { path: "applications", Component: ApplicationList },
      { path: "applications/:id", Component: ApplicationDetail },
    ],
  },
]);
