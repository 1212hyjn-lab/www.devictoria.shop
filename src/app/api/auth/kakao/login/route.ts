import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    // 요청 본문 파싱
    const body = await request.json().catch(() => ({}));

    // TODO: 카카오 로그인 로직 구현
    // 1. 카카오 인증 코드 받기
    // 2. 카카오 토큰 교환
    // 3. 카카오 사용자 정보 조회
    // 4. 세션 생성 또는 JWT 토큰 발급
    // 5. 사용자 정보 DB 저장/업데이트

    // 임시: 성공 응답 반환
    // 실제 구현 시에는 위의 로직을 구현하고 적절한 응답 반환
    return NextResponse.json(
      {
        success: true,
        message: "카카오 로그인 성공",
        // user: userData,
        // token: accessToken,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("카카오 로그인 에러:", error);
    return NextResponse.json(
      {
        success: false,
        message: "카카오 로그인 중 오류가 발생했습니다.",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

