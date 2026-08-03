import os
import shutil

root = r"b:\Restart\Python"

folders = [
    "01_python_basics/notebooks",
    "01_python_basics/exercises",
    "02_machine_learning/notebooks",
    "02_machine_learning/data",
    "02_machine_learning/models",
    "03_nlp_rag/notebooks",
    "03_nlp_rag/data",
    "03_nlp_rag/projects",
    "04_chatbots/src",
    "04_chatbots/data",
    "projects/portfolio",
    "docs",
    "resources",
]

for folder in folders:
    os.makedirs(os.path.join(root, folder), exist_ok=True)

# Move top-level files
moves = [
    ("plots.ipynb", "01_python_basics/notebooks/plots.ipynb"),
    ("AI_Engineer_Build_Log.html", "docs/AI_Engineer_Build_Log.html"),
]
for src_name, dst_rel in moves:
    src = os.path.join(root, src_name)
    dst = os.path.join(root, dst_rel)
    if os.path.exists(src) and not os.path.exists(dst):
        shutil.move(src, dst)

# Move notebooks to topic notebooks folders
for topic, subfolder in [
    ("01_python_basics", "01_python_basics/notebooks"),
    ("02_machine_learning", "02_machine_learning/notebooks"),
    ("03_nlp_rag", "03_nlp_rag/notebooks"),
]:
    folder = os.path.join(root, topic)
    if os.path.isdir(folder):
        for name in os.listdir(folder):
            full = os.path.join(folder, name)
            if os.path.isdir(full):
                continue
            if name.endswith(".ipynb"):
                dst = os.path.join(root, subfolder, name)
                if os.path.exists(full) and not os.path.exists(dst):
                    shutil.move(full, dst)

# Move notes to docs
for topic in ["01_python_basics", "02_machine_learning", "03_nlp_rag"]:
    folder = os.path.join(root, topic)
    if os.path.isdir(folder):
        for name in os.listdir(folder):
            full = os.path.join(folder, name)
            if os.path.isdir(full):
                continue
            if name.endswith((".md", ".html")):
                dst = os.path.join(root, "docs", name)
                if os.path.exists(full) and not os.path.exists(dst):
                    shutil.move(full, dst)

# Move pdfs to resources
for topic in ["01_python_basics", "02_machine_learning", "03_nlp_rag"]:
    folder = os.path.join(root, topic)
    if os.path.isdir(folder):
        for name in os.listdir(folder):
            full = os.path.join(folder, name)
            if os.path.isdir(full):
                continue
            if name.endswith(".pdf"):
                dst = os.path.join(root, "resources", name)
                if os.path.exists(full) and not os.path.exists(dst):
                    shutil.move(full, dst)

# Move csv to machine learning data
for topic in ["02_machine_learning"]:
    folder = os.path.join(root, topic)
    if os.path.isdir(folder):
        for name in os.listdir(folder):
            full = os.path.join(folder, name)
            if os.path.isdir(full):
                continue
            if name.endswith(".csv"):
                dst = os.path.join(root, topic, "data", name)
                if os.path.exists(full) and not os.path.exists(dst):
                    shutil.move(full, dst)

# Move chatbot files
chatbot_root = os.path.join(root, "04_chatbots")
if os.path.isdir(chatbot_root):
    for name in os.listdir(chatbot_root):
        full = os.path.join(chatbot_root, name)
        if os.path.isdir(full) and name not in {"src", "data"}:
            for inner in os.listdir(full):
                inner_full = os.path.join(full, inner)
                dst = os.path.join(chatbot_root, "src", inner)
                if os.path.exists(inner_full) and not os.path.exists(dst):
                    shutil.move(inner_full, dst)
            try:
                os.rmdir(full)
            except OSError:
                pass

# Remove old folders if they remain
for legacy in ["pythonBasics", "Machine_Learning", "RAG", "chatbots"]:
    path = os.path.join(root, legacy)
    if os.path.isdir(path):
        shutil.rmtree(path, ignore_errors=True)
