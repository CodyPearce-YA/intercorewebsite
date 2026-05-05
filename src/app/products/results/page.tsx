import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import type { Metadata } from "next";
import SearchResultsClient from "@/app/products/results/SearchResultsClient";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "INTERCORE | RESULTS",
    description: "Search results page"
  }
}

export default function SearchResults() {
  return (
    <>
      <Navbar />
      <SearchResultsClient />
      <Footer />
    </>
  );
}