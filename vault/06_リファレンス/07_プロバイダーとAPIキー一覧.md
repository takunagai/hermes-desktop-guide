---
title: プロバイダーと API キーの一覧
description: Hermes が扱うモデルプロバイダー、API キーのカード 42 枚、ツールのキー 34 項目、メモリ・実行環境・ブラウザー・検索などの提供元を一覧で引くページです。
slug: reference/providers-keys
sidebar:
  order: 7
tags:
  - hermes
  - reference
  - providers
  - api-keys
audience:
  - Hermes Desktop利用者
status: verified
hermes_version: 1.0.0
hermes_commit: '2e0157dd'
verified: '2026-12-10'
---

Hermes で使えるモデルプロバイダーと、画面に並ぶ API キー・ツールのキーを一覧にしたページです。「このサービスのキーはどの名前で入れるのか」「このプロバイダーはサインインで使うのか、キーで使うのか」を引くときに使います。

> [!note] 一覧は変わります
> この一覧は、Hermes 本体に同梱されたプロバイダーカタログと設定の定義から作ったものです（追加のプラグインを入れていない状態）。プラグインを入れるとプロバイダーやカードが増え、カタログの更新で名前や並びが変わることがあります。お使いの画面と食い違うときは画面を正としてください。

ここに書くのは環境変数の**名前**だけです。キーの値は、各サービスの管理画面で発行し、Hermes の画面から入力します。値をチャットやファイルに貼らないでください。

## どこで設定するか

- **サインインで使うプロバイダー**（Nous Portal、ChatGPT のサブスクリプションなど）: 設定 › プロバイダーとキー のアカウント側で接続します。
- **API キーで使うプロバイダー**: 同じ画面の API キー側に、プロバイダーごとのカードが並びます。
- **ツールのキー**（Web 検索、画像生成、音声など）: エージェントのページ ›「アクション」の行（エージェント設定 › ツール）、または 設定 › ツールとキー（設定ホームには並ばないので、⌘K で検索して開く）で入力します。

画面の操作は [[03_設定/09_プロバイダー|プロバイダーとキー]] と [[03_設定/11_ツールとキー|ツール]] を参照してください。CLI では `hermes model`（プロバイダーとモデルの選択）と `hermes tools`（ツールのオン・オフ）で同じ設定を扱えます。

## モデルプロバイダー

`hermes model` の一覧と、Desktop のプロバイダー画面は同じカタログから作られます。そのため、CLI で選べるプロバイダーは Desktop にも現れます。

- **認証**: 「API キー」はキーを貼る方式、「サインイン」はブラウザーなどでアカウントにログインする方式です。
- **画面**: アカウント = プロバイダー画面のアカウント側、API キー = API キー側にカードが出るもの。「カードなし」は API キーのカードを持たないもの（理由は表の下）。
- **提供**: 本体 = Hermes 本体の一覧に最初からあるもの、同梱プラグイン = 本体に同梱されたプロバイダープラグインが加えるもの。どちらも追加の作業なしで使えます。

