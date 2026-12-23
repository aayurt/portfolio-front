"use client";

import { usePathname } from "next/navigation";

import { Fade, Flex, Line, Row, SmartLink, ToggleButton } from "@once-ui-system/core";

import { display, person, routes, work } from "@/resources";
import { Tenant } from "../../payload-types";
import styles from "./Header.module.scss";
import { ThemeToggle } from "./ThemeToggle";

export const Header = ({ tenant }: { tenant: Tenant | null }) => {
  const pathname = usePathname() ?? "";
  const name = tenant?.name || person.name;
  const email = tenant?.contactInfo?.email || tenant?.email || person.email;

  return (
    <>
      <Fade s={{ hide: true }} fillWidth position="fixed" height="80" zIndex={9} />
      <Fade
        hide
        s={{ hide: false }}
        fillWidth
        position="fixed"
        bottom="0"
        to="top"
        height="80"
        zIndex={9}
      />
      <Row
        fitHeight
        className={styles.position}
        position="sticky"
        as="header"
        zIndex={9}
        fillWidth
        padding="8"
        horizontal="center"
        data-border="rounded"
        s={{
          position: "fixed",
        }}
      >
        <Row
          className={styles.sideStart}
          flex={1}
          vertical="center"
          textVariant="body-default-s"
        >
          <SmartLink href="/" aria-label={`${name} — home`} className={styles.brand}>
            {name}
          </SmartLink>
        </Row>
        <Row className={styles.navWrap} horizontal="center">
          <Row
            className={styles.pill}
            background="page"
            border="neutral-alpha-weak"
            radius="m-4"
            shadow="l"
            padding="4"
            horizontal="center"
            zIndex={1}
          >
            <Row
              as="nav"
              className={styles.nav}
              aria-label="Primary"
              gap="4"
              vertical="center"
              textVariant="body-default-s"
              suppressHydrationWarning
            >
              <Row hide s={{ hide: false }}>
                <ToggleButton
                  prefixIcon="home"
                  href="/"
                  selected={pathname === "/"}
                  aria-label="Home"
                />
              </Row>
              {routes["/work"] && (
                <ToggleButton
                  href="/work"
                  label={work.label}
                  selected={pathname.startsWith("/work")}
                />
              )}
              {routes["/research"] && (
                <ToggleButton
                  href="/research"
                  label="Research"
                  selected={pathname.startsWith("/research")}
                />
              )}
              {routes["/cv"] && (
                <ToggleButton href="/cv" label="CV" selected={pathname.startsWith("/cv")} />
              )}
              <ToggleButton href={`mailto:${email}`} label="Email" />
              {display.themeSwitcher && (
                <>
                  <Line background="neutral-alpha-medium" vert maxHeight="24" />
                  <ThemeToggle />
                </>
              )}
            </Row>
          </Row>
        </Row>
        <Flex className={styles.sideEnd} flex={1} horizontal="end" vertical="center" />
      </Row>
    </>
  );
};
