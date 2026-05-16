from pathlib import Path
from langchain_community.document_loaders import TextLoader
from langchain_community.vectorstores import Chroma
from langchain_openai import OpenAIEmbeddings
from langchain_text_splitters import RecursiveCharacterTextSplitter


ROOT_DIR = Path(__file__).resolve().parents[2]
DOC_PATH = ROOT_DIR / "docs" / "school_policy.txt"
CHROMA_DIR = ROOT_DIR / ".chroma_smartcampus"

def build_retriever(): 
    loader = TextLoader(str(DOC_PATH), encoding="utf-8")
    documents = loader.load()
    splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=200)
    docs = splitter.split_documents(documents)
    embeddings = OpenAIEmbeddings()
    db = Chroma.from_documents(docs, embeddings, persist_directory=str(CHROMA_DIR))

    return db.as_retriever(search_kwargs={"k": 2})

retriever = build_retriever()

def search_policy(question: str) -> str:
    docs = retriever.invoke(question)
    if not docs:
        return "Sorry, I couldn't find any relevant information in the school policy document."
    return "\n\n".join([doc.page_content for doc in docs])
