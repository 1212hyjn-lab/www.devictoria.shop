"use client";

import {
  Heading,
  Text,
  Button,
  Column,
  Badge,
  Logo,
  Line,
  LetterFx,
} from "@once-ui-system/core";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  const handleSocialLogin = async (provider: "naver" | "kakao" | "google") => {
    if (provider === "kakao") {
      try {
        const response = await fetch("/api/auth/kakao/login", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          // 필요시 body에 데이터 추가
          // body: JSON.stringify({ ... }),
        });

        if (response.ok) {
          const data = await response.json();
          // 성공 시 대시보드로 이동
          router.push("/dashboard");
        } else {
          // 에러 처리
          console.error("카카오 로그인 실패:", response.statusText);
          alert("로그인에 실패했습니다. 다시 시도해주세요.");
        }
      } catch (error) {
        console.error("카카오 로그인 에러:", error);
        alert("로그인 중 오류가 발생했습니다. 다시 시도해주세요.");
      }
    } else {
      // 네이버, 구글 로그인은 기존 로직 유지
      console.log(`${provider} 로그인 클릭`);
      // TODO: 네이버, 구글 로그인 로직 구현
    }
  };

  return (
    <Column fillWidth center padding="l" style={{ minHeight: "100vh" }}>
      <Column maxWidth="s" horizontal="center" gap="l" align="center">
        <Badge
          textVariant="code-default-s"
          border="neutral-alpha-medium"
          onBackground="neutral-medium"
          vertical="center"
          gap="16"
        >
          <Logo dark icon="/trademarks/wordmark-dark.svg" href="https://once-ui.com" size="xs" />
          <Logo light icon="/trademarks/wordmark-light.svg" href="https://once-ui.com" size="xs" />
          <Line vert background="neutral-alpha-strong" />
          <Text marginX="4">
            <LetterFx trigger="instant">An ecosystem, not a UI kit</LetterFx>
          </Text>
        </Badge>
        <Heading variant="display-strong-xl" marginTop="24">
          Presence that doesn't beg for attention
        </Heading>
        <Text
          variant="heading-default-xl"
          onBackground="neutral-weak"
          wrap="balance"
          marginBottom="16"
        >
          Build with clarity, speed, and quiet confidence
        </Text>
        <Button
          id="docs"
          href="https://docs.once-ui.com/once-ui/quick-start"
          data-border="rounded"
          weight="default"
          prefixIcon="copy"
          arrowIcon
        >
          Explore docs
        </Button>

        <Column gap="m" marginTop="xl" style={{ width: "100%", maxWidth: "400px" }}>
          <Text variant="heading-default-m" marginBottom="8">
            소셜 로그인
          </Text>
          <Button
            onClick={() => handleSocialLogin("naver")}
            data-border="rounded"
            weight="default"
            style={{
              backgroundColor: "#03C75A",
              color: "white",
              width: "100%",
            }}
          >
            네이버로 로그인
          </Button>
          <Button
            onClick={() => handleSocialLogin("kakao")}
            data-border="rounded"
            weight="default"
            style={{
              backgroundColor: "#FEE500",
              color: "#000000",
              width: "100%",
            }}
          >
            카카오로 로그인
          </Button>
          <Button
            onClick={() => handleSocialLogin("google")}
            data-border="rounded"
            weight="default"
            style={{
              backgroundColor: "#FFFFFF",
              color: "#000000",
              border: "1px solid #dadce0",
              width: "100%",
            }}
          >
            구글로 로그인
          </Button>
        </Column>
      </Column>
    </Column>
  );
}