| 表示名 | ID（`--provider`） | 認証 | 画面 | 提供 |
|---|---|---|---|---|
| Nous Research（Nous Portal） | `nous` | サインイン（デバイスコード） | アカウント | 本体 |
| Fireworks AI | `fireworks` | API キー | API キー | 本体 |
| OpenRouter | `openrouter` | API キー | API キー | 本体 |
| Mixture of Agents | `moa` | 不要（複数モデルを組み合わせる仮想のプロバイダー） | カードなし | 本体 |
| NovitaAI | `novita` | API キー | API キー | 本体 |
| LM Studio | `lmstudio` | API キー（認証を有効にしたサーバーだけ） | API キー | 本体 |
| Anthropic | `anthropic` | API キー（Claude Code のトークンも可） | API キー | 本体 |
| ChatGPT or Codex Subscription | `openai-codex` | サインイン（ChatGPT アカウント） | アカウント | 本体 |
| OpenAI API | `openai-api` | API キー | API キー | 本体 |
| Qwen Cloud | `alibaba` | API キー | API キー | 本体 |
| xAI Grok OAuth (SuperGrok / Premium+) | `xai-oauth` | サインイン（xAI のサブスクリプション） | アカウント | 本体 |
| Xiaomi MiMo | `xiaomi` | API キー | API キー | 本体 |
| Tencent TokenHub | `tencent-tokenhub` | API キー | API キー | 本体 |
| Tencent TokenPlan | `tencent-tokenplan` | API キー | API キー | 本体 |
| NVIDIA NIM | `nvidia` | API キー | API キー | 本体 |
| HuggingFace | `huggingface` | API キー（トークン） | API キー | 本体 |
| Google Vertex AI | `vertex` | サービスアカウントの JSON、または ADC | カードなし | 本体 |
| DeepSeek | `deepseek` | API キー | API キー | 本体 |
| xAI | `xai` | API キー | API キー | 本体 |
| Z.AI (GLM) | `zai` | API キー | API キー | 本体 |
| Kimi / Kimi Coding Plan | `kimi-coding` | API キー | API キー | 本体 |
| Kimi / Moonshot (China) | `kimi-coding-cn` | API キー | API キー | 本体 |
| StepFun Step Plan | `stepfun` | API キー | API キー | 本体 |
| MiniMax | `minimax` | API キー | API キー | 本体 |
| MiniMax (OAuth) | `minimax-oauth` | サインイン（ブラウザー） | アカウント | 本体 |
| MiniMax (China) | `minimax-cn` | API キー | API キー | 本体 |
| Ollama Cloud | `ollama-cloud` | API キー | API キー | 本体 |
| Arcee AI | `arcee` | API キー | API キー | 本体 |
| GMI Cloud | `gmi` | API キー | API キー | 本体 |
| Kilo Code | `kilocode` | API キー | API キー | 本体 |
| OpenCode Zen | `opencode-zen` | API キー | API キー | 本体 |
| OpenCode Go | `opencode-go` | API キー（サブスクリプション） | API キー | 本体 |
| AWS Bedrock | `bedrock` | AWS の認証情報（IAM） | カードなし | 本体 |
| Azure Foundry | `azure-foundry` | API キー | API キー | 本体 |
| Vercel AI Gateway | `ai-gateway` | API キー | API キー | 本体 |
| Qwen OAuth (Portal) | `qwen-oauth` | サインイン（提供終了。既存の Qwen CLI のログインだけ使える） | アカウント | 本体 |
| Actual Computer | `actual` | API キー | API キー | 同梱プラグイン |
| Alibaba Cloud DashScope (China) | `alibaba-cn` | API キー | API キー | 同梱プラグイン |
| Alibaba Cloud (Token Plan) | `alibaba-token-plan` | API キー | API キー | 同梱プラグイン |
| Alibaba Cloud (Token Plan, China) | `alibaba-token-plan-cn` | API キー | API キー | 同梱プラグイン |
| Alibaba Cloud (Coding Plan) | `alibaba-coding-plan` | API キー | API キー | 同梱プラグイン |
| Alibaba Cloud (Coding Plan, China) | `alibaba-coding-plan-cn` | API キー | API キー | 同梱プラグイン |
| CommandCode | `commandcode` | API キー | API キー | 同梱プラグイン |
| CommandCode (Anthropic) | `commandcode-anthropic` | API キー | API キー | 同梱プラグイン |
| DeepInfra | `deepinfra` | API キー | API キー | 同梱プラグイン |
| Meta Model API | `meta-ai` | API キー | API キー | 同梱プラグイン |
| Nebius Token Factory | `nebius-token-factory` | API キー | API キー | 同梱プラグイン |
| Ramp Router | `router` | API キー | API キー | 同梱プラグイン |
| Upstage Solar | `upstage` | API キー | API キー | 同梱プラグイン |

このほか `custom`（自分で用意した OpenAI 互換のエンドポイント）があります。これはカードではなく、プロバイダー画面のカスタムエンドポイントで登録します。

カードが無いプロバイダーの扱い:

