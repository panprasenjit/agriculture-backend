import prisma from "../config/prisma";

export interface BannerData {
  title: string;
  subtitle: string;
  description: string;

  image?: string;

  buttonOneText: string;
  buttonOneLink: string;

  buttonTwoText: string;
  buttonTwoLink: string;
}

export async function updateBanner(data: BannerData) {
  const existingBanner = await prisma.heroBanner.findFirst();

  if (!existingBanner) {
    return prisma.heroBanner.create({
      data: {
        title: data.title,
        subtitle: data.subtitle,
        description: data.description,

        image: data.image ?? null,

        buttonOneText: data.buttonOneText,
        buttonOneLink: data.buttonOneLink,

        buttonTwoText: data.buttonTwoText,
        buttonTwoLink: data.buttonTwoLink,
      },
    });
  }

  return prisma.heroBanner.update({
    where: {
      id: existingBanner.id,
    },
    data: {
      title: data.title,
      subtitle: data.subtitle,
      description: data.description,

      image: data.image ?? existingBanner.image,

      buttonOneText: data.buttonOneText,
      buttonOneLink: data.buttonOneLink,

      buttonTwoText: data.buttonTwoText,
      buttonTwoLink: data.buttonTwoLink,
    },
  });
}

export async function getBanner() {
  return prisma.heroBanner.findFirst();
}