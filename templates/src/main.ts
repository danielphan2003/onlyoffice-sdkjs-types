import { getApi } from "./util";

(function () {
    const text = "Hello world!";

    Asc.plugin.init = function () {
        Asc.scope.text = text;
        Asc.plugin.callCommand(
            function () {
                const api = getApi("word");
                if (!api) {
                    return;
                }
                const oDocument = api.GetDocument();
                const oParagraph = api.CreateParagraph();
                oParagraph.AddText(Asc.scope.text);
                oDocument.InsertContent([oParagraph], false, {});
            },
            true,
            true,
        );
    };

    Asc.plugin.button = function (id: number) {
        if (id === -1) {
            Asc.plugin.executeCommand("close", "");
            return;
        }
    };
})();
