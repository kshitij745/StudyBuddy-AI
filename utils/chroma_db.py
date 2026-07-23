import chromadb
from utils.embedding import generate_embeddings

client = chromadb.PersistentClient(path="./chroma_db")

collection = client.get_or_create_collection(
    name="studybuddy_notes"
)


def store_embeddings(chunks, embeddings):

    ids = []

    for i in range(len(chunks)):
        ids.append(str(i))

    collection.add(
        ids=ids,
        documents=chunks,
        embeddings=embeddings.tolist()
    )

    print("Embeddings Stored Successfully in ChromaDB")


def search_chunks(question, top_k=3):

    question_embedding = generate_embeddings([question])

    results = collection.query(
        query_embeddings=question_embedding.tolist(),
        n_results=top_k
    )

    return results["documents"][0]