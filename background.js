chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "fetchSubPage" && message.subPageUrl) {
    chrome.scripting.executeScript(
      {
        target: { tabId: sender.tab.id },
        args: [message.subPageUrl, message.pElementId],
        func: function (subPageUrl, pElementId) {
          console.log("Executing fetchAndInsertImage for URL:", subPageUrl);
          fetch(subPageUrl)
            .then((response) => {
              console.log("Received response for:", subPageUrl);
              return response.text();
            })
            .then((subPageHtml) => {
              console.log("Fetched sub-page HTML for:", subPageUrl);
              const parser = new DOMParser();
              const doc = parser.parseFromString(subPageHtml, "text/html");

              const contentWrapDiv = doc.querySelector(
                "div[data-role='commentContent']",
              );
              console.log("contentWrapDiv:", contentWrapDiv);

              let imgSrc = "https://placehold.co/170x255/png";

              if (contentWrapDiv) {
                const imgElement = contentWrapDiv.querySelector("img");

                if (imgElement) {
                  imgSrc =
                    imgElement.getAttribute("data-src") ||
                    imgElement.getAttribute("src") ||
                    imgSrc;
                  console.log("Found imgSrc:", imgSrc);
                } else {
                  console.log("No imgElement found in contentWrapDiv");
                }
              } else {
                console.log("No contentWrapDiv found in sub-page");
              }

              const pElement = document.querySelector(
                `[data-p-element-id="${pElementId}"]`,
              );
              console.log("pElement:", pElement);

              if (pElement) {
                const cardDiv = document.createElement("div");
                cardDiv.style.display = "flex";
                cardDiv.style.alignItems = "flex-start";
                cardDiv.style.width = "100%";
                cardDiv.style.background = "rgba(0, 0, 0, 0.05)";
                cardDiv.style.padding = "10px";
                cardDiv.style.borderRadius = "8px";
                cardDiv.style.boxSizing = "border-box";

                const newImg = document.createElement("img");
                newImg.src = imgSrc;
                newImg.width = 170;
                newImg.height = 255;
                newImg.style.objectFit = "cover";
                newImg.style.marginRight = "20px";
                newImg.style.borderRadius = "4px";

                const contentDiv = document.createElement("div");
                contentDiv.style.flex = "1";

                const clonedContent = document.createElement("div");
                clonedContent.innerHTML = pElement.innerHTML;

                pElement.innerHTML = "";

                contentDiv.appendChild(clonedContent);

                cardDiv.appendChild(newImg);
                cardDiv.appendChild(contentDiv);

                pElement.parentNode.replaceChild(cardDiv, pElement);

                console.log("Replaced pElement with cardDiv");
              } else {
                console.log("Could not find pElement with id:", pElementId);
              }
            })
            .catch((error) => {
              console.error("Error fetching sub-page:", error);
            });
        },
      },
      () => {
        if (chrome.runtime.lastError) {
          console.error(
            "Error in executeScript:",
            chrome.runtime.lastError.message,
          );
        } else {
          console.log("executeScript completed");
        }
      },
    );
    return true;
  }
});
