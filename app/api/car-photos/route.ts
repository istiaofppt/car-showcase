
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const apiKey = process.env.AUTO_DEV_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: "AUTO_DEV_API_KEY is missing" },
      { status: 500 }
    );
  }

  const params = request.nextUrl.searchParams;
  const make = params.get("make");
  const model = params.get("model");
  const year = params.get("year");

  if (!make || !model || !year) {
    return NextResponse.json(
      { error: "Make, model and year are required" },
      { status: 400 }
    );
  }

  const headers = {
    Authorization: `Bearer ${apiKey}`,
    Accept: "application/json",
  };

  try {
    // Step 1: Find vehicles that have photos
    const searchParams = new URLSearchParams({
      "vehicle.make": make,
      "vehicle.model": model,
      "vehicle.year": year,
      limit: "10",
    });

    const vinResponse = await fetch(
      `https://api.auto.dev/example/photos?${searchParams}`,
      { headers, cache: "no-store" }
    );

    const vinResult = await vinResponse.json();

    console.log("Auto.dev VIN response:", vinResult);

    if (!vinResponse.ok) {
      return NextResponse.json(
        { error: "VIN search failed", details: vinResult },
        { status: vinResponse.status }
      );
    }

    const candidates: string[] = Array.isArray(vinResult.data)
      ? vinResult.data
      : [];

    if (candidates.length === 0) {
      return NextResponse.json(
        { error: `No photo listings found for ${year} ${make} ${model}` },
        { status: 404 }
      );
    }

    // Step 2: Try the returned VINs until photos are found
    for (const candidate of candidates) {
      // Some responses contain a VIN URL rather than the VIN itself.
      const vin = candidate.split("/").filter(Boolean).pop();

      if (!vin || !/^[A-HJ-NPR-Z0-9]{17}$/.test(vin)) {
        console.log("Skipping invalid VIN:", candidate);
        continue;
      }

      const photoResponse = await fetch(
        `https://api.auto.dev/photos/${vin}`,
        { headers, cache: "no-store" }
      );

      const photoResult = await photoResponse.json();

      console.log("Photo response for VIN:", vin, photoResult);

      if (!photoResponse.ok) {
        continue;
      }

      const photos = photoResult.data?.retail || [];

      if (photos.length > 0) {
        return NextResponse.json({ vin, photos });
      }
    }

    return NextResponse.json(
      { error: "Matching vehicles were found, but none had available photos." },
      { status: 404 }
    );
  } catch (error) {
    console.error("Auto.dev request error:", error);

    return NextResponse.json(
      { error: "Could not connect to Auto.dev" },
      { status: 500 }
    );
  }
}
