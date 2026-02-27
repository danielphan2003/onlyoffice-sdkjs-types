export function getApi<T extends EditorType>(type: T): ApiByEditor[T] | null {
    const editorType = Asc.plugin.info?.editorType;
    if (editorType !== type) {
        return null;
    }
    return Api as ApiByEditor[T];
}
