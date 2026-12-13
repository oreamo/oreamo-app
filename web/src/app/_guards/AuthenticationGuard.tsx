import { Outlet, useLocation } from "react-router";

import { ROUTE } from "@/constants/route-constant";
import { useEnvironment } from "@/hooks/useEnvironment";
import { AuthenticationError } from "@/models/error-model";
import { useSessionUserInfo } from "@/resources/user/useSessionUserInfo";

export function AuthenticationGuard() {
  const { pathname } = useLocation();

  const { data: userInfo, isPending } = useSessionUserInfo();
  const { isDevelopment } = useEnvironment();

  const isDevPage = pathname.includes(ROUTE.DEV.PATH);
  if (isDevelopment && isDevPage) {
    return <Outlet />;
  }

  if (isPending) return null;

  if (userInfo) {
    return <Outlet />;
  }

  throw new AuthenticationError();
}
