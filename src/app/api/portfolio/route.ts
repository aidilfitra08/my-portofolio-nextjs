import { NextResponse } from "next/server";
import {
  getPortfolioDataSource,
  readPortfolioDataFromStore,
} from "@/lib/portfolio-store";

export async function GET() {
  try {
    const data = await readPortfolioDataFromStore();
    if (!data) {
      return NextResponse.json(
        { error: "Portfolio data not found" },
        { status: 404 }
      );
    }
    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "no-store",
        "X-Portfolio-Data-Source": getPortfolioDataSource(),
      },
    });
  } catch (error) {
    console.error("Failed to read portfolio data:", error);
    return NextResponse.json(
      { error: "Failed to load portfolio data" },
      { status: 500 }
    );
  }
}