- **AWS Bedrock**: `AWS_REGION` と `AWS_PROFILE` を使い、AWS の通常の認証情報で接続します。
- **Google Vertex AI**: `VERTEX_CREDENTIALS_PATH`（サービスアカウントの JSON のパス）を使います。空なら `GOOGLE_APPLICATION_CREDENTIALS`、さらに ADC（`gcloud auth application-default login`）の順に探します。プロジェクトとリージョンは `config.yaml` の `vertex.project_id` と `vertex.region`（既定 `global`）で指定します。
- **Mixture of Agents**: 資格情報を持たず、組み合わせる各モデルのプロバイダー側のキーを使います。

### プラグインとして提供されるプロバイダー

次のプロバイダーは Hermes 本体には含まれず、カタログのプラグインとして入ります。プラグインが入っていない環境では、一覧にもカードにも出ません。

| プラグイン | 内容 | 入り方 |
|---|---|---|
| `google`（Google Gemini） | Gemini の API キー（`gemini`）と Google AI Ultra のサインイン（`google-ai-ultra`） | 新しい環境には既定で入る。以前から Gemini を使っていた環境にも自動で入り、キーとサインインは引き継がれる |
| `github-copilot`（GitHub Copilot） | API キー型の `copilot` と、エージェント型の `copilot-acp` | 以前から使っていた環境には自動で入る。それ以外は Hermes Market から入れる |

## API キーのカード（42 枚）

設定 › プロバイダーとキー の API キー側に並ぶカードです。プラグインを追加していない状態で 42 枚あります。

- **主キー**: カードを開いたときの基本の入力欄です。
- **詳細**: カードを展開すると出る項目で、接続先 URL の上書きなどです。普段は空のままで構いません。
- **別名キー**: 同じ用途の別の名前です。値が入っているときだけ、消せるように欄が残ります。
- 1 つの変数を複数のカードが共有することがあります（例: `DASHSCOPE_API_KEY`）。どのカードで入れても同じ変数に保存されます。

並びは、よく使うプロバイダー（1〜17）が先で、残りは名前順です。

