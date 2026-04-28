type FileUploaderProps = {
  onFileSelected?: (file: File) => void;
};

export function FileUploader({ onFileSelected }: FileUploaderProps) {
  void onFileSelected;

  return <div>File uploader</div>;
}
