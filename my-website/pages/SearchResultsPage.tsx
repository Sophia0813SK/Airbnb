// ds-page-plan: docs/plans/pages/Airbnb.md 861ae37bb78d5cd3b9510c20611b610c66d010c48315a88d93c14b2da3b7a021
import { Card } from "@/components/Card";
import { Link } from "@/components/Link";
import { Text } from "@/components/Text";
import "./SearchResultsPage.css";

export default function SearchResultsPage() {
  const goToListing = () => { window.location.href = "/listing"; };
  return (<main className="page-SearchResults"><div className="page-SearchResults__header" data-section="header"><Link key="logo" href={"/"}>{"Airbnb"}</Link></div><section className="page-SearchResults__results" data-section="results"><Text key="results-heading" as={"h1"}>{"Results for [location]"}</Text><Card key="result-card-1" title={"Kalani's guesthouse TAHAA"} location={"Geomun-dong, South Korea"} price={"$440/night"} rating={4.9} onClick={goToListing}></Card><Card key="result-card-2" title={"Beachfront Villa"} location={"Bali, Indonesia"} price={"$320/night"} rating={4.7} onClick={goToListing}></Card><Card key="result-card-3" title={"Mountain Retreat"} location={"Aspen, Colorado"} price={"$250/night"} rating={4.8} onClick={goToListing}></Card></section><div className="page-SearchResults__footer" data-section="footer"><Text key="footer-copy">{"© 2026 Airbnb, Inc."}</Text></div></main>);
}
