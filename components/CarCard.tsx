
"use client";

import React from "react";
import { useState } from "react";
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
      <div className="relative w-full h-40 my-3">
        <Image
          src="/hero.png"
          alt={`${make} ${model}`}
          fill
          className="object-contain"
        />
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
