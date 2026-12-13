export interface FileList{
    name: string;
    isDirectory: boolean;
    files: FileList[];
}