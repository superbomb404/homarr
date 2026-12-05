"use client";

import { withHomarrBasePath } from "@homarr/common/base-path";
import { useLocale } from "next-intl";

import styles from "./scalar-api-reference-frame.module.css";

export function ScalarApiReferenceFrame() {
  const locale = useLocale();

  return <iframe className={styles.frame} src={withHomarrBasePath(`/${locale}/reference/api`)} title="Homarr API documentation" />;
}
