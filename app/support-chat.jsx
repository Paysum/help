'use client'

const websiteId = 'e4e4a31b-1d51-41d9-b06f-7281dfe1c392'

export default function SupportChat() {
  function openChat() {
    window.$crisp ||= []
    window.CRISP_WEBSITE_ID = websiteId
    window.$crisp.push(['do', 'chat:open'])
    if (document.getElementById('paysum-crisp')) return
    const script = document.createElement('script')
    script.id = 'paysum-crisp'
    script.src = 'https://client.crisp.chat/l.js'
    script.async = true
    script.onerror = () => script.remove()
    document.head.append(script)
  }

  return <button className="help-chat" type="button" onClick={openChat}>Chat with support</button>
}
