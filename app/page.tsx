
import { Suspense } from "react";
import { Hero, CustomFilter, SearchBar, CarCard } from "@/components";
import { fetchCars } from "@/utils";

async function CarList() {
  const result = await fetchCars("Toyota");

  const displayedCars = result.data.slice(0, 5);

  return (
    <section>
      {displayedCars.length > 0 ? (
        <div className="home__cars-wrapper">
          {displayedCars.map((car, index) => (
            <CarCard
              key={`${car.make}-${car.model}-${car.year}-${index}`}
              car={{
                make: car.make,
                model: car.model,
                body: car.body,
                year: car.year,
                mpg_city: car.mpg_city == null ? undefined : Number(car.mpg_city),
                mpg_combined: car.mpg_combined,
                mpg_highway: car.mpg_highway,
                engine_cc: car.engine_cc,
                engine_cylinders: car.engine_cylinders,
                transmission: car.transmission ?? "",
                drive_type: car.drive_type ?? "",
                trim: car.trim,
              }}
            />
          ))}
        </div>
      ) : (
        <div className="home__error-container">
          <h2 className="text-xl font-bold">
            Oops, no results
          </h2>
          <p>
            {result.message || "No cars found."}
          </p>
        </div>
      )}
    </section>
  );
}

export default function Home() {
  return (
    <main className="overflow-hidden">
      <Hero />

      <div
        className="mt-12 padding-x padding-y max-width"
        id="discover"
      >
        <div className="home__text-container">
          <h1 className="text-4xl font-extrabold">
            Car Catalogue
          </h1>

          <p>Explore the cars you might like</p>
        </div>

        <div className="home__filters">
          <SearchBar />

          <div className="home__filter-container">
            <CustomFilter title="fuel" />
            <CustomFilter title="year" />
          </div>
        </div>

        <Suspense
          fallback={
            <p className="mt-16 text-center">
              Loading cars...
            </p>
          }
        >
          <CarList />
        </Suspense>
      </div>
    </main>
  );
}
