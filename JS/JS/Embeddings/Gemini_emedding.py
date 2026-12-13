
import os
import chromadb
from google import genai
from google.genai import types
from dotenv import load_dotenv

load_dotenv()

gemini_client = genai.Client(
    api_key=os.environ["GEMINI_API_KEY"]
)

chroma_client = chromadb.Client()

collection = chroma_client.create_collection(
    name="gemini_company_knowledge"
)

chunks = [
    "We provide Shopify development services.",
    "Advanced Shopify Store costs $1200.",
    "We provide AI automation services."
]

# 1. Generate Gemini document embeddings
result = gemini_client.models.embed_content(
    model="gemini-embedding-001",
    contents=chunks,
    config=types.EmbedContentConfig(
        task_type="RETRIEVAL_DOCUMENT"
    )
)

document_vectors = [
    embedding.values for embedding in result.embeddings
]

# 2. Store documents and Gemini embeddings
collection.add(
    ids=["id1", "id2", "id3"],
    documents=chunks,
    embeddings=document_vectors,
    metadatas=[
        {"source": "company_info.docx"},
        {"source": "pricing.docx"},
        {"source": "company_info.docx"}
    ]
)

print("Total records:", collection.count())


# 3. User question
question = "How much does an advanced Shopify store cost?"


# 4. Generate Gemini question embedding
question_result = gemini_client.models.embed_content(
    model="gemini-embedding-001",
    contents=question,
    config=types.EmbedContentConfig(
        task_type="RETRIEVAL_QUERY"
    )
)

question_embedding = question_result.embeddings[0].values


# 5. Search ChromaDB using Gemini embedding
results = collection.query(
    query_embeddings=[question_embedding],
    n_results=2
)


# 6. Extract retrieved results
print("\nIDs:")
print(results["ids"])

print("\nDocuments:")
print(results["documents"])

print("\nDistances:")
print(results["distances"])


# 7. Extract retrieved chunks
retrieved_chunks = results["documents"][0]

# 8. Combine chunks into one context
context = "\n".join(retrieved_chunks)

print("\nContext:")
print(context)


# 9. Extract source metadata
sources = results["metadatas"][0]

print("\nSources:")
for source in sources:
    print(source["source"])
