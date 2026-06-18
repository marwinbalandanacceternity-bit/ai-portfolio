import { NextRequest, NextResponse } from "next/server";
import { readFile, writeFile, mkdir } from "fs/promises";
import { join } from "path";

const DATA_DIR = join(process.cwd(), "data");
const PROFILE_FILE = join(DATA_DIR, "profile.json");
const ENTRIES_FILE = join(DATA_DIR, "entries.json");
const BLOG_FILE = join(DATA_DIR, "blog.json");
const CONTACTS_FILE = join(DATA_DIR, "contacts.json");

async function ensureDir() {
  await mkdir(DATA_DIR, { recursive: true });
}

async function readJSON(path: string) {
  try {
    const raw = await readFile(path, "utf-8");
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

async function writeJSON(path: string, data: unknown) {
  await ensureDir();
  await writeFile(path, JSON.stringify(data, null, 2), "utf-8");
}

export async function GET(req: NextRequest) {
  const type = req.nextUrl.searchParams.get("type");

  if (type === "profile") {
    const profile = await readJSON(PROFILE_FILE);
    return NextResponse.json({ data: profile });
  }

  if (type === "entries") {
    const entries = await readJSON(ENTRIES_FILE);
    return NextResponse.json({ data: entries || [] });
  }

  if (type === "blog") {
    const posts = await readJSON(BLOG_FILE);
    return NextResponse.json({ data: posts || [] });
  }

  if (type === "contacts") {
    const contacts = await readJSON(CONTACTS_FILE);
    return NextResponse.json({ data: contacts || [] });
  }

  return NextResponse.json({ error: "Invalid type" }, { status: 400 });
}

export async function POST(req: NextRequest) {
  const { type, data } = await req.json();

  if (type === "profile") {
    await writeJSON(PROFILE_FILE, data);
    return NextResponse.json({ ok: true });
  }

  if (type === "entries") {
    await writeJSON(ENTRIES_FILE, data);
    return NextResponse.json({ ok: true });
  }

  if (type === "blog") {
    await writeJSON(BLOG_FILE, data);
    return NextResponse.json({ ok: true });
  }

  if (type === "contacts") {
    const existing = (await readJSON(CONTACTS_FILE)) || [];
    existing.push(data);
    await writeJSON(CONTACTS_FILE, existing);
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: "Invalid type" }, { status: 400 });
}
