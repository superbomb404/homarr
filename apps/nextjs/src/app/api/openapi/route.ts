import { NextResponse } from "next/server";

import { normalizeRecursiveJsonSchemasForScalar, openApiDocument } from "@homarr/api/open-api";
import { extractBaseUrlFromHeaders } from "@homarr/common";
import { homarrBasePath } from "@homarr/common/base-path";

export function GET(request: Request) {
  const document = openApiDocument(extractBaseUrlFromHeaders(request.headers) + homarrBasePath);
  if (new URL(request.url).searchParams.get("format") === "scalar") {
    return NextResponse.json(normalizeRecursiveJsonSchemasForScalar(document));
  }
  return NextResponse.json(document);
}
