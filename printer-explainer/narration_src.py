"""The NARRATOR lines, verbatim, per scene. Flags drive pacing (tools/pace.py) and the manifest:
  warn  = a warning line: 0.3-0.6 s pause before it
  calc  = phrase that starts a calculation: 0.3-0.6 s pause before it (inside the line)
Clips (Shorts) are given as (scene, first line, last line), 1-based, inclusive."""
import json
S = [
 ("The warning", [
  ("If you are hoping for a cheerful story about a printer, you have opened the wrong receipt.", {"warn": 1}),
  ("This is You. You are a product manager at a printer company that does not exist, which is the only reason it has not yet been investigated by you.", {}),
  ("Your printer costs forty-nine dollars. Its replacement ink costs forty-two. You are about to be congratulated for the first number. The second number will be waiting outside, like a relative you forgot to invite.", {}),
  ("By the end of this story, you will sell a printer, discover where the money goes after checkout, and lose an argument with a calculator that lives inside a cracked phone. Let us begin with the part where you feel proud.", {}),
 ]),
 ("The price cut", [
  ("Your company has a printer. It costs a hundred and nineteen dollars. Nobody wants it.", {}),
  ("This is not a tragedy. In a tragedy, someone at least looks at the product.", {}),
  ("So you do what many people do when a price is a problem. You change the price. Forty-nine dollars.", {}),
  ("Observe the result. The printer is in a cart before the customer has finished reading the second line of the sign. You have made a sale. You are, for the moment, a genius.", {}),
  ("The word “genius,” in a business, usually means someone whose mistake has not yet arrived. Yours is already walking toward the register, holding a receipt.", {}),
  ("Your boss would like to know how you plan to make a second sale. You point at the printer.", {}),
  ("No. They already have that one.", {}),
 ]),
 ("The second sale", [
  ("Here is the problem you did not know you had. A printer is something a customer buys once. Ink is something a customer might buy again.", {"warn": 1}),
  ("A company can sell the machine for less because it hopes to sell the supplies later. This is called the razor-and-blades model. The printer is the handle. The ink is the blade. Please do not shave with either.", {}),
  ("The customer now owns a forty-nine-dollar printer. A few weeks later, the customer returns.", {}),
  ("This time, the customer wants a replacement set of ink. It costs forty-two dollars.", {}),
  ("That is not a second sale because the customer is foolish. It is a second sale because the printer needs something to do.", {}),
  ("In this made-up example, buy three replacement sets and you have spent a hundred and twenty-six dollars on ink, before counting the printer. Look at the sign. Which of those numbers was written in the large type?", {"calc": "buy three replacement"}),
 ]),
 ("The whiteboard", [
  ("You write “forty-two dollars profit” on the whiteboard and underline it twice. Underlining is how people express certainty without evidence.", {}),
  ("Your boss, with the expression of someone returning a library book fifteen years late, crosses out “profit” and writes “revenue.”", {}),
  ("Revenue is the money a customer pays you. Profit is what remains after you have paid for the other things: making the ink, packing it, shipping it, selling it, and the rest of the building’s expensive opinions.", {}),
  ("Ink can be a good business. It does not follow that every dollar spent on ink arrives in the company’s pocket. Some of it is spent before it ever reaches the customer.", {}),
  ("You erase the word “profit.” This is the first useful maintenance anyone has done in the office all week.", {}),
 ]),
 ("The sound", [
  ("The customer wants to print one form. The printer has been sitting for a while. It has things to say about this.", {}),
 ]),
 ("Where the ink went", [
  ("Some inkjet printers use ink for cleaning. The printhead, the part that places tiny droplets on a page, can clog. Cleaning helps keep it working.", {}),
  ("So the printer sometimes uses ink to remain good at using ink. It is the sort of arrangement that sounds sensible and feels expensive.", {}),
  ("Consumer Reports tested what happens when people print a little, then leave the printer alone. In those tests, many models put half or less of their ink onto the page. How much went to maintenance varied by model.", {}),
  ("Be careful here. “This ink did not print my page” is not the same as “this ink did nothing.” Cleaning has a job. You may still care what it costs you.", {"warn": 1}),
  ("For a business, this matters for a plain reason. If cartridges run out sooner than a customer expected, the customer returns for the second sale sooner.", {}),
  ("You are tempted to describe this as a feature. Your boss gives you the look of a person watching a toddler hold a cake knife.", {}),
 ]),
 ("The box promise", [
  ("The ink box has a page estimate on it. It looks like a promise. It is not one.", {}),
  ("A page-yield estimate describes how many pages a cartridge can produce under a particular set of test conditions. It is useful as a rough reference.", {}),
  ("The test asks, “What did this cartridge do under those conditions?” Your customer is asking, “What will it do in my house?”", {}),
  ("The house has a different calendar, a different printing habit, and, according to the customer’s face, no patience for your diagrams.", {}),
  ("Your estimate is a map of someone else’s town. You may still use it. You should not be surprised when your street is missing.", {}),
 ]),
 ("The rewind", [
  ("Allow the narrator to pause time. You will not enjoy it.", {"warn": 1}),
  ("Here are two printers. Printer A costs forty-nine dollars, and its replacement sets cost forty-two. Printer B costs a hundred and nineteen dollars, and its replacement sets cost fifteen. Both examples are made up.", {"calc": "printer a costs"}),
  ("Suppose the customer buys no replacement sets at all. Printer A costs forty-nine. Printer B costs a hundred and nineteen. You win by seventy dollars, and you are very sad about how little this has helped.", {"calc": "printer a costs"}),
  ("Suppose the customer buys one replacement set. Printer A now costs ninety-one. Printer B costs a hundred and thirty-four. You are still ahead.", {"calc": "printer a now"}),
  ("Suppose the customer buys two. Printer A costs a hundred and thirty-three. Printer B costs a hundred and forty-nine. The gap shrinks. You begin to sweat in a way that is difficult to animate.", {"calc": "printer a costs"}),
  ("Now suppose the customer buys three. Printer A costs a hundred and seventy-five. Printer B costs a hundred and sixty-four.", {"calc": "printer a costs"}),
  ("The cheap printer has lost. Not because it changed. Because the customer kept buying things.", {}),
  ("The receipt gets longer. You hold up your phone to calculate. The crack runs straight through the plus sign.", {}),
  ("This is why the price on the shelf is only one of the prices. The other is the price of continuing to use the thing.", {}),
 ]),
 ("Who it is cheaper for", [
  ("The honest question is not “Which printer wins?” It is “Wins for whom?”", {}),
  ("Someone who rarely buys ink may be better off with the printer that costs less today. Someone who expects to buy ink often may be better off with a printer that costs more upfront and less to refill.", {}),
  ("Some inkjets use refillable tanks instead of disposable cartridges. They can be a different way to buy supplies. They are not a guarantee of savings, and they will not rescue anyone who has already named the printer.", {}),
  ("To make a fair comparison, choose a stretch of time. Estimate what each printer would require during that time, including any ink that comes with it. Use the same printing habits for both. Then compare.", {}),
  ("It is not a glamorous process. It does, however, have the distinction of being accurate.", {}),
 ]),
 ("The new sign", [
  ("You turn the sign around. It now says forty-nine dollars for the printer and forty-two dollars for replacement ink. It also says that how much ink you need depends on what you print, how you use the machine, and how the model handles maintenance.", {}),
  ("It looks much less like a sale. It looks like a price.", {}),
  ("That is the part you got right. You did not need to make the cheap printer lose. You needed to give the customer enough information to decide whether it won.", {}),
  ("The customer is no longer holding the receipt like evidence. They are holding it like a receipt.", {}),
  ("You are tempted to make the second price a little smaller. You reach for the sign.", {}),
  ("Do not.", {"warn": 1}),
  ("Thank you to everyone who stopped reading at forty-nine.", {"final": 1}),
 ]),
]
CLIPS = [("short_01_second_sale", "THE SECOND SALE", 3, 1, 5), ("short_02_maintenance_ink", "WHERE SOME INK GOES", 6, 1, 3),
         ("short_03_page_yield", "THE BOX DOESN’T KNOW YOU", 7, 1, 5), ("short_04_receipt_math", "WHEN THE $49 PRINTER LOSES", 8, 5, 8),
         ("short_05_which_printer", "WINS FOR WHOM?", 9, 1, 4)]
out = [{"scene": i + 1, "title": t, "lines": [{"text": x, **f} for x, f in L]} for i, (t, L) in enumerate(S)]
json.dump({"scenes": out, "clips": [dict(zip(["name", "hook", "scene", "first", "last"], c)) for c in CLIPS]}, open("narration.json", "w"), indent=1, ensure_ascii=False)
words = sum(len(l["text"].split()) for s in out for l in s["lines"]); chars = sum(len(l["text"]) for s in out for l in s["lines"])
print(len(out), "scenes", sum(len(s["lines"]) for s in out), "lines", words, "words", chars, "chars")
