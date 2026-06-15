// import { NextResponse } from "next/server";


// export async function POST(){
//     const response=NextResponse.json(
//         {
//             message:"user loggout sucesssfuly "
//         },
//         {status:200}
//     );
//     response.cookies.set("token","",{
//         httpOnly:true,
//         secure:process.env.NODE_ENV==="production",
//         sameSite:"lax",
//         maxAge:0

//     })
//     return response;
// }
import { NextResponse } from "next/server";

export async function POST() {
  const response =
    NextResponse.json({
      success: true,
      message:
        "Logout successful",
    });

  response.cookies.set(
    "token",
    "",
    {
      httpOnly: true,
      expires: new Date(0),
    }
  );

  return response;
}