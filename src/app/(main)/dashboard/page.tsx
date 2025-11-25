"use client";

import {
  Heading,
  Text,
  Button,
  Column,
  Badge,
} from "@once-ui-system/core";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();

  const handleLogout = () => {
    // TODO: 로그아웃 로직 구현 (세션 제거 등)
    console.log("로그아웃");
    router.push("/");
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
          marginBottom="24"
        >
          <Text marginX="4">로그인 성공</Text>
        </Badge>
        
        <Heading variant="display-strong-xl" marginTop="24">
          로그인에 성공했습니다
        </Heading>
        
        <Text
          variant="heading-default-xl"
          onBackground="neutral-weak"
          wrap="balance"
          marginBottom="32"
        >
          환영합니다! 대시보드에 오신 것을 환영합니다.
        </Text>

        <Button
          onClick={handleLogout}
          data-border="rounded"
          weight="default"
          style={{
            backgroundColor: "#ef4444",
            color: "white",
            minWidth: "200px",
          }}
        >
          로그아웃
        </Button>
      </Column>
    </Column>
  );
}

