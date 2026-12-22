import { defineArrayMember, defineField, defineType } from "sanity";

const legacyProjectPhotos = (project: string, count: number, extension: string) =>
  Array.from({ length: count }, (_, index) => {
    const number = String(index + 1).padStart(2, "0");
    return {
      _key: `${project}-${number}`,
      alt: `${project} project photo ${number}`,
      localUrl: `/images/projects/${project}/${number}.${extension}`,
    };
  });

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Website content",
  type: "document",
  fields: [
    defineField({
      name: "heroTitle",
      title: "Homepage headline",
      type: "string",
    }),
    defineField({
      name: "heroLead",
      title: "Homepage introduction",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "aboutParagraphs",
      title: "About the company",
      type: "array",
      of: [defineArrayMember({ type: "text", rows: 3 })],
    }),
    defineField({
      name: "projects",
      title: "Projects",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "category", type: "string" }),
            defineField({ name: "period", type: "string" }),
            defineField({ name: "execution", type: "string" }),
            defineField({
              name: "description",
              title: "Project details",
              type: "array",
              of: [defineArrayMember({ type: "string" })],
            }),
            defineField({
              name: "gallery",
              title: "Project photos",
              type: "array",
              of: [
                defineArrayMember({
                  type: "object",
                  fields: [
                    defineField({
                      name: "image",
                      type: "image",
                      options: { hotspot: true },
                    }),
                    defineField({ name: "alt", type: "string" }),
                    defineField({
                      name: "localUrl",
                      title: "Existing website photo",
                      type: "string",
                      readOnly: true,
                    }),
                  ],
                  preview: {
                    select: { title: "alt", media: "image" },
                  },
                }),
              ],
            }),
          ],
          preview: {
            select: { title: "title", subtitle: "category" },
          },
        }),
      ],
    }),
    defineField({
      name: "founders",
      title: "Founders and leadership",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "name", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "role", type: "string" }),
            defineField({
              name: "biography",
              title: "Biography",
              type: "array",
              of: [defineArrayMember({ type: "text", rows: 3 })],
            }),
            defineField({ name: "education", type: "string" }),
            defineField({
              name: "expertise",
              type: "array",
              of: [defineArrayMember({ type: "string" })],
            }),
            defineField({
              name: "photo",
              type: "image",
              options: { hotspot: true },
            }),
            defineField({
              name: "photoUrl",
              title: "Existing website photo",
              type: "string",
              readOnly: true,
            }),
            defineField({ name: "email", type: "string" }),
            defineField({ name: "linkedin", title: "LinkedIn profile URL", type: "url" }),
          ],
          preview: {
            select: { title: "name", subtitle: "role", media: "photo" },
          },
        }),
      ],
    }),
    defineField({
      name: "contact",
      title: "Contact details and social links",
      type: "object",
      fields: [
        defineField({ name: "email", title: "Company email", type: "string" }),
        defineField({
          name: "phones",
          title: "Phone numbers",
          type: "array",
          of: [defineArrayMember({ type: "string" })],
        }),
        defineField({ name: "address", type: "string" }),
        defineField({ name: "linkedin", title: "Company LinkedIn URL", type: "url" }),
      ],
    }),
  ],
  initialValue: {
    heroTitle: "Building Reliable Infrastructure for Tomorrow",
    heroLead:
      "Delivering quality infrastructure, sustainable water works, road and building construction across Ethiopia.",
    aboutParagraphs: [
      "Rabira Construction and Trading PLC is a legally registered Ethiopian Private Limited Company, co-founded in 2018 E.C. (October 2025 G.C.) by Mr. Enawu Dase Juki and Ebise Fana. Headquartered in Bole Sub-City, Woreda 14, Addis Ababa, the company is registered under Commercial Registration No. AACATB/2/0232827/2018.",
      "Licensed in civil construction, water works, road and building construction, site preparation, and international import and export, Rabira serves public institutions and private clients across Ethiopia.",
      "Rabira builds on a strong technical foundation to deliver water supply, reservoir, pipeline, irrigation, road, and building projects. The company combines quality construction with dependable trading services for public institutions and private clients across Ethiopia.",
    ],
    projects: [
      {
        title: "Deder Town Water Supply Project",
        category: "Water Works",
        period: "2024–2026",
        execution: "Executed under DAD Construction",
        description: [
          "Construction of 200 m³ and 500 m³ reinforced concrete service reservoirs.",
          "Construction of three wet wells and three pump houses.",
          "Construction of two operator houses and two guard houses.",
          "Installation of three booster pumps and three standby generators.",
          "Supply and installation of steel and HDPE transmission and distribution pipelines.",
          "Supervision and coordination of site construction activities and project implementation.",
        ],
        gallery: legacyProjectPhotos("deder", 11, "jpg"),
      },
      {
        title: "Cheleleka Town Water Supply Project",
        category: "Water Works",
        period: "2022–2024",
        execution: "Executed under DAD Construction",
        description: [
          "Construction of a 500 m³ reinforced concrete service reservoir.",
          "Construction of a generator house and administrative site office.",
          "Execution of main pipeline installation works.",
          "Expansion of the town water distribution network.",
          "Coordination and supervision of civil and pipeline construction.",
        ],
        gallery: legacyProjectPhotos("cheleleka", 7, "jpg"),
      },
      {
        title: "Welkite Medium-Scale Irrigation Project",
        category: "Irrigation",
        period: "2021–2022",
        execution: "Executed under DAD Construction",
        description: [
          "Construction of diversion headworks and protective wing walls.",
          "Excavation and lining of main and secondary irrigation canals.",
          "Construction of associated hydraulic control structures.",
          "Supervision and coordination of irrigation infrastructure construction activities.",
        ],
        gallery: legacyProjectPhotos("welkite", 11, "jpg"),
      },
      {
        title: "Gechi Town Water Supply Project",
        category: "Water Works",
        period: "2020–2021",
        execution: "Executed under DAD Construction",
        description: [
          "Construction of a 200 m³ reinforced concrete service reservoir.",
          "Installation of water distribution systems and pipeline networks.",
          "Construction of a generator house and chemical dosing house.",
          "Execution of associated civil and ancillary construction works.",
        ],
        gallery: legacyProjectPhotos("gechi", 4, "png"),
      },
    ],
    founders: [
      {
        name: "Mr. Enawu Dase Juki",
        role: "Founder & General Manager · Hydraulic and Water Resources Engineer",
        biography: [
          "Mr. Enawu Dase Juki is a Hydraulic and Water Resources Engineer with a BSc from Ambo University, Ethiopia (2019). As Founder and General Manager of Rabira Construction and Trading PLC, he leads construction operations, project coordination, resource management, and business development.",
          "His professional work focuses on water supply infrastructure, irrigation development, hydraulic engineering, and construction project management.",
        ],
        education: "BSc in Hydraulic and Water Resources Engineering · Ambo University, Ethiopia · 2019",
        expertise: [
          "Water Supply Infrastructure",
          "Hydraulic Engineering",
          "Irrigation Projects",
          "Construction Management",
          "Project Planning and Coordination",
        ],
        photoUrl: "/images/team/enawu-dase-juki.png",
        email: "enawudase45@gmail.com",
        linkedin: "https://www.linkedin.com/in/enawu-dase-85a34729b/",
      },
      {
        name: "Ebise Fana",
        role: "Co-Founder & Director",
        biography: [
          "Co-founding and commercial leadership focused on strategic partnership management.",
        ],
        expertise: [],
        photoUrl: "/images/team/ebise-fana.png",
      },
    ],
    contact: {
      email: "rabiraconstruction@gmail.com",
      phones: ["+251 935 888 889", "+251 919 195 245"],
      address: "Bole Sub-City, Woreda 14, Addis Ababa, Ethiopia",
      linkedin:
        "https://www.linkedin.com/in/rabira-construction-and-trading-plc-41a721393/",
    },
  },
});
