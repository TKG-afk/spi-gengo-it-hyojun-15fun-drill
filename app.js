const passageBlocks = [
  {
    id: "l1",
    text: "社内システムを改善するとき、最初から大きな機能を一度に作ろうとすると、利用者の反応を確認する前に多くの時間を使ってしまう。小さな単位で試作し、実際の業務で使ってもらいながら修正するほうが、必要な機能を見極めやすい。重要なのは、計画を立てることだけでなく、早い段階で検証の機会を作ることである。",
    items: [
      {
        title: "本文の主旨を選びなさい",
        prompt: "本文の主旨として最も適切なものはどれですか。",
        choices: ["小さく試して利用者の反応を確認しながら改善することが重要だ", "社内システムは最初から全機能を完成させるべきだ", "利用者の反応は開発が終わってから確認すればよい", "計画を立てれば検証は不要である"],
        answer: 0,
        explanation: "本文は、大きく作り込む前に小さく試作し、利用者の反応を見ながら修正する重要性を述べています。"
      },
      {
        title: "本文の内容として正しいものを選びなさい",
        prompt: "本文の内容として最も適切なものはどれですか。",
        choices: ["実際の業務で使ってもらうと必要な機能を見極めやすい", "機能は多いほど必ず使いやすい", "試作は時間の無駄である", "修正は利用開始後に一切行わないほうがよい"],
        answer: 0,
        explanation: "本文に、実際の業務で使ってもらいながら修正すると必要な機能を見極めやすいとあります。"
      },
      {
        title: "本文から読み取れる考えを選びなさい",
        prompt: "本文から読み取れる考えとして最も適切なものはどれですか。",
        choices: ["検証の機会を早く作ることで手戻りを減らしやすい", "検証よりも仕様書の量を増やすことが最優先である", "利用者に見せる前に全ての判断を終えるべきだ", "小さな単位の試作では何も判断できない"],
        answer: 0,
        explanation: "早い段階で反応を得ることで、必要な方向を確認しながら進められると読み取れます。"
      }
    ]
  },
  {
    id: "l2",
    text: "情報セキュリティでは、強いパスワードを設定するだけで十分とはいえない。端末の紛失、メールの誤送信、権限の付け間違いなど、日常的な操作の中にもリスクはある。したがって、仕組みを整えるだけでなく、利用者がリスクを理解し、迷ったときに確認できる手順を共有しておくことが欠かせない。",
    items: [
      {
        title: "本文の主旨を選びなさい",
        prompt: "本文の主旨として最も適切なものはどれですか。",
        choices: ["セキュリティ対策には仕組みと利用者の理解の両方が必要だ", "強いパスワードを設定すれば他の対策は不要である", "日常操作にリスクはほとんどない", "権限設定は利用者に知らせないほうが安全である"],
        answer: 0,
        explanation: "本文は、仕組みだけでなく利用者の理解と確認手順の共有が必要だと述べています。"
      },
      {
        title: "本文の内容として正しいものを選びなさい",
        prompt: "本文の内容として最も適切なものはどれですか。",
        choices: ["メールの誤送信も日常操作の中にあるリスクの一つである", "端末の紛失は情報セキュリティと関係がない", "利用者がリスクを理解すると危険が増える", "確認手順は共有しないほうがよい"],
        answer: 0,
        explanation: "本文では、メールの誤送信を日常的な操作に含まれるリスクとして挙げています。"
      },
      {
        title: "本文から読み取れる対応を選びなさい",
        prompt: "本文から読み取れる対応として最も適切なものはどれですか。",
        choices: ["迷ったときの確認方法をチームで共有する", "パスワードだけを毎日変更すればよい", "権限設定は確認せず急いで進める", "端末管理は個人の記憶だけに任せる"],
        answer: 0,
        explanation: "本文は、迷ったときに確認できる手順を共有する必要性を示しています。"
      }
    ]
  },
  {
    id: "l3",
    text: "データを使って判断する際には、数値そのものだけでなく、集め方や比較対象にも注意が必要である。たとえば利用者数が増えていても、広告費を大きく増やした結果であれば、施策の効率が上がったとは限らない。数値の変化を評価するには、その背景にある条件をそろえて考える必要がある。",
    items: [
      {
        title: "本文の主旨を選びなさい",
        prompt: "本文の主旨として最も適切なものはどれですか。",
        choices: ["数値を評価するときは背景条件も確認する必要がある", "利用者数が増えれば必ず施策は成功である", "広告費は数値判断に関係しない", "データは集め方を気にせず使えばよい"],
        answer: 0,
        explanation: "本文は、数値の変化だけでなく、集め方や比較対象、背景条件を見る必要があると述べています。"
      },
      {
        title: "本文の内容として正しいものを選びなさい",
        prompt: "本文の内容として最も適切なものはどれですか。",
        choices: ["広告費を増やした影響で利用者数が増える場合もある", "利用者数が増えたときは必ず効率も上がっている", "比較対象は変えても判断に影響しない", "数値の背景は確認しないほうが早く正確である"],
        answer: 0,
        explanation: "本文では、広告費を大きく増やした結果として利用者数が増える例が示されています。"
      },
      {
        title: "筆者の考えに合うものを選びなさい",
        prompt: "筆者の考えに合うものとして最も適切なものはどれですか。",
        choices: ["条件をそろえずに数値だけ比較すると誤った判断につながる", "数値があれば背景は不要である", "施策の効率は利用者数だけで完全に判断できる", "データは多いほど比較条件を無視できる"],
        answer: 0,
        explanation: "本文は、条件をそろえて考えることの重要性を述べています。"
      }
    ]
  },
  {
    id: "l4",
    text: "チームで作業を進めるとき、役割分担を決めるだけでは十分ではない。担当範囲の境目にある作業は、誰も手をつけないまま残ることがあるからだ。進捗確認では、自分の担当だけでなく、次の担当者へ渡す情報や未決定の事項も共有すると、作業の抜け漏れを防ぎやすくなる。",
    items: [
      {
        title: "本文の主旨を選びなさい",
        prompt: "本文の主旨として最も適切なものはどれですか。",
        choices: ["役割の境目にある作業や未決定事項も共有することが大切だ", "役割分担を決めれば進捗確認は不要である", "自分の担当以外は一切見ないほうがよい", "次の担当者への情報共有は作業後でよい"],
        answer: 0,
        explanation: "本文は、担当範囲の境目や未決定事項を共有することで抜け漏れを防ぐと述べています。"
      },
      {
        title: "本文の内容として正しいものを選びなさい",
        prompt: "本文の内容として最も適切なものはどれですか。",
        choices: ["担当範囲の境目にある作業は残ることがある", "役割分担を細かくすれば情報共有は不要である", "進捗確認では自分の完了だけ伝えればよい", "未決定事項は隠しておくほうがよい"],
        answer: 0,
        explanation: "本文に、担当範囲の境目にある作業は誰も手をつけないまま残ることがあるとあります。"
      },
      {
        title: "本文から読み取れる行動を選びなさい",
        prompt: "本文から読み取れる行動として最も適切なものはどれですか。",
        choices: ["次の担当者が必要とする情報も進捗確認で共有する", "担当外の情報は会議で話さない", "未決定事項は決まるまで存在しないものとして扱う", "境目の作業は最後にまとめて探せばよい"],
        answer: 0,
        explanation: "次の担当者へ渡す情報を共有すると抜け漏れを防げる、という内容に合います。"
      }
    ]
  },
  {
    id: "l5",
    text: "技術を学ぶとき、用語を暗記するだけでは実務で使える知識になりにくい。なぜその仕組みが必要なのか、どのような場面で問題を解決するのかを合わせて理解すると、新しい状況にも応用しやすくなる。知識は単独で覚えるより、目的や具体例と結びつけることで定着しやすい。",
    items: [
      {
        title: "本文の主旨を選びなさい",
        prompt: "本文の主旨として最も適切なものはどれですか。",
        choices: ["技術用語は目的や具体例と結びつけて理解すると応用しやすい", "技術学習では用語の丸暗記だけで十分である", "具体例は知識の定着を妨げる", "新しい状況では過去の知識は役に立たない"],
        answer: 0,
        explanation: "本文は、用語を目的や具体例と結びつけて理解する重要性を述べています。"
      },
      {
        title: "本文の内容として正しいものを選びなさい",
        prompt: "本文の内容として最も適切なものはどれですか。",
        choices: ["仕組みが必要な理由を理解すると応用しやすくなる", "実務では用語の意味を考えないほうがよい", "問題を解決する場面を知る必要はない", "知識は単独で覚えるほど定着しやすい"],
        answer: 0,
        explanation: "本文に、必要な理由や問題解決の場面を理解すると応用しやすくなるとあります。"
      },
      {
        title: "本文から読み取れる学習法を選びなさい",
        prompt: "本文から読み取れる学習法として最も適切なものはどれですか。",
        choices: ["用語を覚えるときに使われる場面も確認する", "用語だけを一覧で暗記し、意味は後で考える", "具体例は読む時間がかかるので避ける", "仕組みの目的より名称だけを優先する"],
        answer: 0,
        explanation: "本文の考えに沿う学習法は、用語と使われる場面を結びつけることです。"
      }
    ]
  }
];

