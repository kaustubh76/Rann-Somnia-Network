import { NextResponse, type NextRequest } from "next/server";
import { pinata } from "@/utils/config"

export async function POST(request: NextRequest) {
  try {
    // Validate Pinata configuration
    if (!process.env.PINATA_JWT) {
      console.error("PINATA_JWT environment variable is not set");
      return NextResponse.json(
        { error: "Pinata JWT not configured" },
        { status: 500 }
      );
    }

    if (!process.env.NEXT_PUBLIC_GATEWAY_URL) {
      console.error("NEXT_PUBLIC_GATEWAY_URL environment variable is not set");
      return NextResponse.json(
        { error: "Pinata Gateway URL not configured" },
        { status: 500 }
      );
    }

    const data = await request.formData();
    const file: File | null = data.get("file") as unknown as File;

    // Get form data for JSON metadata
    const name = data.get("name") as string;
    const bio = data.get("bio") as string;
    const life_history = data.get("life_history") as string;
    const adjectives = data.get("adjectives") as string;
    const knowledge_areas = data.get("knowledge_areas") as string;

    if (!file) {
      return NextResponse.json({ error: "No file received" }, { status: 400 });
    }

    // Validate file type and size
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: `Invalid file type: ${file.type}. Allowed types: JPEG, PNG, GIF, WebP` },
        { status: 400 }
      );
    }

    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      return NextResponse.json(
        { error: `File too large: ${(file.size / 1024 / 1024).toFixed(2)}MB. Maximum size: 10MB` },
        { status: 400 }
      );
    }

    console.log("Uploading file to Pinata:", file.name, "(" + (file.size / 1024 / 1024).toFixed(2) + " MB)");
    console.log("File type:", file.type);
    console.log("File size:", file.size, "bytes");

    // Step 1: Upload image to Pinata IPFS using the correct SDK method
    let imageCid: string;
    try {
      // @ts-expect-error - Pinata SDK types are incomplete
      const uploadResult = await pinata.upload.file(file);
      imageCid = uploadResult.IpfsHash;
      console.log("Image uploaded successfully. CID:", imageCid);
    } catch (uploadError) {
      console.error("Failed to upload image to Pinata:", uploadError);
      throw new Error(`Image upload failed: ${uploadError instanceof Error ? uploadError.message : 'Unknown error'}`);
    }

    // Step 2: Create JSON metadata
    const metadata = {
      name: name || "Unknown Warrior",
      description: bio || "A legendary warrior",
      bio: bio || "A legendary warrior",
      life_history: life_history || "History unknown",
      adjectives: adjectives || "Brave, Skilled",
      knowledge_areas: knowledge_areas || "Combat, Strategy",
      personality: adjectives ? adjectives.split(', ').map(trait => trait.trim()) : ["Brave", "Skilled"],
      image: `ipfs://${imageCid}`,
      attributes: []
    };

    console.log("Created metadata JSON:", metadata);

    // Step 3: Upload JSON metadata to IPFS
    let metadataCid: string;
    try {
      // @ts-expect-error - Pinata SDK types are incomplete
      const metadataResult = await pinata.upload.json(metadata);
      metadataCid = metadataResult.IpfsHash;
      console.log("Metadata JSON uploaded successfully. CID:", metadataCid);
    } catch (metadataError) {
      console.error("Failed to upload metadata to Pinata:", metadataError);
      throw new Error(`Metadata upload failed: ${metadataError instanceof Error ? metadataError.message : 'Unknown error'}`);
    }

    // Construct gateway URLs manually
    const gatewayUrl = process.env.NEXT_PUBLIC_GATEWAY_URL || 'https://gateway.pinata.cloud/ipfs/';
    const imageUrl = `${gatewayUrl}${imageCid}`;
    const metadataUrl = `${gatewayUrl}${metadataCid}`;
    
    console.log("=== IPFS UPLOAD COMPLETE ===");
    console.log("Image CID:", imageCid);
    console.log("Image URL:", imageUrl);
    console.log("Metadata CID:", metadataCid);
    console.log("Metadata URL:", metadataUrl);
    console.log("============================");
    
    return NextResponse.json({
      success: true,
      imageCid: imageCid,
      imageUrl: imageUrl,
      metadataCid: metadataCid,
      metadataUrl: metadataUrl,
      metadata: metadata,
      size: file.size
    }, { status: 200 });
    
  } catch (e) {
    console.error("Error uploading file:", e);

    // Provide detailed error information
    let errorMessage = "Internal Server Error";
    let errorDetails = "";

    if (e instanceof Error) {
      errorMessage = e.message;
      errorDetails = e.stack || "";
    } else if (typeof e === 'string') {
      errorMessage = e;
    }

    console.error("Error details:", errorDetails);

    return NextResponse.json(
      {
        error: errorMessage,
        details: errorDetails,
        hint: "Check Pinata JWT token, gateway URL, and network connectivity"
      },
      { status: 500 }
    );
  }
}