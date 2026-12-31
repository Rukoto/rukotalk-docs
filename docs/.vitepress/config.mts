import { defineConfig } from 'vitepress'

const rControl = /[\u0000-\u001f]/g
const rSpecial = /[\s~`!@#$%^&*()\-_+=[\]{}|\\;:"'“”‘’<>,.?/]+/g
const rCombining = /[\u0300-\u036F]/g
const slugifyNfc = (str: string): string =>
  str
    .normalize('NFKD')
    .replace(rCombining, '')
    .replace(rControl, '')
    .replace(rSpecial, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/^(\d)/, '_$1')
    .toLowerCase()
    .normalize('NFC')

export default defineConfig({
  lang: 'ja-JP',
  title: 'RukoTalk',
  description: 'RukoTalk（るこトーク）公式ドキュメント — 配信向けテキスト読み上げ（TEXT）＆音声処理・認識（VOICE）統合アプリ',
  base: '/rukotalk-docs/',
  appearance: 'dark',
  lastUpdated: false,
  cleanUrls: false,

  markdown: {
    anchor: {
      slugify: slugifyNfc
    }
  },

  head: [
    ['link', { rel: 'icon', href: '/rukotalk-docs/favicon.ico' }],
    ['meta', { name: 'theme-color', content: '#14161C' }]
  ],

  themeConfig: {
    logo: '/images/logo.png',
    siteTitle: 'RukoTalk Docs',

    nav: [
      { text: 'はじめに', link: '/guide/install' },
      { text: 'TEXT', link: '/text/overview' },
      { text: 'VOICE', link: '/voice/overview' },
      { text: '公開 API / MCP', link: '/text/public-api' },
      {
        text: 'リファレンス',
        items: [
          { text: 'FAQ・トラブル対処', link: '/guide/faq' },
          { text: 'RukoTalk Lite との違い', link: '/guide/lite' },
          { text: 'システム・情報', link: '/system/info' },
          { text: '留意事項など', link: '/notices' }
        ]
      }
    ],

    sidebar: [
      {
        text: 'はじめに',
        items: [
          { text: 'インストールと起動', link: '/guide/install' },
          { text: '画面の見方と共通操作', link: '/guide/interface' },
          { text: 'やりたいことから探す', link: '/guide/use-cases' },
          { text: 'RukoTalk Lite との違い', link: '/guide/lite' },
          { text: 'FAQ・トラブル対処', link: '/guide/faq' }
        ]
      },
      {
        text: 'TEXT（文字から声へ）',
        items: [
          { text: 'TEXT の全体像と流れ', link: '/text/overview' },
          { text: '読み上げ', link: '/text/talk' },
          { text: '単語辞書', link: '/text/word-dictionary' },
          { text: 'アクセント', link: '/text/accent' },
          { text: 'アクション', link: '/text/action' },
          { text: 'イベント通知', link: '/text/event-filter' },
          { text: 'キャスト編成', link: '/text/cast' },
          { text: '無償エンジン', link: '/text/free-engines' },
          { text: '有償・クラウドエンジン', link: '/text/commercial-engines' },
          { text: 'テキスト設定', link: '/text/settings' },
          { text: '公開 API v1・MCP', link: '/text/public-api' }
        ]
      },
      {
        text: 'VOICE（声から整音・変換・認識へ）',
        items: [
          { text: 'VOICE の全体像と流れ', link: '/voice/overview' },
          { text: 'マイク設定', link: '/voice/audio-rvc' },
          { text: 'モデル管理', link: '/voice/models' },
          { text: '文字起こし・出力連携', link: '/voice/stt' },
          { text: '補正辞書', link: '/voice/asr-dictionary' },
          { text: 'VTube 連携', link: '/voice/vtube' }
        ]
      },
      {
        text: '共通設定・その他',
        items: [
          { text: 'システム・情報', link: '/system/info' },
          { text: '留意事項など', link: '/notices' }
        ]
      }
    ],

    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: 'ドキュメントを検索',
            buttonAriaLabel: 'ドキュメントを検索'
          },
          modal: {
            noResultsText: '該当する項目が見つかりませんでした',
            resetButtonTitle: '検索条件をクリア',
            footer: {
              selectText: '選択',
              navigateText: '移動',
              closeText: '閉じる'
            }
          }
        }
      }
    },

    outline: {
      level: [2, 3],
      label: 'このページの目次'
    },

    docFooter: {
      prev: '前のページ',
      next: '次のページ'
    },

    darkModeSwitchLabel: '外観テーマ',
    lightModeSwitchTitle: 'ライトテーマに切り替え',
    darkModeSwitchTitle: 'ダークテーマに切り替え',
    sidebarMenuLabel: 'メニュー',
    returnToTopLabel: 'ページ上部へ戻る',

    footer: {
      message: 'RukoTalk（るこトーク）公式ヘルプドキュメント',
      copyright: 'Copyright © 2026 Rukoto. All Rights Reserved.'
    }
  }
})