| 順 | カード | 主キー | 詳細 | 別名キー |
|---:|---|---|---|---|
| 1 | Fireworks AI | `FIREWORKS_API_KEY` | なし | なし |
| 2 | OpenRouter | `OPENROUTER_API_KEY` | なし | なし |
| 3 | Anthropic | `ANTHROPIC_API_KEY` | `ANTHROPIC_BASE_URL` | `ANTHROPIC_TOKEN`, `CLAUDE_CODE_OAUTH_TOKEN` |
| 4 | xAI | `XAI_API_KEY` | `XAI_BASE_URL` | なし |
| 5 | Gemini | `GOOGLE_API_KEY` | `GEMINI_BASE_URL` | `GEMINI_API_KEY` |
| 6 | DeepSeek | `DEEPSEEK_API_KEY` | `DEEPSEEK_BASE_URL` | なし |
| 7 | MiniMax | `MINIMAX_API_KEY` | `MINIMAX_BASE_URL` | なし |
| 8 | MiniMax (China) | `MINIMAX_CN_API_KEY` | `MINIMAX_CN_BASE_URL` | なし |
| 9 | OpenCode Zen | `OPENCODE_ZEN_API_KEY` | `OPENCODE_ZEN_BASE_URL` | なし |
| 10 | OpenCode Go | `OPENCODE_GO_API_KEY` | `OPENCODE_GO_BASE_URL` | なし |
| 11 | NVIDIA NIM | `NVIDIA_API_KEY` | `NVIDIA_BASE_URL` | なし |
| 12 | Ollama Cloud | `OLLAMA_API_KEY` | `OLLAMA_BASE_URL` | なし |
| 13 | LM Studio | `LM_API_KEY` | `LM_BASE_URL` | なし |
| 14 | Xiaomi MiMo | `XIAOMI_API_KEY` | `XIAOMI_BASE_URL` | なし |
| 15 | Arcee AI | `ARCEEAI_API_KEY` | `ARCEE_BASE_URL` | なし |
| 16 | GMI Cloud | `GMI_API_KEY` | `GMI_BASE_URL` | なし |
| 17 | Azure Foundry | `AZURE_FOUNDRY_API_KEY` | `AZURE_FOUNDRY_BASE_URL` | なし |
| 18 | Actual Computer | `ACTUAL_API_KEY` | `ACTUAL_BASE_URL` | なし |
| 19 | Alibaba Cloud (Coding Plan, China) | `ALIBABA_CODING_PLAN_CN_API_KEY` | `ALIBABA_CODING_PLAN_CN_BASE_URL` | `ALIBABA_CODING_PLAN_API_KEY`, `DASHSCOPE_API_KEY` |
| 20 | Alibaba Cloud (Coding Plan) | `ALIBABA_CODING_PLAN_API_KEY` | `ALIBABA_CODING_PLAN_BASE_URL` | `DASHSCOPE_API_KEY` |
| 21 | Alibaba Cloud (Token Plan, China) | `ALIBABA_TOKEN_PLAN_CN_API_KEY` | `ALIBABA_TOKEN_PLAN_CN_BASE_URL` | `ALIBABA_TOKEN_PLAN_API_KEY` |
| 22 | Alibaba Cloud (Token Plan) | `ALIBABA_TOKEN_PLAN_API_KEY` | `ALIBABA_TOKEN_PLAN_BASE_URL` | なし |
| 23 | Alibaba Cloud DashScope (China) | `DASHSCOPE_API_KEY` | `DASHSCOPE_CN_BASE_URL` | なし |
| 24 | CommandCode | `COMMANDCODE_API_KEY` | `COMMANDCODE_BASE_URL` | なし |
| 25 | CommandCode (Anthropic) | `COMMANDCODE_API_KEY` | `COMMANDCODE_ANTHROPIC_BASE_URL` | なし |
| 26 | DeepInfra | `DEEPINFRA_API_KEY` | `DEEPINFRA_BASE_URL` | なし |
| 27 | HuggingFace | `HF_TOKEN` | `HF_BASE_URL` | なし |
| 28 | Kilo Code | `KILOCODE_API_KEY` | `KILOCODE_BASE_URL` | なし |
| 29 | Kimi / Kimi Coding Plan | `KIMI_API_KEY` | `KIMI_BASE_URL` | `KIMI_CODING_API_KEY` |
| 30 | Kimi / Moonshot (China) | `KIMI_CN_API_KEY` | なし | なし |
| 31 | Meta Model API | `MODEL_API_KEY` | `META_BASE_URL` | `META_API_KEY`, `META_MODEL_API_KEY` |
| 32 | Nebius Token Factory | `NEBIUS_API_KEY` | `NEBIUS_BASE_URL` | `NEBIUS_TOKEN_FACTORY_API_KEY` |
| 33 | NovitaAI | `NOVITA_API_KEY` | `NOVITA_BASE_URL` | なし |
| 34 | OpenAI API | `OPENAI_API_KEY` | `OPENAI_BASE_URL` | なし |
| 35 | Qwen Cloud | `DASHSCOPE_API_KEY` | `DASHSCOPE_BASE_URL` | なし |
| 36 | Ramp Router | `RAMP_ROUTER_API_KEY` | `RAMP_ROUTER_BASE_URL` | `ROUTER_API_KEY` |
| 37 | StepFun Step Plan | `STEPFUN_API_KEY` | `STEPFUN_BASE_URL` | なし |
| 38 | Tencent TokenHub | `TOKENHUB_API_KEY` | `TOKENHUB_BASE_URL` | なし |
| 39 | Tencent TokenPlan | `TOKENPLAN_API_KEY` | `TOKENPLAN_BASE_URL` | なし |
| 40 | Upstage Solar | `UPSTAGE_API_KEY` | `UPSTAGE_BASE_URL` | なし |
| 41 | Vercel AI Gateway | `AI_GATEWAY_API_KEY` | `AI_GATEWAY_BASE_URL` | なし |
| 42 | Z.AI (GLM) | `GLM_API_KEY` | `GLM_BASE_URL` | `ZAI_API_KEY`, `Z_AI_API_KEY` |

