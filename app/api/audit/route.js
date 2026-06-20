import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

// CREATE LEAD
export async function POST(request) {
  try {
    const body = await request.json();

    const business =
      body.businessName?.trim() || body.business?.trim() || "";

    const website =
      body.websiteUrl?.trim() || body.website?.trim() || "";

    const email = body.email?.trim() || "";

    if (!business || !website || !email) {
      return NextResponse.json(
        {
          success: false,
          error: "Business, Website and Email are required",
        },
        { status: 400 }
      );
    }

    const score = Math.floor(Math.random() * 25) + 65;

    const { data, error } = await supabase
      .from("leads")
      .insert([
        {
          business,
          website,
          email,
          score,
          status: "New Lead",
        },
      ])
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({
      success: true,
      lead: data,
    });
  } catch (error) {
    console.error("POST ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 }
    );
  }
}

// GET ALL LEADS
export async function GET() {
  try {
    const { data, error } = await supabase
      .from("leads")
      .select("*")
      .order("id", { ascending: false });

    if (error) throw error;

    return NextResponse.json(data || []);
  } catch (error) {
    console.error("GET ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 }
    );
  }
}

// UPDATE STATUS
export async function PATCH(request) {
  try {
    const body = await request.json();

    if (!body.id) {
      return NextResponse.json(
        {
          success: false,
          error: "Lead ID required",
        },
        { status: 400 }
      );
    }

    const { error } = await supabase
      .from("leads")
      .update({
        status: body.status,
      })
      .eq("id", body.id);

    if (error) throw error;

    return NextResponse.json({
      success: true,
      message: "Lead updated successfully",
    });
  } catch (error) {
    console.error("PATCH ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 }
    );
  }
}

// DELETE LEAD
export async function DELETE(request) {
  try {
    const body = await request.json();

    if (!body.id) {
      return NextResponse.json(
        {
          success: false,
          error: "Lead ID required",
        },
        { status: 400 }
      );
    }

    const { error } = await supabase
      .from("leads")
      .delete()
      .eq("id", body.id);

    if (error) throw error;

    return NextResponse.json({
      success: true,
      message: "Lead deleted successfully",
    });
  } catch (error) {
    console.error("DELETE ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 }
    );
  }
}