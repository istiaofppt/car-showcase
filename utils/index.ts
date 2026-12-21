
export type CarProps = {
  make: string;
  model: string;
  year: number;
  trim?: string;
  body?: string;
  drive_type?: string;
  engine_cylinders?: number;
  engine_cc?: number;
  transmission?: string;
  mpg_city?: number;
  mpg_highway?: number;
  mpg_combined?: number;
};

type CarApiResponse = {
  data: CarProps[];
  message?: string;
};

export async function fetchCars(
  manufacturer: string = "Toyota"
): Promise<CarApiResponse> {
  const token = process.env.VEHDB_API_TOKEN;

  if (!token) {
    return {
      data: [],
      message: "VEHDB_API_TOKEN is missing in .env.local",
    };
  }

const params = new URLSearchParams({
  make: "Toyota",
  year_min: "2019",
  year_max: "2026",
  page: "1",
});

  try {
    const url = `https://api.vehdb.com/v1/cars?${params.toString()}`;
    const response = await fetch(url, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
      cache: "no-store",
    });

    const result = await response.json();
    console.log("Request URL:", url);
    console.log("API response:", result);


    if (!response.ok) {
  
      return {
        data: [],
        message: result.message || "VehDB API request failed",
      };
    }

    return {
      data: Array.isArray(result.data) ? result.data : [],
    };
  } catch (error) {
    console.error("VehDB Fetch Error:", error);

    return {
      data: [],
      message: "Could not connect to VehDB API",
    };
  }
}

export const calculateCarRent = (mpg_city: number,year: number) => {
  
  const basePricePerDay = 50;
  const mileageFactor = 0.1;
  const ageFactor = 0.05;

  const mileageRate = mpg_city * mileageFactor;
  const ageRate = (new Date().getFullYear() - year) * ageFactor;

  return (
    basePricePerDay + mileageRate + ageRate
  ).toFixed(0);
};

export const generateCarImageUrl = (car: CarProps, angle?: string) => {
  const url = new URL("https://api.auto.dev/photos/{VIN}");
  const { make, model, year } = car;

  url.searchParams.append('customer', process.env.AUTO_DEV_API_KEY || '');
  url.searchParams.append('make', make);
  url.searchParams.append('modelFamily', model.split(" ")[0]);
  url.searchParams.append('zoomType', 'fullscreen');
  url.searchParams.append('modelYear', `${year}`);
  url.searchParams.append('zoomLevel', '1');
  url.searchParams.append('angle', `${angle}`);

  return `${url}`;
} 