const URDU = /([؀-ۿݐ-ݿ](?:[؀-ۿݐ-ݿ\s]*[؀-ۿݐ-ݿ])?)/;

export const bidi = (text: string) =>
    text.split(URDU).map((part, i) => {
        if (i % 2 === 0) return document.createTextNode(part);
        const node = document.createElement("bdi");
        node.className = "ur-inline";
        node.lang = "ur";
        node.dir = "rtl";
        node.textContent = part;
        return node;
    });