> [!note] Gemini のカード
> Gemini のカードは、Google のプロバイダーがプラグインに移ったため、キー名から作られる「Gemini」という名前で 5 番目に並びます。`google` プラグインが入った環境では、カードの名前と位置がプラグインの表示に変わることがあります（実機未確認）。キー名（`GOOGLE_API_KEY` など）は変わりません。

## ツールのキー（34 項目）

エージェント設定 › ツール（または 設定 › ツールとキー）の「ツール」に並ぶ項目です。キー名の順に並び、画面ではキー名の末尾の `_API_KEY`・`_TOKEN`・`_KEY` を省いた大文字で表示されます（例: `BRAVE_SEARCH_API_KEY` は「BRAVE SEARCH」）。

「詳細」の印がある項目は、接続先の上書きなど上級者向けで、普段は空のままで構いません。キーを保存しただけでは、使うサービスが切り替わるとは限りません。どのサービスを使うかは、ツールの設定や `hermes tools` で選びます。

| キー名 | 用途 | 詳細 |
|---|---|---|
| `BRAVE_SEARCH_API_KEY` | Brave Search による Web 検索 | |
| `BROWSERBASE_API_KEY` | Browserbase のクラウドブラウザー | |
| `BROWSERBASE_PROJECT_ID` | Browserbase のプロジェクト ID | |
| `BROWSER_USE_API_KEY` | Browser Use のクラウドブラウザー | |
| `CONNECTOR_GATEWAY_URL` | コネクターのゲートウェイの URL | 詳細 |
| `ELEVENLABS_API_KEY` | ElevenLabs の音声合成と文字起こし | |
| `EXA_API_KEY` | Exa による Web 検索と本文の取得 | |
| `FAL_KEY` | FAL による画像生成と動画生成 | |
| `FIRECRAWL_API_KEY` | Firecrawl による Web 検索と本文の取得 | |
| `FIRECRAWL_API_URL` | Firecrawl の接続先（空ならクラウド） | 詳細 |
| `FIRECRAWL_BROWSER_TTL` | Firecrawl のブラウザーの保持時間（秒） | |
| `FIRECRAWL_GATEWAY_URL` | Firecrawl のゲートウェイの URL | 詳細 |
| `GITHUB_TOKEN` | GitHub のトークン（スキルの取得など） | |
| `HINDSIGHT_API_KEY` | Hindsight のメモリ | |
| `HINDSIGHT_API_URL` | Hindsight の接続先 | 詳細 |
| `HONCHO_API_KEY` | Honcho のメモリ | |
| `HONCHO_BASE_URL` | Honcho の接続先 | |
| `KEENABLE_API_KEY` | Keenable による Web 検索と本文の取得 | |
| `KREA_API_KEY` | Krea による画像生成 | |
| `MEM0_API_KEY` | Mem0 のメモリ | |
| `MISTRAL_API_KEY` | Mistral の音声機能 | |
| `OPENVIKING_API_KEY` | OpenViking のメモリ | |
| `OPENVIKING_ENDPOINT` | OpenViking の接続先 | 詳細 |
| `PARALLEL_API_KEY` | Parallel による Web 検索と本文の取得 | |
| `PERPLEXITY_API_KEY` | Perplexity による Web 検索と本文の取得 | |
| `PORCUPINE_ACCESS_KEY` | Picovoice Porcupine のウェイクワード | |
| `SEARXNG_URL` | SearXNG による Web 検索（自前のサーバーの URL） | |
| `SUPERMEMORY_API_KEY` | Supermemory のメモリ | |
| `TAVILY_API_KEY` | Tavily による Web 検索と本文の取得 | |
| `TOOL_GATEWAY_DOMAIN` | Nous Tool Gateway のドメイン | 詳細 |
| `TOOL_GATEWAY_SCHEME` | Nous Tool Gateway の URL の方式 | 詳細 |
| `TOOL_GATEWAY_URL` | Nous Tool Gateway の URL | 詳細 |
| `TOOL_GATEWAY_USER_TOKEN` | Nous Tool Gateway のユーザートークン | 詳細 |
| `VOICE_TOOLS_OPENAI_KEY` | OpenAI の文字起こし（Whisper）と音声合成 | |

