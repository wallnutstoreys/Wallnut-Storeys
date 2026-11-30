export interface FAQ {
    q: string;
    a: string;
}

export interface Service {
    slug: string;
    name: string;
    /** <title> (brand is appended by the layout template) */
    metaTitle: string;
    metaDescription: string;
    h1: string;
    summary: string;
    intro: string[];
    includes: { title: string; desc: string }[];
    idealFor: string[];
    faqs: FAQ[];
}

export const services: Service[] = [
    {
        slug: "turnkey-interiors",
        name: "Turnkey Interiors",
        metaTitle: "Turnkey Interior Designers in Gurugram & Delhi NCR",
        metaDescription:
            "End-to-end turnkey interiors for apartments, villas and independent floors in Gurugram, Delhi NCR, Agra and Chandigarh. Design, civil work, furniture and handover under one team.",
        h1: "Turnkey Interior Design in Gurugram & Delhi NCR",
        summary: "One team from first sketch to the day you move in.",
        intro: [
            "A turnkey project means you deal with one studio, one timeline and one point of accountability. We take your home or workspace from concept and 3D visualisation through civil work, carpentry, lighting, soft furnishing and styling, and hand it over ready to live in.",
            "We plan every project around how you actually live: storage that suits your routine, lighting that changes with the day, and materials chosen to age well in North Indian weather.",
        ],
        includes: [
            { title: "Space planning & 3D design", desc: "Layouts, mood boards and photo-realistic 3D views so you see the space before work begins." },
            { title: "Civil, electrical & plumbing", desc: "Wall changes, false ceilings, wiring, lighting points and bathroom upgrades handled by our own site team." },
            { title: "Bespoke furniture & joinery", desc: "Modular kitchens, wardrobes, wall panelling and custom furniture made to measure." },
            { title: "Lighting, décor & styling", desc: "Layered lighting, curtains, rugs, art and accessories selected to finish the space." },
            { title: "Project management", desc: "A dedicated manager, a clear schedule and regular site updates until handover." },
            { title: "Quality & warranty", desc: "100+ quality checks through the project and warranty of up to 10 years on eligible work." },
        ],
        idealFor: ["New apartments after possession", "Villas and independent floors", "Full home makeovers", "Offices and retail spaces"],
        faqs: [
            { q: "What does a turnkey interior project include?", a: "Design, 3D visualisation, civil and electrical work, false ceilings, modular kitchen and wardrobes, custom furniture, lighting, soft furnishings and final styling, managed by one team until handover." },
            { q: "How long does a turnkey project take?", a: "Most 3 and 4 BHK homes take 60 to 120 days from design sign-off, depending on scope, approvals in your society and material lead times. We share a detailed schedule before work starts." },
            { q: "Which cities do you take turnkey projects in?", a: "We work across Gurugram, Delhi, Noida, Ghaziabad, Faridabad, Agra and Chandigarh, and visit you at your site for the first consultation." },
            { q: "Do you offer a warranty?", a: "Yes. Every project goes through 100+ quality checks, and eligible work carries a warranty of up to 10 years." },
        ],
    },
    {
        slug: "new-home-interiors",
        name: "New Home Interiors",
        metaTitle: "Interior Design for New Homes After Possession | Gurugram",
        metaDescription:
            "Just got possession of your apartment or floor in Gurugram or Delhi NCR? We design and deliver complete interiors for new 3, 4 BHK homes, penthouses and villas.",
        h1: "Interiors for Your New Home, Right After Possession",
        summary: "Turn a bare-shell apartment into a home that feels like yours.",
        intro: [
            "Getting the keys is the start of the most exciting part. A new apartment, independent floor or villa is the best moment to plan interiors properly, before furniture goes in and before walls are painted twice.",
            "We begin with a site visit and a conversation about your family, your routines and the style you love, whether that is Japandi calm, modern contemporary or a richer neoclassical look. Then we design, execute and hand over a finished home.",
        ],
        includes: [
            { title: "Possession & site check", desc: "We inspect the unit with you and note snags to raise with your builder before work begins." },
            { title: "Layout & storage planning", desc: "Room-by-room planning for kitchens, wardrobes, study corners, puja units and utility areas." },
            { title: "Style direction", desc: "Mood boards and 3D views in the style you choose, with real material samples." },
            { title: "Complete execution", desc: "Civil changes, ceilings, lighting, joinery, furniture and décor delivered by one team." },
            { title: "Society coordination", desc: "We work within your society's working hours and fit-out rules and handle the paperwork with you." },
            { title: "Move-in ready handover", desc: "Deep clean, styling and a walkthrough so you can move straight in." },
        ],
        idealFor: ["3, 4 and 5 BHK apartments", "Penthouses", "Independent and builder floors", "Villas and low-rise homes"],
        faqs: [
            { q: "When should I start planning interiors for a new flat?", a: "Ideally 4 to 8 weeks before possession, so design is ready and execution can start as soon as you get the keys." },
            { q: "Can you help with the possession snag list?", a: "Yes. During our site visit we note visible snags such as tiling, plumbing and finishing issues so you can raise them with the builder before interior work starts." },
            { q: "Do you design apartments on Dwarka Expressway, Golf Course Extension Road and New Gurugram?", a: "Yes. We design homes across Gurugram including Golf Course Road, Golf Course Extension Road, Dwarka Expressway, Sohna Road and New Gurugram, as well as Delhi NCR, Agra and Chandigarh." },
            { q: "Can I choose a specific interior style?", a: "Absolutely. Our past homes include Japandi minimalism, modern contemporary and neoclassical interiors, and every design is personalised to you." },
        ],
    },
    {
        slug: "home-renovation",
        name: "Home Renovation",
        metaTitle: "Home Renovation & Interior Refurbishment in Gurugram, Delhi NCR",
        metaDescription:
            "Refresh or completely rework your existing home. Kitchen, bathroom and full-home renovation with design, execution and project management across Gurugram and Delhi NCR.",
        h1: "Home Renovation & Interior Refurbishment",
        summary: "Rework the home you love so it fits the life you live now.",
        intro: [
            "Families grow, routines change and homes need to keep up. Whether it is a tired kitchen, an outdated bathroom or a complete makeover, we redesign your existing home with minimal disruption and a clear plan.",
            "We assess what can stay, what should change and what will make the biggest difference, then manage the renovation end to end.",
        ],
        includes: [
            { title: "Site assessment", desc: "A detailed look at structure, services and finishes to plan what to keep and what to replace." },
            { title: "Kitchen & bathroom upgrades", desc: "New layouts, fittings, waterproofing and storage designed for daily use." },
            { title: "Full-home makeovers", desc: "New flooring, ceilings, lighting, joinery and furniture for a complete transformation." },
            { title: "Phased execution", desc: "Room-by-room work plans if you are living in the home during renovation." },
            { title: "Material selection", desc: "Guided visits and samples so every finish is chosen with confidence." },
            { title: "Clean handover", desc: "Debris removal, deep cleaning and styling at the end of the project." },
        ],
        idealFor: ["Homes over 5 years old", "Kitchen and bathroom remodels", "Resale homes before move-in", "Updating style and lighting"],
        faqs: [
            { q: "Can we stay in the house during renovation?", a: "Often, yes. We can phase the work room by room so part of the home stays usable. For full makeovers we usually recommend moving out for the main civil work." },
            { q: "How long does a home renovation take?", a: "A kitchen or bathroom typically takes 3 to 6 weeks. A full-home renovation usually takes 2 to 4 months depending on scope." },
            { q: "Do you renovate homes outside Gurugram?", a: "Yes. We take renovation projects across Delhi, Noida, Ghaziabad, Faridabad, Agra and Chandigarh." },
        ],
    },
    {
        slug: "architecture",
        name: "Architecture",
        metaTitle: "Architects & Interior Designers in Gurugram | Homes & Commercial",
        metaDescription:
            "Architecture and interior design under one studio. Residential homes, independent floors and commercial buildings planned and delivered across Delhi NCR, Agra and Chandigarh.",
        h1: "Architecture & Interior Design Under One Studio",
        summary: "Buildings and interiors designed together, so every detail connects.",
        intro: [
            "When architecture and interiors are designed by the same team, the result is calmer, more functional and more personal. Windows frame the right views, ceilings are planned for lighting from day one, and storage is built into the plan rather than added later.",
            "We design independent homes, builder floors and commercial buildings, coordinating structure, services and interiors through to completion.",
        ],
        includes: [
            { title: "Concept & planning", desc: "Site study, zoning, layouts and massing developed around your brief." },
            { title: "Elevation & façade design", desc: "Exterior design with material and lighting concepts." },
            { title: "Working drawings", desc: "Detailed architectural, structural coordination and services drawings." },
            { title: "Interiors integration", desc: "Interiors planned alongside architecture for a seamless result." },
            { title: "Approvals support", desc: "Drawings and coordination for the approvals your project needs." },
            { title: "Site supervision", desc: "Regular site visits to make sure the design is built as intended." },
        ],
        idealFor: ["Independent homes and villas", "Builder floors", "Hospitality and commercial buildings", "Farmhouses"],
        faqs: [
            { q: "Do you offer architecture and interiors together?", a: "Yes. We are an architecture, interior design and turnkey studio, so one team can take your project from plot to finished interiors." },
            { q: "What kind of architecture projects do you take?", a: "Independent homes, builder floors, villas and commercial projects such as hospitality and fitness spaces." },
        ],
    },
];

export function getService(slug: string) {
    return services.find((s) => s.slug === slug);
}
