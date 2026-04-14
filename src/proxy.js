import { NextResponse } from "next/server";
import { auth } from "./auth";

export async function proxy(request) {
  const session = await auth();
  console.log("in the proxy :", session);
  const{ pathname } = request.nextUrl;
    if(pathname == "/login" && session){
      return NextResponse.redirect(new URL("/", request.url));
    }
}
export const config = {
  matcher: ["/products/:path*", "/category/:path*","/"],
};
