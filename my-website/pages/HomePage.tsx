// ds-page-plan: docs/plans/pages/Airbnb.md 861ae37bb78d5cd3b9510c20611b610c66d010c48315a88d93c14b2da3b7a021
import { Card } from "@/components/Card";
import { Link } from "@/components/Link";
import { Search } from "@/components/Search";
import { Text } from "@/components/Text";
import "./HomePage.css";

export default function HomePage() {
  const handleSearch = () => { window.location.href = "/search"; };
  const goToListing = () => { window.location.href = "/listing"; };
  return (<main className="page-Home"><div className="page-Home__header" data-section="header"><Link key="logo" href={"/"}>{"Airbnb"}</Link><Search key="nav-search" placeholder={"Search destinations"}></Search><Link key="nav-host" href={"#"}>{"Become a Host"}</Link></div><section className="page-Home__hero" data-section="hero"><Text key="hero-title" as={"h1"} variant={"title"}>{"Find your next stay"}</Text><Search key="hero-search" placeholder={"Search destinations"}></Search></section><section className="page-Home__listings" data-section="listings"><Text key="listings-heading" as={"h2"}>{"Popular stays"}</Text><Card key="listing-card-1" title={"Kalani's guesthouse TAHAA"} location={"Geomun-dong, South Korea"} price={"$440/night"} rating={4.9} onClick={goToListing}></Card><Card key="listing-card-2" title={"Beachfront Villa"} location={"Bali, Indonesia"} price={"$320/night"} rating={4.7} onClick={goToListing}></Card><Card key="listing-card-3" title={"Mountain Retreat"} location={"Aspen, Colorado"} price={"$250/night"} rating={4.8} onClick={goToListing}></Card><Card key="listing-card-4" title={"City Loft"} location={"Tokyo, Japan"} price={"$180/night"} rating={4.6} onClick={goToListing}></Card><Card key="listing-card-5" title={"Desert Oasis"} location={"Sedona, Arizona"} price={"$290/night"} rating={4.9} onClick={goToListing}></Card><Card key="listing-card-6" title={"Lakeside Cabin"} location={"Lake Tahoe, California"} price={"$220/night"} rating={4.5} onClick={goToListing}></Card></section><section className="page-Home__inspiration" data-section="inspiration"><Text key="inspiration-heading" as={"h2"}>{"Inspiration for future getaways"}</Text><Link key="city-links" href={"/search"}>{"Washington"}</Link></section><div className="page-Home__footer" data-section="footer"><Text key="footer-copy">{"© 2026 Airbnb, Inc."}</Text></div></main>);
}
