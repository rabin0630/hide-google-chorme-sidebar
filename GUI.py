import tkinter as tk
from tkinter import messagebox, ttk
import subprocess
from datetime import datetime

# 発注予定のネジを一時的に保持するリスト
order_items = []

def add_to_order_list():
    """入力されたネジを一時リスト（画面上の表）に追加する"""
    item_name = entry_item.get().strip()
    quantity = entry_qty.get().strip()

    if not item_name or not quantity:
        messagebox.showwarning("入力エラー", "ネジ名と数量を入力してください。")
        return

    # 内部リストと画面上の表(Treeview)に追加
    order_items.append({"name": item_name, "qty": quantity})
    current_order_tree.insert("", "end", values=(item_name, quantity))

    # 入力欄をクリア
    entry_item.delete(0, tk.END)
    entry_qty.delete(0, tk.END)
    entry_item.focus()

def send_all_orders():
    """一時リストにあるすべてのネジをまとめてOutlookで送信する"""
    if not order_items:
        messagebox.showwarning("エラー", "発注するネジがリストにありません。")
        return

    name = entry_name.get().strip()
    
    # CC取得
    selected_indices = listbox_cc.curselection()
    cc_options = ["担当A", "担当B", "マネージャー"]
    selected_cc_names = [cc_options[i] for i in selected_indices]

    # メールの本文生成（複数行の箇条書き）
    now = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    item_details = ""
    for i, item in enumerate(order_items, 1):
        item_details += f"{i}. {item['name']} / 数量: {item['qty']}\n"

    subject = f"【ネジ一括発注】（{name}様）"
    body = (
        f"発注日時: {now}\n\n"
        f"以下の通りネジを発注します：\n\n"
        f"{item_details}\n"
        f"備考:\n{text_content.get('1.0', tk.END).strip()}"
    )
    
    recipient = "factory@example.com"
    safe_body = body.replace('"', "'")

    # AppleScript生成
    cc_scripts = ""
    for name_cc in selected_cc_names:
        cc_scripts += f'make new cc recipient at newMessage with properties {{email address:{{address:"{name_cc}@example.com"}}}}\n'

    script = f'''
    tell application "Microsoft Outlook"
        set newMessage to make new outgoing message with properties {{subject:"{subject}", content:"{safe_body}"}}
        make new recipient at newMessage with properties {{email address:{{address:"{recipient}"}}}}
        {cc_scripts}
        open newMessage
        activate
    end tell
    '''

    try:
        subprocess.run(['osascript', '-e', script], check=True)
        
        # 履歴タブへ一括記録
        for item in order_items:
            history_tree.insert("", "end", values=(now, item['name'], item['qty'], ", ".join(selected_cc_names)))
        
        # リストの初期化
        order_items.clear()
        for i in current_order_tree.get_children():
            current_order_tree.delete(i)
            
        messagebox.showinfo("成功", "Outlookを起動し、履歴に保存しました。")
    except Exception as e:
        messagebox.showerror("エラー", f"失敗しました: {e}")

# --- GUI構築 ---
root = tk.Tk()
root.title("ネジ一括発注管理ソフト")
root.geometry("700x700")

notebook = ttk.Notebook(root)
tab1 = tk.Frame(notebook)
tab2 = tk.Frame(notebook)
notebook.add(tab1, text="メール送信（発注入力）")
notebook.add(tab2, text="メール送信履歴")
notebook.pack(expand=True, fill="both")

# --- タブ1: 発注入力画面 ---
# 上部：基本情報
top_frame = tk.LabelFrame(tab1, text="基本情報", padx=10, pady=10)
top_frame.pack(fill="x", padx=10, pady=5)

tk.Label(top_frame, text="発注者:").grid(row=0, column=0, sticky="e")
entry_name = tk.Entry(top_frame, width=20)
entry_name.insert(0, "rabin")
entry_name.grid(row=0, column=1, padx=5, sticky="w")

# 中部：ネジ入力エリア
input_frame = tk.LabelFrame(tab1, text="ネジの追加", padx=10, pady=10)
input_frame.pack(fill="x", padx=10, pady=5)

tk.Label(input_frame, text="ネジ名:").grid(row=0, column=0)
entry_item = tk.Entry(input_frame, width=20)
entry_item.grid(row=0, column=1, padx=5)

tk.Label(input_frame, text="数量:").grid(row=0, column=2)
entry_qty = tk.Entry(input_frame, width=10)
entry_qty.grid(row=0, column=3, padx=5)

btn_add = tk.Button(input_frame, text="リストに追加", command=add_to_order_list)
btn_add.grid(row=0, column=4, padx=10)

# 中部：現在入力中のリスト
list_frame = tk.LabelFrame(tab1, text="今回の発注リスト", padx=10, pady=10)
list_frame.pack(expand=True, fill="both", padx=10, pady=5)

current_order_tree = ttk.Treeview(list_frame, columns=("item", "qty"), show="headings", height=5)
current_order_tree.heading("item", text="ネジ名")
current_order_tree.heading("qty", text="数量")
current_order_tree.pack(expand=True, fill="both")

# 下部：送信設定
bottom_frame = tk.Frame(tab1, padx=10, pady=10)
bottom_frame.pack(fill="x")

tk.Label(bottom_frame, text="CC担当者:").pack(side="left")
listbox_cc = tk.Listbox(bottom_frame, selectmode=tk.MULTIPLE, height=3, width=20)
for item in ["担当A", "担当B", "マネージャー"]:
    listbox_cc.insert(tk.END, item)
listbox_cc.pack(side="left", padx=10)

tk.Button(bottom_frame, text="Outlookで一括発注", command=send_all_orders, bg="#0078d4", height=2).pack(side="right", padx=20)

# --- タブ2: 送信履歴画面 ---
history_tree = ttk.Treeview(tab2, columns=("date", "item", "qty", "cc"), show="headings")
history_tree.heading("date", text="送信日時")
history_tree.heading("item", text="ネジ名")
history_tree.heading("qty", text="数量")
history_tree.heading("cc", text="CC担当")
history_tree.pack(expand=True, fill="both", padx=10, pady=10)

root.mainloop()