const longReadingQuestions = passageBlocks.flatMap((block, blockIndex) =>
  block.items.map((item, itemIndex) => ({
    id: `${block.id}-${itemIndex + 1}`,
    category: "長文読解",
    title: item.title,
    text: `${block.text}\n\n${item.prompt}`,
    choices: item.choices,
    answer: item.answer,
    explanation: item.explanation
  }))
);

const shortQuestions = [
  {
    id: "v1",
    category: "語句・熟語",
    title: "語句の意味を選びなさい",
    text: "「暫定」の意味として最も適切なものはどれですか。",
    choices: ["正式決定まで一時的に定めること", "長く変えずに守ること", "内容を詳しく説明すること", "急いで取り消すこと"],
    answer: 0,
    explanation: "暫定は、正式な決定までの間に仮に定めることを表します。"
  },
  {
    id: "v2",
    category: "語句・熟語",
    title: "語句の意味を選びなさい",
    text: "「精査」の意味として最も適切なものはどれですか。",
    choices: ["細かく調べること", "全体を大きく広げること", "予定を早めること", "相手に任せること"],
    answer: 0,
    explanation: "精査は、内容を詳しく念入りに調べることです。"
  },
  {
    id: "v3",
    category: "語句・熟語",
    title: "語句の意味を選びなさい",
    text: "「冗長」の意味として最も適切なものはどれですか。",
    choices: ["無駄に長いこと", "非常に短いこと", "正確であること", "急に変わること"],
    answer: 0,
    explanation: "冗長は、必要以上に長く、無駄が多いことを表します。"
  },
  {
    id: "v4",
    category: "語句・熟語",
    title: "語句の用法を選びなさい",
    text: "「処理」という語が、次の文と最も近い意味で使われているものはどれですか。\n例: 大量のデータを処理する。",
    choices: ["問い合わせを順番に処理する", "古い書類を倉庫で保管する", "新しい案を全員で歓迎する", "会議室の照明を消す"],
    answer: 0,
    explanation: "例文の処理は、作業対象を手順に従って片づける意味です。問い合わせを処理する、が近い用法です。"
  },
  {
    id: "v5",
    category: "語句・熟語",
    title: "語句の用法を選びなさい",
    text: "「軽い」という語が、次の文と最も近い意味で使われているものはどれですか。\n例: 軽い修正で済んだ。",
    choices: ["軽い風邪だった", "荷物が軽い", "口が軽い", "足取りが軽い"],
    answer: 0,
    explanation: "例文の軽いは、程度が小さいという意味です。軽い風邪も程度が小さい意味で近い用法です。"
  },
  {
    id: "v6",
    category: "語句・熟語",
    title: "熟語の成り立ちを選びなさい",
    text: "「取捨」の成り立ちとして最も適切なものはどれですか。",
    choices: ["反対の意味を持つ漢字の組み合わせ", "似た意味を持つ漢字の組み合わせ", "上の字が下の字を修飾する組み合わせ", "主語と述語の関係"],
    answer: 0,
    explanation: "取る・捨てるは反対方向の動作です。取捨は反対の意味を持つ漢字の組み合わせです。"
  },
  {
    id: "v7",
    category: "語句・熟語",
    title: "熟語の成り立ちを選びなさい",
    text: "「保守」の成り立ちとして最も適切なものはどれですか。",
    choices: ["似た意味を持つ漢字の組み合わせ", "反対の意味を持つ漢字の組み合わせ", "下の字が上の字の目的語になる組み合わせ", "上の字が数を表す組み合わせ"],
    answer: 0,
    explanation: "保つ・守るは近い意味を持ちます。保守は似た意味を重ねた熟語です。"
  },
  {
    id: "v8",
    category: "語句・熟語",
    title: "熟語の成り立ちを選びなさい",
    text: "「着席」の成り立ちとして最も適切なものはどれですか。",
    choices: ["下の字が動作の対象や到達点を表す組み合わせ", "反対の意味を持つ漢字の組み合わせ", "似た意味を持つ漢字の組み合わせ", "主語と述語の関係"],
    answer: 0,
    explanation: "着席は「席に着く」と考えられます。下の字が動作の到達点を表します。"
  },
  {
    id: "v9",
    category: "語句・熟語",
    title: "同じ成り立ちの熟語を選びなさい",
    text: "「増減」と同じ成り立ちの熟語はどれですか。",
    choices: ["開閉", "確認", "読書", "山頂"],
    answer: 0,
    explanation: "増と減、開と閉は反対の意味を持つ漢字の組み合わせです。"
  },
  {
    id: "v10",
    category: "語句・熟語",
    title: "同じ成り立ちの熟語を選びなさい",
    text: "「検証」と同じ成り立ちの熟語はどれですか。",
    choices: ["調査", "上下", "帰宅", "国営"],
    answer: 0,
    explanation: "検も証も確かめる方向の意味を持ちます。調査も調べる意味の漢字を重ねた熟語です。"
  },
  {
    id: "b1",
    category: "空欄補充",
    title: "空欄に入る語句を選びなさい",
    text: "仕様を変更する場合は、影響範囲を確認した（　）で判断する必要がある。",
    choices: ["うえ", "ため", "ほど", "まま"],
    answer: 0,
    explanation: "確認した後で判断する文脈なので、「確認したうえで」が自然です。"
  },
  {
    id: "b2",
    category: "空欄補充",
    title: "空欄に入る語句を選びなさい",
    text: "利用者の意見はすべて採用できるわけではない。（　）、目的に合うものを選ぶ必要がある。",
    choices: ["したがって", "ところで", "たとえば", "しかも"],
    answer: 0,
    explanation: "前文を受けて結論を述べるので、「したがって」が適切です。"
  },
  {
    id: "b3",
    category: "空欄補充",
    title: "空欄に入る語句を選びなさい",
    text: "作業を急ぐあまり確認を省くと、後で修正が増える（　）がある。",
    choices: ["おそれ", "役割", "資料", "余裕"],
    answer: 0,
    explanation: "よくない事態が起きる可能性を示すので、「おそれ」が入ります。"
  },
  {
    id: "b4",
    category: "空欄補充",
    title: "空欄に入る語句を選びなさい",
    text: "同じ説明でも、相手の知識量に（　）表現を変えると伝わりやすい。",
    choices: ["応じて", "反して", "沿っていない", "先立って"],
    answer: 0,
    explanation: "相手の知識量に合わせる意味なので、「応じて」が適切です。"
  },
  {
    id: "b5",
    category: "空欄補充",
    title: "空欄に入る語句を選びなさい",
    text: "新しいツールは便利である（　）、使い方を共有しなければ効果は限定的である。",
    choices: ["一方で", "つまり", "なぜなら", "そのため"],
    answer: 0,
    explanation: "便利さと注意点を対比しているため、「一方で」が適切です。"
  },
  {
    id: "b6",
    category: "空欄補充",
    title: "空欄に入る語句を選びなさい",
    text: "原因を特定するには、発生時刻や操作内容などの記録を（　）することが欠かせない。",
    choices: ["確認", "拡大", "装飾", "削除"],
    answer: 0,
    explanation: "原因特定には記録を確かめる必要があるため、「確認」が入ります。"
  },
  {
    id: "b7",
    category: "空欄補充",
    title: "空欄に入る語句を選びなさい",
    text: "結論だけでなく理由も示すことで、提案の（　）が高まる。",
    choices: ["説得力", "偶然性", "匿名性", "複雑性"],
    answer: 0,
    explanation: "理由を示すと相手を納得させやすくなるため、「説得力」が適切です。"
  },
  {
    id: "o1",
    category: "文の並び替え",
    title: "文を正しい順序に並べ替えなさい",
    text: "次のア〜エを意味が通るように並べ替えたものとして最も適切なものはどれですか。\nア その結果、修正すべき点が早く見つかった。\nイ 新しい画面を一部の利用者に試してもらった。\nウ そこで、次の開発前に試作品を用意した。\nエ 以前は完成後に要望が多く出ていた。",
    choices: ["エ→ウ→イ→ア", "イ→ア→エ→ウ", "ウ→エ→イ→ア", "エ→イ→ウ→ア"],
    answer: 0,
    explanation: "以前の問題点を述べ、そこで試作品を用意し、利用者に試してもらい、結果が出る流れです。"
  },
  {
    id: "o2",
    category: "文の並び替え",
    title: "文を正しい順序に並べ替えなさい",
    text: "次のア〜エを意味が通るように並べ替えたものとして最も適切なものはどれですか。\nア そのため、担当者以外にも状況が伝わる。\nイ 記録を残すことには大きな意味がある。\nウ 口頭だけの連絡では、後から確認しにくい。\nエ 作業内容や判断理由を書いておけばよい。",
    choices: ["ウ→イ→エ→ア", "イ→ウ→ア→エ", "エ→ア→ウ→イ", "ウ→エ→イ→ア"],
    answer: 0,
    explanation: "口頭連絡の弱点を示し、記録の意味を述べ、方法と効果につなげる順序です。"
  },
  {
    id: "o3",
    category: "文の並び替え",
    title: "文を正しい順序に並べ替えなさい",
    text: "次のア〜エを意味が通るように並べ替えたものとして最も適切なものはどれですか。\nア しかし、すべてを同じ重要度で扱うと時間が足りない。\nイ まず目的に関係する情報を選び出す必要がある。\nウ 調査では多くの資料が見つかることがある。\nエ そのうえで、信頼できる資料かどうかを確認する。",
    choices: ["ウ→ア→イ→エ", "イ→エ→ウ→ア", "ウ→イ→ア→エ", "ア→ウ→イ→エ"],
    answer: 0,
    explanation: "資料が多い状況、問題点、選別、信頼性確認という流れが自然です。"
  },
  {
    id: "o4",
    category: "文の並び替え",
    title: "文を正しい順序に並べ替えなさい",
    text: "次のア〜エを意味が通るように並べ替えたものとして最も適切なものはどれですか。\nア 小さな失敗なら、原因を分析して次に生かしやすい。\nイ 新しい方法を試すとき、失敗を完全になくすことは難しい。\nウ だからこそ、影響の小さい範囲で試すことが有効である。\nエ 一度に全体へ広げると、問題が起きたときの影響が大きい。",
    choices: ["イ→エ→ウ→ア", "エ→イ→ウ→ア", "イ→ア→エ→ウ", "ウ→ア→イ→エ"],
    answer: 0,
    explanation: "失敗の可能性を示し、全体展開の危険を述べ、小さく試す有効性と利点につなげます。"
  },
  {
    id: "o5",
    category: "文の並び替え",
    title: "文を正しい順序に並べ替えなさい",
    text: "次のア〜エを意味が通るように並べ替えたものとして最も適切なものはどれですか。\nア そのため、結論と根拠を分けて説明するとよい。\nイ 相手が判断しやすい説明には順序がある。\nウ 根拠がない結論は納得されにくい。\nエ 一方で、根拠だけを先に並べると要点が見えにくい。",
    choices: ["イ→ウ→エ→ア", "ウ→イ→ア→エ", "イ→エ→ウ→ア", "ア→イ→ウ→エ"],
    answer: 0,
    explanation: "説明の順序という主題を示し、結論だけ・根拠だけの問題点を述べ、解決策に結びます。"
  },
  {
    id: "n1",
    category: "二語関係",
    title: "同じ関係の語句を選びなさい",
    text: "「設計：開発」と同じ関係にあるものはどれですか。",
    choices: ["計画：実行", "原因：理由", "迅速：速度", "確認：検証"],
    answer: 0,
    explanation: "設計してから開発するように、計画してから実行するという前後関係です。"
  },
  {
    id: "n2",
    category: "二語関係",
    title: "同じ関係の語句を選びなさい",
    text: "「暗号化：情報保護」と同じ関係にあるものはどれですか。",
    choices: ["施錠：防犯", "点検：故障", "説明：質問", "記録：削除"],
    answer: 0,
    explanation: "暗号化は情報保護のための手段です。施錠も防犯のための手段です。"
  },
  {
    id: "g1",
    category: "文法",
    title: "文法的に自然な表現を選びなさい",
    text: "次のうち、文法的に最も自然な文はどれですか。",
    choices: ["資料を確認したうえで、担当者に連絡します。", "資料を確認するうえで、担当者に連絡しましたがする。", "資料を確認したのであるため、担当者に連絡しますだった。", "資料を確認しているからには、担当者に連絡したいでした。"],
    answer: 0,
    explanation: "「確認したうえで」は、確認後に次の行動を行う自然な表現です。他の選択肢は文末や接続が不自然です。"
  }
];

