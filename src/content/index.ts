import db from "@/db/db";
import { v4 as uuidv4 } from "uuid";

(function () {
  // Get chrome_extensions_mock_urls from local storage
  chrome.storage.local.get(["chrome_extensions_mock_urls"], (result) => {
    const urls: string[] = result.chrome_extensions_mock_urls || [];
    if (!urls.includes(location.host)) return;
    injectScript();
  });

  /**
   * Injects the script into the page
   */
  function injectScript(): void {
    const script: HTMLScriptElement = document.createElement("script");
    script.src = chrome.runtime.getURL("dist/injected/index.js"); // Using chrome.runtime.getURL
    script.onload = function () {
      script.remove(); // Clean up after injection
    };
    (document.head || document.documentElement).appendChild(script);

    // Listen for "FROM_PAGE" events
    window.addEventListener("FROM_PAGE", (event: Event) => {
      const data = (event as CustomEvent).detail;
      chrome.runtime.sendMessage({ type: "FROM_PAGE", payload: data });
    });
  }

  console.log("content is ok..ts");

  /**
   * Listener for messages from the background script
   */
  chrome.runtime.onMessage.addListener(
    (
      message: { type: string; payload: any },
      _sender: chrome.runtime.MessageSender,
      sendResponse: (response?: any) => void
    ) => {
      console.log("content", message);
      if (message.type === "INDEXEDDB_QUERY_BG_TO_CONTENT") {
        if (message.payload.type === "ADD_RULE") {
          const rid = uuidv4();
          db.rules
            .add({
              ...message.payload.data,
              rid,
            })
            .then((id) => {
              sendResponse({
                id: message.payload.id,
                data: {
                  id,
                },
              });
            });
        }
        if (message.payload.type === "QUERY_RULES") {
          db.rules.toArray().then((rules) => {
            sendResponse({
              id: message.payload.id,
              data: rules,
            });
          });
        }
        if (message.payload.type === "DELETE_RULE") {
          db.rules
            .where("id")
            .equals(message.payload.data.id)
            .first()
            .then(() => {
              db.rules.delete(message.payload.data.id).then(() => {
                sendResponse({
                  id: message.payload.id,
                  data: {
                    id: message.payload.data.id,
                  },
                });
              });
            });
        }
        if (message.payload.type === "UPDATE_RULE") {
          db.rules
            .where("id")
            .equals(message.payload.data.id)
            .first()
            .then((rule) => {
              const d = {
                ...message.payload.data,
                rid: rule?.rid,
                updatedAt: Date.now(),
              };
              db.rules.update(message.payload.data.id, d).then(() => {
                sendResponse({
                  id: message.payload.id,
                  data: {
                    id: message.payload.data.id,
                  },
                });
              });
            });
        }
        return true;
      }
    }
  );
})();
