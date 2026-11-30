/** Renders one or more JSON-LD structured data blocks. Server component. */
export default function JsonLd({ data }: { data: object | object[] }) {
    const blocks = Array.isArray(data) ? data : [data];
    return (
        <>
            {blocks.map((block, i) => (
                <script
                    key={i}
                    type="application/ld+json"
                    // Escape "<" so content can never close the script tag
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(block).replace(/</g, "\\u003c") }}
                />
            ))}
        </>
    );
}