const questions = [...longReadingQuestions, ...shortQuestions].map((question, index) => {
  const shift = index % question.choices.length;
  const correctChoice = question.choices[question.answer];
  const choices = [...question.choices.slice(shift), ...question.choices.slice(0, shift)];
  return {
    ...question,
    choices,
    answer: choices.indexOf(correctChoice)
  };
});

const state = {
  current: 0,
  answers: {},
  startedAt: Date.now(),
  timerId: null
};

const app = document.querySelector("#app");
const EXAM_SECONDS = 15 * 60;
const WARNING_SECONDS = 5 * 60;

function cloneTemplate(id) {
  return document.querySelector(id).content.cloneNode(true);
}

function route() {
  clearInterval(state.timerId);
  const hash = window.location.hash || "#exam";
  if (hash.startsWith("#result")) renderResult();
  else if (hash.startsWith("#review")) renderReview();
  else renderExam();
}

function renderExam() {
  app.replaceChildren(cloneTemplate("#exam-template"));
  state.startedAt = state.startedAt || Date.now();
  bindExam();
  paintQuestion();
  state.timerId = setInterval(updateTimer, 1000);
  updateTimer();
}

function bindExam() {
  app.querySelector("[data-next]").addEventListener("click", goNext);
  app.querySelector("[data-prev]").addEventListener("click", goPrev);
  app.querySelector("[data-reset]").addEventListener("click", resetExam);
  app.querySelector("[data-choice-form]").addEventListener("change", (event) => {
    if (event.target.name === "choice") {
      state.answers[questions[state.current].id] = Number(event.target.value);
    }
  });
}

