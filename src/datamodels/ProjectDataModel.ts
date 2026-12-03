import { StaticImageData } from "next/image";

export interface ProjectDataModel{
    key: string;
    title: string;
    imageURLs: StaticImageData[]; //optional
    components: string[];
    description: string;
}
  