import { defineQuery } from "next-sanity";

export const SITE_CONTENT_QUERY = defineQuery(`
  *[_type == "siteSettings" && _id == "site-settings"][0]{
    heroTitle,
    heroLead,
    aboutParagraphs,
    projects[]{
      _key,
      title,
      category,
      period,
      execution,
      description,
      gallery[]{
        _key,
        alt,
        localUrl,
        "imageUrl": image.asset->url,
        "width": image.asset->metadata.dimensions.width,
        "height": image.asset->metadata.dimensions.height
      }
    },
    founders[]{
      _key,
      name,
      role,
      biography,
      education,
      expertise,
      photoUrl,
      "imageUrl": photo.asset->url,
      email,
      linkedin
    },
    contact
  }
`);

export const CONTACT_EMAIL_QUERY = defineQuery(`
  *[_type == "siteSettings" && _id == "site-settings"][0].contact.email
`);