メッセージングのボットトークンなど、各プラットフォームの資格情報はこの一覧に出ません。それらはエージェントのページ ›「チャットアプリ」の行（エージェント設定 › メッセージング）で扱います（[[08_連携/01_連携の全体像|メッセージング連携の全体像]]）。

## 機能ごとの提供元

### メモリ

外部のメモリサービスは、すべてカタログのプラグインとして提供されます。以前から使っていた環境には、更新時や次の起動時に自動で入り、設定とデータはそのまま使えます。

| プラグイン | 提供 |
|---|---|
| `honcho` / `mem0` / `hindsight` / `supermemory` / `openviking` / `holographic` | 各サービスの開発元が公開するコミュニティのプラグイン |
| `byterover` / `retaindb` | Hermes Labs のプラグイン（Nous Research 製だが、サポートと保守の対象外） |

新しく使うときは、Hermes Market から入れるか、`hermes plugins install <名前>` を実行します。画面の操作は [[03_設定/06_メモリとコンテキスト|メモリとコンテキスト]] を参照してください。

### 実行環境（ターミナルのバックエンド）

エージェントがコマンドを実行する場所です。

| 値（`terminal.backend`） | 内容 |
|---|---|
| `local` | このマシンで直接実行する（既定） |
| `docker` | Docker のコンテナの中で実行する |
| `ssh` | SSH で接続した別のホストで実行する |
| `modal` | Modal のサンドボックスで実行する（Nous Tool Gateway 経由も可） |
| `daytona` | Daytona のサンドボックスで実行する |
| `vercel_sandbox` | Vercel Sandbox で実行する |
| `singularity` | Singularity / Apptainer（`singularity` プラグインを入れると使える） |

このほか、別のマシンや Hermes Cloud のエージェントが「Desktop を開いているあなたのコンピューター」でコマンドを実行する仕組みがあります。これは `terminal.backend` では選ばず、設定 › マシン の「あなたのコンピューター」で許可します。設定の詳細は [[03_設定/08_詳細|実行環境と制限、詳細設定]] と [[03_設定/10_ゲートウェイ|マシン]] を参照してください。

### ブラウザー

| 提供元 | 内容 |
|---|---|
| ローカル（Chromium） | このマシンでブラウザーを動かす。Chromium は最初にブラウザーを使うときにダウンロードされる |
| Browser Use | クラウドブラウザー（`BROWSER_USE_API_KEY`） |
| Browserbase | クラウドブラウザー（`BROWSERBASE_API_KEY` と `BROWSERBASE_PROJECT_ID`） |
| Firecrawl | クラウドブラウザー（`FIRECRAWL_API_KEY`） |
| Camofox | 指紋対策をしたブラウザー。`camofox` プラグインを入れると使える |

### Web 検索と本文の取得

同梱されている提供元: Brave Search（無料枠）、DuckDuckGo（`ddgs`）、Exa、Firecrawl、Keenable、OpenAI（組み込みの検索）、Parallel、Perplexity、SearXNG、Tavily、xAI。キーが要るものは上のツールのキーで入力します。

### 画像生成と動画生成

- 画像生成: DeepInfra、FAL、Krea、Meta、OpenAI、OpenAI Codex（ChatGPT のサブスクリプション）、OpenRouter、xAI
- 動画生成: DeepInfra、FAL、OpenRouter、xAI

### メッセージング

Discord、Slack、Telegram、WhatsApp など 21 のプラットフォームは本体に同梱されています。Feishu / Lark、Weixin、QQ Bot、DingTalk、WeCom、Yuanbao はプラグインとして提供されます。一覧と設定方法は [[08_連携/03_メッセージング各種|メッセージング各種]] を参照してください。

## 関連ページ

- [[03_設定/09_プロバイダー|プロバイダーとキー]]
- [[03_設定/11_ツールとキー|ツール]]
- [[03_設定/01_モデル|モデル]]
- [[16_Hermes Market/02_プラグイン|プラグイン]]
- [[12_はじめる/03_DesktopとWebappとCLI|Desktop・Webapp・CLI の関係]]
