import chromadb

client = chromadb.Client()

collection = client.create_collection(
    name="company_knowledge"
)

chunks = [
    "We provide Shopify development services.",
    "Advanced Shopify Store costs $1200.",
    "We provide AI automation services."
]

collection.add(
    ids=["id1", "id2", "id3"],
    documents=chunks,
    metadatas=[
        {"source": "company_info.docx"},
        {"source": "pricing.docx"},
        {"source": "company_info.docx"}
    ]
)

print("Total records:", collection.count())