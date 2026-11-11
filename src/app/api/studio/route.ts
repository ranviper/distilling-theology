import { writeFile } from "node:fs/promises";
import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { isStudioAuthed, sameOrigin, studioConfigured } from "@/lib/auth";
import { getSite, sitePath, siteSchema } from "@/lib/site";

export async function GET() {
  if (!studioConfigured()) {
    return NextResponse.json({ enabled: false, authed: false });
  }
  if (!(await isStudioAuthed())) {
    return NextResponse.json({ enabled: true, authed: false });
  }
  const site = await getSite();
  return NextResponse.json({ enabled: true, authed: true, site });
}

export async function PUT(request: Request) {
  if (!sameOrigin(request)) {
    return NextResponse.json({ error: "Blocked." }, { status: 403 });
  }
  if (!studioConfigured() || !(await isStudioAuthed())) {
    return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  }
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "That was not valid JSON." }, { status: 400 });
  }
  const parsed = siteSchema.safeParse(json);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return NextResponse.json(
      { error: issue?.message || "Check the fields and try again." },
      { status: 400 },
    );
  }
  try {
    await writeFile(sitePath, `${JSON.stringify(parsed.data, null, 2)}\n`, "utf8");
  } catch {
    return NextResponse.json(
      {
        error:
          "The server could not save the file. Edit content/site.json in Cursor and redeploy instead.",
      },
      { status: 500 },
    );
  }
  revalidateTag("site", { expire: 0 });
  revalidateTag("instagram", { expire: 0 });
  revalidateTag("youtube", { expire: 0 });
  return NextResponse.json({ ok: true, site: parsed.data });
}
