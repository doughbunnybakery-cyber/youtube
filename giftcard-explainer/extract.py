"""script.md -> narration/sceneN.txt + narration.json (the narration verbatim, split into 8 scenes at paragraph starts)."""
import json
t = open("script.md").read().split("## Narration\n", 1)[1].strip()
paras = [p.strip() for p in t.split("\n\n")]
starts = ["Your restaurant is about", "The first customer comes", "It’s Wednesday.", "Move the exact same", "Customer three hasn’t",
          "And yes, a customer", "If my problem is an empty", "Now, if my problem was"]
titles = ["The offer: send it or shut it down?", "Customer 1: the Tuesday regular", "Customer 2: the Wednesday table", "Same table, Saturday night",
          "Customer 3: the cash came first", "Back to the laptop", "What I'd test instead", "Two problems, your final call"]
idx = [next(i for i, p in enumerate(paras) if p.startswith(s)) for s in starts] + [len(paras)]
out = []
for k in range(8):
    ps = paras[idx[k]:idx[k + 1]]
    open(f"narration/scene{k + 1}.txt", "w").write("\n\n".join(ps) + "\n")
    out.append({"scene": k + 1, "title": titles[k], "paras": ps})
json.dump(out, open("narration.json", "w"), indent=1, ensure_ascii=False)