function paintQuestion() {
  const question = questions[state.current];
  app.querySelector("[data-current-question]").textContent = String(state.current + 1);
  app.querySelector("[data-progress-text]").textContent = `${state.current + 1} / ${questions.length}`;
  app.querySelector("[data-progress-bar]").style.width = `${((state.current + 1) / questions.length) * 100}%`;
  app.querySelector("[data-question-category]").textContent = question.category;
  app.querySelector("[data-question-title]").textContent = question.title;
  app.querySelector("[data-question-text]").textContent = question.text;

  const form = app.querySelector("[data-choice-form]");
  form.replaceChildren();
  question.choices.forEach((choice, index) => {
    const id = `${question.id}-${index}`;
    const label = document.createElement("label");
    label.className = "choice";
    label.htmlFor = id;
    label.innerHTML = `
      <input id="${id}" type="radio" name="choice" value="${index}">
      <span>
        <span class="choice-meta">${String.fromCharCode(65 + index)}</span>
        <span class="choice-text">${choice}</span>
      </span>
    `;
    form.append(label);
  });

  const selected = state.answers[question.id];
  if (selected !== undefined) {
    form.querySelector(`input[value="${selected}"]`).checked = true;
  }

  app.querySelector("[data-prev]").disabled = state.current === 0;
  app.querySelector("[data-next]").textContent =
    state.current === questions.length - 1 ? "回答して終了する" : "次へ進む";
}

