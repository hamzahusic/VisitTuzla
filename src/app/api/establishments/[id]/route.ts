import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";
import type { Establishment } from "@/types/types";


type ImageResource = {
  content: string;
  id?: number; // ako ti treba id za brisanje
}

// === GET endpoint ===
export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  const client = createClient(req.headers.get("cookie") ?? "");

  // Dohvati establishment
  const { data: estData, error: estError } = await client
    .from("establishments")
    .select("*")
    .eq("id", params.id)
    .single<Establishment>();

  if (estError ?? !estData) {
    return NextResponse.json({ error: estError?.message ?? "Not found" }, { status: 400 });
  }

  // Dohvati sve slike iz establishment_resources
  const { data: imagesData, error: imagesError } = await client
    .from("establishment_resources")
    .select("content")
    .eq("location_id", params.id)
    .eq("type", "image");

  if (imagesError) {
    return NextResponse.json({ error: imagesError.message }, { status: 400 });
  }

  const imagesDataTyped = (imagesData ?? []) as ImageResource[];
  const images: string[] = imagesDataTyped.map(r => r.content ?? "");


  return NextResponse.json({
    ...estData,
    images
  });
}

// === PUT endpoint ===
export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const client = createClient(req.headers.get("cookie") ?? "");
  const formData = await req.formData();

  const fields = [
    "name",
    "type",
    "address",
    "open_time",
    "close_time",
    "average_price",
    "description",
    "latitude",
    "longitude"
  ] as const;

  const updateData: Partial<Establishment> = {};

  fields.forEach((field) => {
    const value = formData.get(field);
    if (value !== null && typeof value === "string") {
      if (field === "average_price" || field === "latitude" || field === "longitude") {
        updateData[field] = Number(value);
      } else {
        updateData[field] = value;
      }
    }
  });

  // Update osnovnih podataka
  const { data: updatedEst, error: updateError } = await client
    .from("establishments")
    .update(updateData)
    .eq("id", params.id)
    .select()
    .single<Establishment>();

  if (updateError ?? !updatedEst) {
    return NextResponse.json({ error: updateError?.message ?? "Update failed" }, { status: 400 });
  }

  // Upload nove slike ako postoji
  const image = formData.get("image") as File | null
  if (image) {
    // 1️⃣ Dohvati postojeću sliku iz establishment_resources (ako postoji)
    const { data: existingImagesData, error: fetchError } = await client
      .from("establishment_resources")
      .select("id, content")
      .eq("location_id", params.id)
      .eq("type", "image")

    if (fetchError) {
      return NextResponse.json({ error: fetchError.message }, { status: 400 })
    }

    const existingImages: ImageResource[] = (existingImagesData ?? []) as ImageResource[];


     for (const img of existingImages) {
      const path  = img.content.split('/storage/v1/object/public/images/')[1];
      if (path) await client.storage.from('images').remove([path]);
      await client.from("establishment_resources").delete().eq("id", img.id);
    }

    // 3️⃣ Upload nove slike
    const arrayBuffer = await image.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)
    const filePath = `establishment_images/${Date.now()}-${image.name}`

    const { error: uploadError } = await client.storage
      .from("images")
      .upload(filePath, buffer, { contentType: image.type })

    if (uploadError) {
      return NextResponse.json({ error: uploadError.message }, { status: 400 })
    }

    const { data: publicUrlData } = client.storage
      .from("images")
      .getPublicUrl(filePath)

    // 4️⃣ Dodaj novu sliku u establishment_resources
    await client
      .from("establishment_resources")
      .insert([{ type: "image", content: publicUrlData.publicUrl, location_id: Number(params.id), user_id: null }])
  }

  // Ponovo dohvatimo sve slike nakon update-a
  const { data: imagesData } = await client
    .from("establishment_resources")
    .select("content")
    .eq("location_id", params.id)
    .eq("type", "image")

  const imagesDataTyped = (imagesData ?? []) as ImageResource[];
  const images: string[] = imagesDataTyped.map(r => r.content ?? "");


  return NextResponse.json({
    ...updatedEst,
    images
  })
}

// === DELETE endpoint ===
export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const client = createClient(req.headers.get("cookie") ?? "");
  const { error } = await client.from("establishments").delete().eq("id", params.id);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ message: "Deleted successfully" });
}
