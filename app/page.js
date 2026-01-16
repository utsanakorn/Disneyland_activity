import RideSection from "./components/RideSection";
import SiteHeader from "./components/SiteHeader";
import Snack from "./components/Snack";
import Welcome from "./components/Welcome";

export default function Page() {
  return (
    <main>
      <section>
          <Welcome />
      </section>
      
      <section>
          <RideSection />
      </section>
      
      <section>
          <Snack />
      </section>

      <section>
          <SiteHeader />
      </section>

       



    </main>
  );
}