function goNext() {
  if (state.current >= questions.length - 1) {
    window.location.hash = "#result";
    return;
  }
  state.current += 1;
  paintQuestion();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function goPrev() {
  if (state.current === 0) return;
  state.current -= 1;
  paintQuestion();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function resetExam() {
  state.current = 0;
  state.answers = {};
  state.startedAt = Date.now();
  window.location.hash = "#exam";
  if (app.querySelector("[data-choice-form]")) {
    paintQuestion();
    updateTimer();
  }
}

function updateTimer() {
  const elapsed = Math.floor((Date.now() - state.startedAt) / 1000);
  const left = EXAM_SECONDS - elapsed;
  const absLeft = Math.max(0, left);
  const minutes = String(Math.floor(absLeft / 60)).padStart(2, "0");
  const seconds = String(absLeft % 60).padStart(2, "0");
  const timer = app.querySelector(".floating-timer");
  const timeTarget = app.querySelector("[data-time-left]");
  const statusTarget = app.querySelector("[data-time-status]");

  if (!timer || !timeTarget || !statusTarget) return;

  timeTarget.textContent = `${minutes}:${seconds}`;
  if (left <= 0) {
    timer.dataset.timerState = "over";
    statusTarget.textContent = "終了してください";
  } else if (left <= WARNING_SECONDS) {
    timer.dataset.timerState = "warning";
    statusTarget.textContent = "残り5分以内";
  } else {
    timer.dataset.timerState = "safe";
    statusTarget.textContent = "";
  }
}

function getScore() {
  const correct = questions.filter((question) => state.answers[question.id] === question.answer).length;
  return {
    correct,
    total: questions.length,
    percent: Math.round((correct / questions.length) * 100)
  };
}

function renderResult() {
  app.replaceChildren(cloneTemplate("#result-template"));
  const score = getScore();
  const meter = app.querySelector(".score-meter");
  meter.style.setProperty("--score-deg", `${score.percent * 3.6}deg`);
  app.querySelector("[data-score-percent]").textContent = `${score.percent}%`;
  app.querySelector("[data-result-message]").textContent = `${score.correct} / ${score.total}問正解。${resultMessage(score.percent)}`;

  const list = app.querySelector("[data-result-list]");
  questions.forEach((question, index) => {
    const selected = state.answers[question.id];
    const isCorrect = selected === question.answer;
    const row = document.createElement("article");
    row.className = "result-row";
    row.innerHTML = `
      <span class="result-badge ${isCorrect ? "correct" : "wrong"}">${isCorrect ? "正解" : "復習"}</span>
      <div>
        <h3>問${index + 1} ${question.title}</h3>
        <p>${question.category} / あなたの回答: ${selectedText(question, selected)}</p>
      </div>
      <a class="primary-link" href="#review-${question.id}">解説</a>
    `;
    list.append(row);
  });

  app.querySelector("[data-review-all]").addEventListener("click", () => {
    window.location.hash = "#review";
  });
  app.querySelector("[data-retry]").addEventListener("click", resetExam);
}

function resultMessage(percent) {
  if (percent >= 80) return "IT系SPIの標準的な言語問題にかなり対応できています。長文は根拠箇所、短文は語句の関係を維持して練習しましょう。";
  if (percent >= 60) return "標準レベルの土台はできています。空欄補充と文の並び替えは、前後関係を声に出して確認すると伸びやすいです。";
  return "まずは頻出形式の型を固める段階です。解説で、なぜその選択肢になるかを確認して解き直しましょう。";
}

function renderReview() {
  app.replaceChildren(cloneTemplate("#review-template"));
  const list = app.querySelector("[data-review-list]");
  questions.forEach((question, index) => {
    const selected = state.answers[question.id];
    const isCorrect = selected === question.answer;
    const card = document.createElement("article");
    card.className = "review-card";
    card.id = `review-${question.id}`;
    card.innerHTML = `
      <div class="review-meta">
        <span>問${index + 1}</span>
        <span>${question.category}</span>
        <span class="${isCorrect ? "correct-text" : "wrong-text"}">${isCorrect ? "正解" : "要復習"}</span>
      </div>
      <h2>${question.title}</h2>
      <p class="question-text">${question.text}</p>
      <div class="answer-block">
        <div class="answer-box">
          <span class="answer-label">あなたの回答</span>
          <p>${selectedText(question, selected)}</p>
        </div>
        <div class="answer-box">
          <span class="answer-label">正解</span>
          <p class="correct-text">${question.choices[question.answer]}</p>
        </div>
        <div class="answer-box">
          <span class="answer-label">解説</span>
          <p>${question.explanation}</p>
        </div>
      </div>
    `;
    list.append(card);
  });

  const targetId = window.location.hash.replace("#", "");
  if (targetId.startsWith("review-")) {
    requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }
}

function selectedText(question, selected) {
  return selected === undefined ? "未回答" : question.choices[selected];
}

window.addEventListener("hashchange", route);
route();
