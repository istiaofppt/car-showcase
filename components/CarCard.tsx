
"use client";

import React from "react";
import { useEffect, useState } from "react";
import Image from "next/image";
import { calculateCarRent } from "@/utils";
import CustomButton from "./CustomButton";
import CarDetails from "./CarDetails";

interface CarCardProps {
  car: {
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
}

const CarCard = ({ car }: CarCardProps) => {
  const {
    make,
    model,
    year,
    mpg_city,
    transmission,
    drive_type,
  } = car;

  const [isOpen, setIsOpen] = useState(false)

  const rentalPrice = calculateCarRent(mpg_city ?? 0, year);


const [carImage, setCarImage] = useState<string | null>(null);
const [imageLoading, setImageLoading] = useState(true);
const [imageError, setImageError] = useState("");

useEffect(() => {
  let cancelled = false;

  const loadCarImage = async () => {
    setImageLoading(true);
    setImageError("");
    setCarImage(null);

    try {
      const params = new URLSearchParams({
        make: car.make,
        model: car.model,
        year: String(car.year),
      });

      const response = await fetch(
        `/api/car-photos?${params.toString()}`
      );

      const result = await response.json();

      console.log("Car photo API result:", result);

      if (!response.ok) {
        throw new Error(result.error || "Could not load car image");
      }

      if (!result.photos?.length) {
        throw new Error("No photos available for this car");
      }

      if (!cancelled) {
        setCarImage(result.photos[0]);
      }
    } catch (error) {
      console.error("Car image loading failed:", error);

      if (!cancelled) {
        setImageError(
          error instanceof Error ? error.message : "Image loading failed"
        );
      }
    } finally {
      if (!cancelled) {
        setImageLoading(false);
      }
    }
  };

  loadCarImage();

  return () => {
    cancelled = true;
  };
}, [car.make, car.model, car.year]);


  return (
    <div className="car-card group">
      {/* Car name */}
      <div className="car-card__content-title">
        <h2 className="text-xl font-bold">
          {make} {model}
        </h2>
      </div>

      {/* Rental price */}
      <p className="flex mt-6 text-[32px] font-extrabold">
        <span className="self-start text-[14px] font-semibold">
          $
        </span>
        {rentalPrice}
        <span className="self-end text-[14px] font-medium">
          / day
        </span>
      </p>

      {/* Car image */}

      <div className="relative w-full h-40 rounded-lg bg-gray-100">
        {imageLoading ? (
          <p className="flex h-full items-center justify-center text-gray-500">
            Loading car image...
          </p>
        ) : carImage ? (
          <Image
            src={carImage}
            alt={`${car.make} ${car.model}`}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-contain"
          />
        ) : (
          <p className="flex h-full items-center justify-center p-3 text-center text-sm text-red-500">
            {imageError || "No image available"}
          </p>
        )}
      </div>


      {/* Car specifications and button */}
      <div className="relative flex w-full mt-2">

        {/* Specifications */}
        <div className="flex w-full justify-between text-gray group-hover:invisible">

          {/* Transmission */}
          <div className="flex flex-col justify-center items-center gap-2">
            <Image
              src="/steering-wheel.svg"
              width={20}
              height={20}
              alt="Steering wheel"
            />

            <p className="text-[14px]">
              {transmission || "Not available"}
            </p>
          </div>

          {/* Drive type */}
          <div className="flex flex-col justify-center items-center gap-2">
            <Image
              src="/tire.svg"
              width={20}
              height={20}
              alt="Tire"
            />

            <p className="text-[14px]">
              {drive_type || "Not available"}
            </p>
          </div>

          {/* MPG */}
          <div className="flex flex-col justify-center items-center gap-2">
            <Image
              src="/gas.svg"
              width={20}
              height={20}
              alt="Fuel"
            />

            <p className="text-[14px]">
              {mpg_city != null
                ? `${mpg_city} MPG`
                : "Not available"}
            </p>
          </div>
        </div>

        {/* View More button */}
        <div className="car-card__btn-container absolute bottom-0 left-0 w-full hidden group-hover:flex">
          <CustomButton
            title="View More"
            containerStyles="w-full py-[16px] rounded-full bg-primary-blue"
            textStyle="text-white text-[14px] leading-[17px] font-blod"
            rightIcon="/right-arrow.svg"
            handelClick={() => setIsOpen(true)}
          />
        </div>

      </div>

      <CarDetails
        isOpen={isOpen}
        closeModal={() => setIsOpen(false)}
        car={{
          ...car,
          mpg_city: car.mpg_city ?? undefined,
          transmission: car.transmission ?? undefined,
          drive_type: car.drive_type ?? undefined,
        }}
      />    </div>
  );
};

export default CarCard;
